import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';
import { shortName } from '../../lib/names';
import { LOCALES } from '../locales';
import { terms } from '../ui/en/terms';
import { clipDescription, textLength as len } from './text';
import type { SeoCopy } from './types';

const LIMITS = LOCALES.en;
const DEPARTMENTS = terms.departments;
const clip = (text: string) => clipDescription(text, 'en');

// "Chest pain" reads "chest pain" mid-sentence; "ECG" and "AFib" keep their capitals.
const lower = (text: string) => (/^[A-Z][a-z]/.test(text) ? text[0]!.toLowerCase() + text.slice(1) : text);
const list = (items: readonly string[], joiner = 'and') =>
  items.length <= 1 ? (items[0] ?? '') : `${items.slice(0, -1).join(', ')} ${joiner} ${items.at(-1)}`;
const sentence = (text: string) => (/[.!?]$/.test(text) ? text : `${text}.`);
const fits = (candidates: readonly (string | null)[], fallback: string) =>
  candidates.find((c): c is string => c !== null && len(c) <= LIMITS.titleMax) ?? fallback;
const names = (diseases: readonly Disease[], n: number) => list(diseases.slice(0, n).map((d) => shortName(d.name)));
const more = (diseases: readonly Disease[], shown: number) => (diseases.length > shown ? ` and ${diseases.length - shown} more` : '');
const departmentList = (ids: readonly DepartmentId[]) => list(ids.slice(0, 2).map((d) => DEPARTMENTS[d]), 'or');

/** Pads a description that came out short with a line that is true of every landing page. */
function landingDescription(text: string, tail: string): string {
  return clip(len(text) < LIMITS.description.min ? `${text} ${tail}` : text);
}

function diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>): string {
  const name = shortName(disease.name);
  const symptom = lower(shortName(symptoms.get(disease.symptoms[0]!.symptom)!.name));
  const named = symptom.toLowerCase() === name.toLowerCase();
  return fits([named ? null : `${name}: ${symptom}, which doctor and what tests`, `${name}: symptoms, which doctor and what tests`, `${name}: which doctor and what tests`], name);
}

function diseaseDescription(
  disease: Disease,
  symptoms: ReadonlyMap<string, Symptom>,
  exams: ReadonlyMap<string, Exam>,
  painTypes: ReadonlyMap<string, PainType>,
): string {
  const name = shortName(disease.name);
  const signs = disease.symptoms.slice(0, 3).map((s) => lower(shortName(symptoms.get(s.symptom)!.name)));
  const pain = disease.pain[0] ? ` The pain ${lower(painTypes.get(disease.pain[0].painType)!.plain.card.join(', '))}.` : '';
  const examNames = list(disease.exams.slice(0, 3).map((id) => shortName(exams.get(id)!.name)));
  const urgent = disease.redFlags.length > 0 ? 'which signs mean calling emergency services' : 'when to see a doctor soon';
  return clip(
    `${name} often brings ${list(signs)}.${pain} Doctors in ${departmentList(disease.departments)} usually check it with ${examNames}. See where it hurts on a 3D body and ${urgent}.`,
  );
}

function painTitle(painType: PainType): string {
  const name = lower(painType.name);
  return fits([`What does ${name} feel like? ${painType.plain.card.join(', ')}`], `What does ${name} feel like?`);
}

function painDescription(painType: PainType, diseaseNames: readonly string[]): string {
  const where = diseaseNames.length ? ` Common in ${list(diseaseNames.slice(0, 3))}.` : '';
  const definition = sentence(painType.definition.split(/(?<=\.)\s/)[0]!);
  return clip(
    `${painType.name} in everyday words: ${lower(painType.plain.card.join(', '))}. ${definition}${where} Watch it on a 3D body and compare it with pains people mix it up with.`,
  );
}

function vitalTitle(vital: Vital): string {
  const name = lower(shortName(vital.name));
  return fits([`What is a normal ${name}? Ranges, symptoms and devices`, `Normal ${name}: ranges and devices`], `Normal ${name}`);
}

