import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { checkSite } from '../seo/site-rules.mjs';
import type { CareProfile, DiseaseCare } from '../../src/domain/care';
import { loadContent } from '../../src/i18n/content';
import { ENABLED_LOCALES } from '../../src/i18n/locales';
import { ui } from '../../src/i18n/ui';
import { ogCardKey } from '../../src/lib/og';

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
    const diseases: Record<string, { careRoute: DiseaseCare }> = read('diseases.json');
    diseases.hypertension!.careRoute = {
      urgency: 'routine', first: { service: 'family-doctor' }, timeframe: 'Fixture timeframe',
      specialties: [{ department: 'cardiology', access: 'referral' }],
    };
    diseases['common-cold']!.careRoute = {
      urgency: 'routine', first: { department: 'general-practice' }, specialties: [{ department: 'respiratory', access: 'direct' }],
    };
    diseases.stroke!.careRoute = { urgency: 'emergency', first: { service: 'ambulance' }, specialties: [{ department: 'neurology', access: 'direct' }] };
    for (const { careRoute } of Object.values(diseases)) {
      for (const route of Array.isArray(careRoute) ? careRoute : [careRoute]) {
        route.specialties = route.specialties.filter((s) => s.department !== 'fever-clinic');
      }
    }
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
  const cards = () => {
    const encoded = /data-cards="([^"]+)"/.exec(page('dev/og'))![1]!;
    return JSON.parse(encoded.replaceAll('&quot;', '"').replaceAll('&amp;', '&')) as Record<string, { lines: string[]; urgent: string | null }>;
  };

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

  it('shows both gallstones routes with their conditions in pages, directories, JSON-LD and share cards', () => {
    const id = 'gallstones-cholecystitis';
    const route = /During an attack .*?Emergency department.*?After an attack .*?Family doctor/i;
    for (const url of [`disease/${id}`, 'department/general-practice', 'symptom/ruq-pain', 'find']) {
      expect(body(url), url).toMatch(route);
    }
    for (const url of ['diseases', 'departments']) expect(page(url), url).toMatch(route);
    const jsonLd = /<script type="application\/ld\+json">([^<]+)<\/script>/.exec(page(`disease/${id}`))![1]!;
    expect(JSON.parse(jsonLd)['@graph'].find((node: { '@type': string }) => node['@type'] === 'MedicalWebPage').about.description).toMatch(route);
    const deck = cards();
    expect(deck[ogCardKey('en', `disease/${id}`)]!.lines.join(' ')).toMatch(route);
    for (const locale of ENABLED_LOCALES) {
      const disease = loadContent(locale).diseases.find((d) => d.id === id)!;
      expect(disease.conditionalCare?.map((route) => route.urgency), locale).toEqual(['emergency', 'routine']);
      for (const { condition, care } of disease.conditionalCare!) {
        expect(deck[ogCardKey(locale, `disease/${id}`)]!.lines).toContainEqual(expect.stringContaining(condition));
        const start = locale === 'en' && care.steps[0]!.department === 'general-practice' ? 'Family doctor' : care.steps[0]!.label;
        expect(deck[ogCardKey(locale, `disease/${id}`)]!.lines).toContainEqual(expect.stringContaining(start));
      }
    }
  });

  it('sets each symptom share card badge from the symptom’s own red flags in that edition', () => {
    const deck = cards();
    for (const locale of ENABLED_LOCALES) {
      for (const symptom of loadContent(locale).symptoms) {
        const key = ogCardKey(locale, `symptom/${symptom.id}`);
        expect(deck[key]!.urgent, key).toBe(symptom.safety?.redFlags.length ? ui(locale).og.symptomEmergency : null);
      }
    }
  });

  it('shows emergency actions before disease care and symptom causes', () => {
    const disease = body('disease/stroke');
    expect(disease).toMatch(/Call 911 now for any of these signs.*?Where to start.*?Emergency services \(911\)/);
    const symptom = page('symptom/headache');
    expect(symptom).toMatch(/href="#emergency-signs"[^>]*>When to get emergency care now<\/a>.*?Headache may be linked to/is);
  });

  it('passes the page checks', () => {
    expect(checkSite(join(root, 'dist'), { site: 'https://bodymap.safafish.com' }).problems).toEqual([]);
  });
});
