import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { checkSite } from '../seo/site-rules.mjs';
import type { CareProfile, CareRoute } from '../../src/domain/care';

// Exercise the actual Astro templates with independent edition files. Keep the shipped medical records intact.
describe('rendered edition pages', () => {
  const root = mkdtempSync(join(tmpdir(), 'bodymap-edition-'));
  let care: CareProfile;
  beforeAll(() => {
    for (const path of ['src', 'astro.config.mjs', 'vite.config.mjs', 'package.json', 'tsconfig.json']) cpSync(path, join(root, path), { recursive: true });
    for (const path of ['node_modules', 'public']) symlinkSync(realpathSync(path), join(root, path), 'dir');
    const files = join(root, 'src/content/i18n/en');
    const read = (path: string) => JSON.parse(readFileSync(join(files, path), 'utf8'));
    const write = (path: string, value: unknown) => writeFileSync(join(files, path), JSON.stringify(value));
    const diseases: Record<string, { careRoute: CareRoute }> = read('diseases.json');
    diseases.hypertension!.careRoute = {
      urgency: 'routine', first: { service: 'family-doctor' }, timeframe: 'Fixture timeframe',
      specialties: [{ department: 'cardiology', access: 'referral' }],
    };
    diseases['common-cold']!.careRoute = {
      urgency: 'routine', first: { department: 'general-practice' }, specialties: [{ department: 'respiratory', access: 'direct' }],
    };
    diseases.stroke!.careRoute = { urgency: 'emergency', first: { service: 'ambulance' }, specialties: [{ department: 'neurology', access: 'direct' }] };
    for (const d of Object.values(diseases)) d.careRoute.specialties = d.careRoute.specialties.filter((s) => s.department !== 'fever-clinic');
    diseases['myocardial-infarction']!.careRoute = { urgency: 'emergency', first: { service: 'call-only' }, specialties: [] };
    write('diseases.json', diseases);
    care = read('care.json');
    care.unavailableDepartments = ['fever-clinic'];
    care.emergencyNumber = '911';
    care.services['family-doctor'] = { label: 'Family doctor', department: 'general-practice' };
    care.services.ambulance = { label: 'Emergency services', department: 'emergency', number: 'emergency' };
    care.services['call-only'] = { label: 'Call an ambulance', number: 'emergency' };
    write('care.json', care);
    const readings = read('vitals.json');
    readings['blood-pressure'].devices = [{ name: 'Fixture watch', feature: 'Watch feature', measurement: 'estimate', notes: 'Fixture notes' }];
    readings['blood-pressure'].bands = ['fixture-low', 'fixture-normal'].map((id) => ({ ...readings['blood-pressure'].bands[0], id }));
    readings['blood-pressure'].bpRule = {
      defaultBand: 'fixture-normal',
      thresholds: [{ band: 'fixture-low', match: 'all', systolic: { below: 100 }, diastolic: { below: 70 } }],
    };
    readings['heart-rate'].devices = [];
    readings['heart-rate'].secondaryUnit = 'Fixture secondary unit';
    write('vitals.json', readings);

    execFileSync(process.execPath, [realpathSync('node_modules/.bin/astro'), 'build'], { cwd: root, stdio: 'pipe' });
  }, 60_000);
  afterAll(() => rmSync(root, { recursive: true, force: true }));

  const page = (url: string) => readFileSync(join(root, 'dist', url, 'index.html'), 'utf8');
  const body = (url: string) => page(url).split('<main')[1]!.split('</main>')[0]!.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

  it('renders first contacts, access and hospital teams across routes', () => {
    const referral = /Where to start.*?Family doctor.*?Specialties involved.*?Cardiology \(By referral\)/;
    expect(body('disease/hypertension')).toMatch(referral);
    expect(body('department/cardiology')).toMatch(referral);
    expect(body('symptom/headache')).toMatch(referral);
    expect(body('disease/stroke')).toMatch(/Emergency services \(911\).*?Neurology \(Hospital team\)/);
    expect(body('disease/stroke')).toContain('Call 911 now for any of these signs');
    expect(page('disease/stroke')).toMatch(/"description":"Where to start:[^"]*Neurology \(Hospital team\)/);
    expect(body('department/neurology')).toContain('Neurology (Hospital team)');
    expect(body('symptom/headache')).toContain('Hospital team');
    expect(body('departments')).toContain('Hospital team');
    expect(page('dev/og')).toContain('Neurology (Hospital team)');
    expect(body('disease/stroke')).not.toContain('Family doctor');
    expect(body('disease/common-cold')).toMatch(new RegExp(`${care.departmentLabels['general-practice']}.*?${care.departmentLabels.respiratory}`));
    expect(page('find')).toContain('Family doctor → Cardiology (By referral)');
    expect(page('disease/hypertension')).toMatch(/"relevantSpecialty":\["https:\/\/schema.org\/PrimaryCare","https:\/\/schema.org\/Cardiovascular"\]/);
    expect(page('dev/og')).toContain('Cardiology (By referral)');
    expect(body('departments')).toMatch(/This department is unavailable locally.*?Fever clinic/);
    expect(page('department/fever-clinic')).toContain(care.labels.unavailable);
  });

  it('shows device capabilities in each reading and the home summaries', () => {
    expect(body('vital/heart-rate')).toContain('Fixture secondary unit');
    expect(page('vital/heart-rate')).not.toContain('<table');
    expect(body('vital/blood-pressure')).toContain('Estimated reading');
    expect(body('')).toContain('Fixture watch: Estimated reading');
  });

  it('omits the exam department panel when there are no linked departments', () => {
    expect(body('exam/troponin')).not.toContain('Departments that order it');
    expect(body('exam/ecg')).toContain('Departments that order it');
  });

  it('distinguishes unlinked departments from unavailable services', () => {
    const description = (url: string) => /<meta name="description" content="([^"]+)"/.exec(page(url))![1]!;
    expect(description('department/fever-clinic')).toContain(care.labels.unavailable);
    expect(description('department/nephrology')).toContain('No conditions in this directory');
    expect(description('department/nephrology')).not.toContain(care.labels.unavailable);
  });

  it('puts the urgent action above the conditions in the finder', () => {
    const finder = page('find');
    for (const panel of ['course', 'results']) {
      const notice = finder.split(`id="urgent-title-${panel}"`)[1]!.split('</section>')[0]!;
      expect(notice).toContain(care.copy.urgentAction.replaceAll('{emergencyNumber}', care.emergencyNumber));
      expect(notice.indexOf('class="urgent-action"')).toBeLessThan(notice.indexOf('data-urgent-list'));
    }
    expect(finder.indexOf('data-sign-action')).toBeLessThan(finder.indexOf('data-results'));
  });

  it('passes the page checks', () => {
    expect(checkSite(join(root, 'dist'), { site: 'https://bodymap.safafish.com' }).problems).toEqual([]);
  });
});