function vitalDescription(vital: Vital): string {
  const direct = [...new Set(vital.devices.filter((d) => d.measuresDirectly).map((d) => d.name))].slice(0, 2);
  const tools = direct.length ? `Devices that measure it directly include ${list(direct)}.` : 'Home devices can only hint at it; a diagnosis needs a clinic.';
  const name = lower(shortName(vital.name));
  return clip(
    `How ${name} is graded, what counts as normal, and what high or low readings feel like, shown on a 3D body. ${tools} Which watch readings are only a hint.`,
  );
}

function symptomHeading(symptom: Symptom): string {
  return `What causes ${lower(shortName(symptom.name))}?`;
}

function symptomTitle(symptom: Symptom): string {
  return fits([`${symptomHeading(symptom)} Which doctor and what tests`], symptomHeading(symptom));
}

function symptomDescription(symptom: Symptom, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const name = shortName(symptom.name);
  const cause =
    diseases.length === 1
      ? `Among the common conditions on this site, ${lower(name)} mainly points to ${names(diseases, 1)}.`
      : `${name} can come with ${names(diseases, 3)}${more(diseases, 3)}.`;
  const urgent = diseases.filter((d) => d.urgency === 'emergency');
  const emergency = urgent.length ? ` ${names(urgent, 2)} may need emergency care.` : '';
  const visit = ` Usually seen in ${departmentList(departments)}.`;
  const when = diseases.some((d) => d.redFlags.length)
    ? ' Which signs mean calling emergency services, and which tests doctors order.'
    : ' When to see a doctor soon, and which tests doctors order.';
  return landingDescription(`${cause}${emergency}${visit}${when}`, 'See where it is on a 3D body.');
}

function departmentHeading(id: DepartmentId): string {
  return `What does ${DEPARTMENTS[id]} treat?`;
}

function departmentTitle(id: DepartmentId): string {
  return fits([`${departmentHeading(id)} Conditions, symptoms and tests`], departmentHeading(id));
}

function departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string {
  const name = DEPARTMENTS[id];
  const what =
    diseases.length === 1
      ? `Of the common conditions on this site, ${name} mainly sees ${names(diseases, 1)}.`
      : `${name} often sees ${names(diseases, 4)}${more(diseases, 4)}.`;
  const who = ` They often bring ${list(symptoms.slice(0, 3).map((s) => lower(shortName(s.name))))}, and common tests are ${list(exams.slice(0, 3).map((e) => shortName(e.name)))}.`;
  const instead = id === 'emergency' ? ' Also lists when to call emergency services.' : ' Also says when to skip the clinic and go to the emergency department.';
  return landingDescription(`${what}${who}${instead}`, 'Each condition links to its own page.');
}

function examHeading(exam: Exam): string {
  return `${shortName(exam.name)}: what is it for?`;
}

function examTitle(exam: Exam): string {
  return fits([`${shortName(exam.name)}: what it checks and how it is done`, examHeading(exam)], shortName(exam.name));
}

function examDescription(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): string {
  const body = `${exam.invasive ? ' An instrument goes inside the body.' : ''}${exam.radiation ? ' It uses a small dose of radiation.' : ''}`;
  const used = diseases.length === 1 ? ` On this site it is mainly used for ${names(diseases, 1)}.` : ` Often used for ${names(diseases, 3)}${more(diseases, 3)}.`;
  const where = ` Usually ordered in ${departmentList(departments)}.`;
  return landingDescription(`${shortName(exam.name)}: ${sentence(exam.plain)}${body}${used}${where}`, 'What to know beforehand and which tests often go with it.');
}

export const en: SeoCopy = {
  diseaseTitle,
  diseaseDescription,
  painTitle,
  painDescription,
  vitalTitle,
  vitalDescription,
  symptomHeading,
  symptomTitle,
  symptomDescription,
  departmentHeading,
  departmentTitle,
  departmentDescription,
  examHeading,
  examTitle,
  examDescription,
};
