import type { DepartmentId } from '../../domain/departments';
import type { Disease, Exam, PainType, Symptom, Vital } from '../../domain/types';

/** Titles, headings and descriptions for the content pages of one language. */
export interface SeoCopy {
  diseaseTitle(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, painTypes: ReadonlyMap<string, PainType>): string;
  diseaseDescription(disease: Disease, symptoms: ReadonlyMap<string, Symptom>, exams: ReadonlyMap<string, Exam>, painTypes: ReadonlyMap<string, PainType>): string;
  painTitle(painType: PainType): string;
  painDescription(painType: PainType, diseaseNames: readonly string[]): string;
  vitalTitle(vital: Vital): string;
  vitalDescription(vital: Vital): string;
  symptomHeading(symptom: Symptom): string;
  symptomTitle(symptom: Symptom): string;
  symptomDescription(symptom: Symptom, diseases: readonly Disease[], departments: readonly DepartmentId[]): string;
  departmentHeading(id: DepartmentId): string;
  departmentTitle(id: DepartmentId): string;
  departmentDescription(id: DepartmentId, diseases: readonly Disease[], symptoms: readonly Symptom[], exams: readonly Exam[]): string;
  examHeading(exam: Exam): string;
  examTitle(exam: Exam): string;
  examDescription(exam: Exam, diseases: readonly Disease[], departments: readonly DepartmentId[]): string;
}
