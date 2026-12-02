# BodyMap English edition: United States research dossier

Checked 2026-12-02. Scope: the English edition of https://bodymap.safafish.com, following the healthcare system and official guidance of the United States. The repository `/Users/lijingjing/Developer/bodymap` was read only, not edited. "Current" or "the site" means the English overlay `src/content/i18n/en/*.json` and the Chinese master records `src/content/*.json` as read on 2026-12-02.

## How to read this dossier

- Every fact carries its source as `[Publisher — "Page title"](URL), checked 2026-12-02`. In section 2, each reading starts with a numbered source list, and facts cite it by key (for example [G1]). Every source in this dossier was checked on 2026-12-02.
- **unverified** marks a point that could not be confirmed from an official source. The text next to it says what was found instead.
- Source order: federal health authority and public patient information (HHS, CDC, NIH/NLM MedlinePlus, NHLBI, NIDDK, NIAMS, NEI, CMS, HealthCare.gov, FCC, HRSA), then guideline issuers and medical societies (USPSTF, AHA/ACC, ADA, AASM, AAP, NAEPP), then FDA, then manufacturers for device availability. MSD/Merck Manuals were not used.
- Section 3 uses the urgency the site already gives each disease. It changes only who to contact and in what order.

## Access limits that affect completeness

- Several federal sites (fcc.gov, hrsa.gov, telehealth.hhs.gov, ninds.nih.gov) and ahajournals.org refuse automated fetches. Those pages were read in a normal browser session at the same URLs and are cited the same way. Recommendation tables published as images in the AHA guidelines were not transcribed.
- The session's web-search quota ran out partway through. After that, only pages with known addresses could be opened. Several **unverified** marks come from this limit, not from a source that contradicts the point.
- Five research helpers wrote parts of this dossier. The editor re-read the following sources directly on 2026-12-02 and confirmed them: the AHA chart "Understanding Blood Pressure Readings", CDC "Adult BMI Categories", ADA Standards of Care 2026 Tables 2.1 and 2.2, the USPSTF hypertension screening recommendation, and the MedlinePlus nitroglycerin and angina pages. Two helpers disagreed about the US nitroglycerin rule. The editor resolved it from the MedlinePlus pages, and the result is in §3.3 and §4.1.

## Summary: the differences that matter most to a US reader

1. **Blood pressure classification.** The site's bands and its classifier `src/lib/blood-pressure.ts` use China's 2024 grades. The US uses the 2025 AHA/ACC guideline categories:
   - Normal: below 120 **and** below 80.
   - Elevated: 120–129 **and** below 80.
   - Stage 1: 130–139 **or** 80–89.
   - Stage 2: 140 or higher **or** 90 or higher.
   - Severe: above 180 and/or above 120.
   - Emergency: severe plus symptoms; call 911.

   For example, 135/85 is "high-normal" on the site and Stage 1 in the US. The diastolic number has no "Elevated" level, so the classifier needs separate systolic and diastolic level tables (§2, blood-pressure).
2. **Who to contact first.** The site lists a hospital specialty first for 63 of 65 non-emergency diseases. In the US the first contact is:
   - a primary care provider (PCP), urgent care or telehealth;
   - a physical therapist, who can be seen directly in every state with conditions;
   - an OB-GYN, who needs no referral under the ACA.

   Whether a reader can book a specialist directly depends on the insurance plan. Three department ids have no US route: `fever-clinic`, `hepatobiliary-surgery` and `spine-surgery`. The emergency number is 911 only. The UI also names 999 and 112, which do not apply. Add 988 for crisis and Poison Help (1-800-222-1222). There is no national US advice line like NHS 111 (§1, §3).
3. **Units and diagnostic cutoffs in the other readings.**
   - Glucose is reported in mg/dL. ADA prediabetes starts at a fasting 100 mg/dL (5.6 mmol/L), not 6.1 mmol/L, and A1C has its own bands.
   - Temperature is in °F, with one fever threshold of 100.4°F (38°C) instead of Chinese fever grades.
   - Weight is in lb and in. CDC BMI categories are 25/30, not 24/28. NHLBI's waist limits are above 40 in for men and above 35 in for women, measured just above the hipbones (§2).
4. **Two UK safety instructions.**
   - **Angina:** the site waits for a second nitroglycerin dose. MedlinePlus says to call 911 if chest pain is not better, is worse or returns 5 minutes after the **first** dose, unless your provider told you to try 3 doses.
   - **Asthma:** the "blue reliever, 1 puff every 30–60 seconds, up to 10 puffs" regimen has no US counterpart. US advice is to follow the asthma action plan and call 911 if the medicine is not helping (§4.1, §4.6).
5. **Devices.**
   - The HUAWEI WATCH D2 has no FDA clearance and is not sold by Huawei in the US.
   - Samsung says its watch blood pressure feature cannot be used in the US.
   - Apple Watch Hypertension Notifications are FDA-cleared (K250507) and available in the US.
   - On US-bought Apple Watches with part numbers ending LW/A or LS/A, blood oxygen is calculated on the iPhone.
   - Samsung's FDA-authorized sleep apnea feature is missing from the site (§2).

Also important: the screening statements copy NHS rules. The US uses USPSTF rules instead:
- Blood pressure: check every adult from age 18, yearly from age 40.
- Diabetes: screen ages 35–70 with overweight, or BMI ≥ 23 for Asian Americans.

(§5)

## 1. How people get care in the United States

All sources below were read on 2026-12-02. Several federal sites (fcc.gov, hrsa.gov, bphc.hrsa.gov, telehealth.hhs.gov, ninds.nih.gov) refuse automated fetches with HTTP 403. Those pages were read in a normal browser session instead, and they are cited the same way.

### 1.1 Who to contact first for a non-urgent problem

- **Primary care provider (PCP).** HealthCare.gov defines a primary care provider as a clinician who provides, coordinates or helps a patient access a range of health care services. State law decides who may act as one. The listed types are physicians (M.D. or D.O.), nurse practitioners, clinical nurse specialists and physician assistants. [HealthCare.gov — "Primary care provider - Glossary | HealthCare.gov"](https://www.healthcare.gov/glossary/primary-care-provider/), checked 2026-12-02
- **Kinds of PCP.** MedlinePlus lists family practitioners (all ages), pediatricians (newborns to adolescents), geriatricians, internists (adults), and obstetrician/gynecologists, who often act as PCPs for women of childbearing age. Nurse practitioners and physician assistants may be the PCP in some practices. [MedlinePlus (NLM) — "Choosing a primary care provider: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/article/001939.htm), checked 2026-12-02
- **Choice of PCP.** Under the Affordable Care Act (ACA), a person can choose any available primary care provider in the plan's network. This does not apply to "grandfathered" plans, which are plans created or bought before March 23, 2010. [HealthCare.gov — "Doctor Choice & Emergency Room Access | HealthCare.gov"](https://www.healthcare.gov/health-care-law-protections/doctor-choice-emergency-room-access/), checked 2026-12-02
- **People without insurance: community health centers.** HRSA-funded health centers provide primary medical and dental care to people of all ages, whether or not they have health insurance. Fees are on a sliding scale based on ability to pay. [HRSA — "Get Health Care | HRSA"](https://www.hrsa.gov/get-health-care), checked 2026-12-02
- HRSA funds about 1,400 health centers with more than 16,600 service sites in all states, territories and DC. People find them with the Find a Health Center tool at findahealthcenter.hrsa.gov. [HRSA Bureau of Primary Health Care — "About the Health Center Program | Bureau of Primary Health Care"](https://bphc.hrsa.gov/about-health-center-program), checked 2026-12-02 · [HRSA — "Find a Health Center"](https://findahealthcenter.hrsa.gov/), checked 2026-12-02
- HealthCare.gov describes community health centers as low-cost care where "How much you pay depends on your income". It lists primary care, prenatal care and referrals to specialized care among their services. [HealthCare.gov — "Where to Receive Low Cost Health Care in Your Community | HealthCare.gov"](https://www.healthcare.gov/community-health-centers/), checked 2026-12-02

### 1.2 Going straight to a specialist: depends on the plan

The US has no single rule. Whether a reader needs a referral depends on the type of insurance plan.

- **Referral (definition).** HealthCare.gov defines a referral as a written order from the primary care doctor to see a specialist or get certain services. In many HMO plans a referral is generally needed before care from anyone other than the PCP. Without one, "the plan may not pay for the services." [HealthCare.gov — "Referral - Glossary | HealthCare.gov"](https://www.healthcare.gov/glossary/referral/), checked 2026-12-02
- **Specialist (definition).** A physician specialist concentrates on one area of medicine or one patient group. A non-physician specialist has extra training in a defined field of health care. [HealthCare.gov — "Specialist - Glossary | HealthCare.gov"](https://www.healthcare.gov/glossary/specialist/), checked 2026-12-02
- **HMO.** An HMO usually limits coverage to doctors who work for or contract with the HMO. It generally does not cover out-of-network care except in an emergency. The glossary entry does not mention referrals. The referral rule for HMOs comes from the "Referral" entry above. [HealthCare.gov — "Health Maintenance Organization (HMO)" glossary entry](https://www.healthcare.gov/glossary/health-maintenance-organization-hmo/), checked 2026-12-02
- **Plan types compared.** HealthCare.gov describes four network types. An **EPO** covers services only from in-network doctors, specialists and hospitals, except in an emergency. An **HMO** generally won't cover out-of-network care except in an emergency. A **POS** plan requires a referral from the primary care doctor to see a specialist. A **PPO** lets the member use out-of-network providers without a referral, at extra cost. [HealthCare.gov — "Health insurance plan & network types: HMOs, PPOs, and more | HealthCare.gov"](https://www.healthcare.gov/choose-a-plan/plan-types/), checked 2026-12-02
- **PPO (definition).** A PPO contracts with providers to form a network. Members pay less in-network and can use out-of-network providers at extra cost. [HealthCare.gov — "Preferred Provider Organization (PPO) - Glossary | HealthCare.gov"](https://www.healthcare.gov/glossary/preferred-provider-organization-ppo/), checked 2026-12-02
- **Medicare.** In **Original Medicare**, "In most cases you don't need a referral to see a specialist." In **Medicare Advantage**, "You may need to get a referral to see a specialist." [Medicare.gov (CMS) — "Compare Original Medicare & Medicare Advantage | Medicare"](https://www.medicare.gov/what-medicare-covers/your-medicare-coverage-choices/how-original-medicare-works), checked 2026-12-02
- **Medicare Advantage HMO.** In most cases a member must get a referral to see a specialist. Some services, such as yearly screening mammograms, don't require one. Care must generally come from in-network providers, except emergency care, urgent care received outside the plan's area, and temporary dialysis outside the area. [Medicare.gov (CMS) — "Health Maintenance Organizations (HMOs) | Medicare"](https://www.medicare.gov/health-drug-plans/health-plans/your-coverage-options/HMO), checked 2026-12-02
- **OB-GYN without a referral (ACA).** A plan cannot require a referral from a primary care provider before a person sees an in-network specialist for obstetric or gynecological care. This does not apply to grandfathered plans. [HealthCare.gov — "Doctor Choice & Emergency Room Access | HealthCare.gov"](https://www.healthcare.gov/health-care-law-protections/doctor-choice-emergency-room-access/), checked 2026-12-02
- **Emergency care out of network (ACA).** A plan cannot require prior approval before a person gets emergency room services from an out-of-network hospital or provider. [HealthCare.gov — "Doctor Choice & Emergency Room Access | HealthCare.gov"](https://www.healthcare.gov/health-care-law-protections/doctor-choice-emergency-room-access/), checked 2026-12-02
- **Medicaid.** Rules for Medicaid and CHIP managed-care plans vary by state and plan. **Unverified**: no Medicaid-wide official page was checked for this point.

Text an author can use: "In the US, whether you can book a specialist yourself depends on your insurance. HMO and POS plans usually need a referral from your primary care provider. PPO plans and Original Medicare usually don't. Check your plan's rules before you book. You never need a referral to see an in-network OB-GYN, and you never need prior approval for emergency care."

### 1.3 Prior authorization

- **Preauthorization (definition).** It is the plan's decision that a service, treatment plan, prescription drug or durable medical equipment is medically necessary. It is also called prior authorization, prior approval or precertification. A plan may require it before certain services, except in an emergency. It "isn't a promise" that the plan will pay. [HealthCare.gov — "Preauthorization - Glossary | HealthCare.gov"](https://www.healthcare.gov/glossary/preauthorization/), checked 2026-12-02
- In practice, the clinician's office usually requests prior authorization for scans such as MRI, procedures and some medicines. **Unverified**: no official page stating who files the request was checked. Wording for BodyMap: "Your plan may need to approve some tests or treatments first. Your doctor's office can tell you."

### 1.4 Same-day and after-hours care

- **Urgent care.** MedlinePlus describes urgent care as care for problems that are not life-threatening or disabling but need attention sooner than the reader's own provider can give. Examples are colds, flu, earaches, sprains and minor cuts or broken bones. [MedlinePlus (NLM) — "When to use the emergency room - adult"](https://medlineplus.gov/ency/patientinstructions/000593.htm), checked 2026-12-02
- **Calling the provider and after-hours lines.** If you are unsure and the problem is not serious, the same MedlinePlus page says to contact your provider. After hours, the call may go to an on-call nurse or provider. The provider or insurer may also offer a nurse telephone advice line. [MedlinePlus (NLM) — "When to use the emergency room - adult"](https://medlineplus.gov/ency/patientinstructions/000593.htm), checked 2026-12-02
- **Cost.** The same page says emergency department care can cost 2 to 3 times as much as the same care at a provider's office, or more. [MedlinePlus (NLM) — "When to use the emergency room - adult"](https://medlineplus.gov/ency/patientinstructions/000593.htm), checked 2026-12-02
- **Telehealth.** Telehealth, also called telemedicine, lets you see a provider by phone or video, send secure messages, and share readings such as blood pressure without going to the office. [HHS — "Why use telehealth? | Telehealth.HHS.gov"](https://telehealth.hhs.gov/patients/why-use-telehealth), checked 2026-12-02 (the requested URL /patients/understanding-telehealth redirects here)
- **Retail clinics** are walk-in clinics inside pharmacies or stores. **Unverified**: no federal patient page describing them was found. MedlinePlus only lists a "walk-in clinic" among numbers to keep in your phone.

### 1.5 No national non-emergency medical advice line

- No national, publicly available non-emergency medical advice number like the UK's NHS 111 was found in the federal sources checked. Web search budget ran out partway through this research. This finding therefore rests on the sources below and on earlier searches that found no general line. The finding is **not exhaustively verified**.
- **What exists instead:**
  - Nurse lines run by insurers and by the reader's own provider, as described by MedlinePlus above.
  - Lines limited to particular groups. Example: the TRICARE Global Nurse Advice Line (800-874-2273, option 1, 24/7) covers military health beneficiaries only, and members of the Uniformed Services Family Health Plan or TRICARE Prime Demo are excluded. [TRICARE — "Global Nurse Advice Line | TRICARE"](https://tricare.mil/NAL), checked 2026-12-02
  - County lines. Example: Los Angeles County's Nurse Advice Line (844-804-0055, option 2, 7 a.m.–10 p.m.) is for patients of county clinics and uninsured county residents. [Los Angeles County Health Services — "Nurse Advice Line"](https://lahs.lacounty.gov/patient-information/get-coverage/nurse-advice-line-information/), checked 2026-12-02
- **211.** 211 refers callers to health and human service agencies and community organizations. It is not medical triage. 211 reaches about 99% of the US population and covers all 50 states, DC and Puerto Rico. [FCC — "Dial 211 for Essential Community Services | Federal Communications Commission"](https://www.fcc.gov/consumers/guides/dial-211-essential-community-services), checked 2026-12-02
- **311.** Some communities use 311 for non-emergency calls to police and other government services. [FCC — "911 and E911 Services | Federal Communications Commission"](https://www.fcc.gov/general/9-1-1-and-e9-1-1-services), checked 2026-12-02

### 1.6 Emergency and crisis numbers

- **911 is the official emergency number** in the United States and Canada. It is designated for emergencies such as reporting a crime in progress, reporting a fire, or requesting an ambulance. Using 911 for non-emergencies may delay help for others. [FCC — "911 and E911 Services | Federal Communications Commission"](https://www.fcc.gov/general/9-1-1-and-e9-1-1-services), checked 2026-12-02
- **Coverage limit.** The FCC says virtually all carriers route 911 calls to an appropriate answering point. However, "emergency services through a PSAP may not be available in all localities." Some counties may still lack basic 911 service. [FCC — "911 and E911 Services | Federal Communications Commission"](https://www.fcc.gov/general/9-1-1-and-e9-1-1-services), checked 2026-12-02
- **Text-to-911.** Texting 911 is only available in certain locations. A voice call is always preferred whenever possible. Where texting is not supported, the carrier sends an automatic "bounce-back" message. The FCC publishes a monthly list of areas that support it. Texting apps that only message other app users are not required to support text-to-911. [FCC — "Text to 911: What You Need to Know | Federal Communications Commission"](https://www.fcc.gov/consumers/guides/what-you-need-know-about-text-911), checked 2026-12-02 (page last reviewed January 6, 2020)
- **When MedlinePlus says to use 911 or the ED.** Its definition: "If a person or unborn baby could die or be permanently disabled, it is an emergency." Call 911 to have the emergency team come right away when the person cannot wait. Examples include choking, stopped breathing, severe chest pain and a seizure lasting over 1 minute. [MedlinePlus (NLM) — "When to use the emergency room - adult"](https://medlineplus.gov/ency/patientinstructions/000593.htm), checked 2026-12-02
- **988 Suicide & Crisis Lifeline.** People call or text 988, or chat at 988lifeline.org. The line gives 24/7 confidential support for suicidal, mental health and substance-use crises. Callers press 1 for the Veterans Crisis Line and 2 for Spanish, or text AYUDA to 988. Video phone service is offered for ASL users. [FCC — "988 Suicide & Crisis Lifeline | Federal Communications Commission"](https://www.fcc.gov/988-suicide-and-crisis-lifeline), checked 2026-12-02
- **Poison Help: 1-800-222-1222.** It is available 24/7 in over 100 languages. [HRSA — "Home | Poison Help"](https://poisonhelp.hrsa.gov/), checked 2026-12-02
- **EMTALA.** Medicare-participating hospitals that offer emergency services must provide a medical screening examination to anyone who asks for examination or treatment for an emergency medical condition, including active labor, regardless of ability to pay. They must then give stabilizing treatment or arrange an appropriate transfer. [CMS — "Emergency Medical Treatment & Labor Act (EMTALA) | CMS"](https://www.cms.gov/medicare/regulations-guidance/legislation/emergency-medical-treatment-labor-act), checked 2026-12-02
  - EMTALA does not require urgent care centers to do this. **Unverified** as an explicit official statement. The CMS page names hospitals with emergency services. MedlinePlus advises going to an ER rather than urgent care for testicular torsion because surgery may be needed (see §3).

The current English UI says "call emergency services (911 in the US, 999 in the UK, 112 in the EU)" in `src/i18n/ui/en/site.ts` and `finder.ts`. A US edition should say 911 and add 988 and Poison Help where relevant.

### 1.7 Pharmacists

- **Vaccines.** "Many local pharmacies offer most recommended vaccines for adults." State laws on which vaccines a pharmacist can prescribe or give vary, and some states require a patient-specific prescription. [CDC — "Where to Find Vaccines | Adult Vaccines | CDC"](https://www.cdc.gov/vaccines-adults/recommended-vaccines/vaccine-planning.html), checked 2026-12-02
- **Paxlovid.** Under the FDA emergency use authorization, a state-licensed pharmacist may prescribe Paxlovid for mild-to-moderate COVID-19 in high-risk patients aged 12 or older who weigh at least 40 kg. This is subject to conditions: enough information on kidney and liver function, and a review of drug interactions. Otherwise the pharmacist refers the patient to a physician, APRN or PA. [FDA — Frequently Asked Questions on the Emergency Use Authorization for Paxlovid (PDF, dated 3/13/2024)](https://www.fda.gov/media/155052/download), checked 2026-12-02. **Whether this EUA authority is still in force on 2026-12-02 is unverified.** The newest FDA document found is dated March 2024.
- **OTC contraception.** FDA approved Opill (norgestrel) on July 13, 2023, as the first daily oral contraceptive for use in the US without a prescription. [FDA — "FDA Approves First Nonprescription Daily Oral Contraceptive"](https://www.fda.gov/news-events/press-announcements/fda-approves-first-nonprescription-daily-oral-contraceptive), checked 2026-12-02
- **Pharmacist-prescribed hormonal contraception** exists under some state laws. **Unverified**: no official multi-state source was checked. Do not state this on the site without a state-specific source.
- **OTC medicines.** FDA advises "working with your health care professionals, to choose and use over-the-counter medicine wisely". The page does not name pharmacists specifically. [FDA — "Understanding Over-the-Counter Medicines | FDA"](https://www.fda.gov/drugs/buying-using-medicine-safely/understanding-over-counter-medicines), checked 2026-12-02
- **Federal "Test to Treat".** **Unverified**: its current status was not checked. Leave it off the site.

### 1.8 Physical therapy, eye care and skin care without a physician

- **Physical therapy direct access.** APTA states that "all 50 states, the District of Columbia, and the U.S. Virgin Islands have either provisional or unrestricted direct access" to physical therapists. Provisions tied to treatment without a referral still exist in a number of states, such as visit or time limits. APTA keeps a state-by-state list. [APTA — "Direct Access Advocacy | APTA"](https://www.apta.org/advocacy/issues/direct-access-advocacy), checked 2026-12-02
- Insurers can still require a referral or physician sign-off for payment, even where state law allows direct access. **Unverified** for Medicare: the Medicare.gov therapy coverage pages could not be retrieved (404).
- **Eye and skin care.** Optometrists, ophthalmologists and dermatologists are often booked directly. Whether the plan pays depends on its referral rules (§1.2). Routine eye exams are often covered by separate vision plans. **Unverified** as a sourced statement. The plan-type rules above are the sourced part.

### 1.9 BodyMap departments mapped to US care

Specialty names follow ABMS member boards and certificates. [ABMS — "Specialty & Subspecialty Certificates | American Board of Medical Specialties"](https://www.abms.org/member-boards/specialty-subspecialty-certificates/), checked 2026-12-02

How to read the "Book directly?" column: **Yes** means a reader can book directly. **Plan** means it depends on the plan: often yes with a PPO or Original Medicare, and usually a referral with an HMO or POS (sources in §1.2).

| id | Current English name | US specialty name (ABMS or common usage) | Book directly? | Usual route in the US |
|---|---|---|---|---|
| `emergency` | Emergency department | Emergency medicine; "emergency department (ED)" or "emergency room (ER)" | Yes. No referral or prior approval needed (ACA, EMTALA) | Walk in, or call 911 for an ambulance |
| `fever-clinic` | Fever clinic | **No US equivalent.** There is no standing fever-clinic tier in US outpatient care. | n/a | Fever goes to the PCP (same-day visit or nurse line), telehealth, urgent care or a retail clinic. Danger signs go to the ED or 911. **Remove from US routes.** |
| `general-practice` | General practice | Primary care: family medicine, internal medicine (adults), pediatrics (children); also NPs and PAs | Yes | The reader's own PCP, or a community health center if uninsured. "General practice" is not the usual US term; use "primary care provider (PCP)". |
| `cardiology` | Cardiology | Cardiology (ABIM "Cardiovascular Disease"); electrophysiology for rhythm problems | Plan | PCP first, then referral. After an ED visit or hospital stay, follow-up is often arranged by the hospital. |
| `respiratory` | Respiratory medicine | Pulmonology (pulmonary medicine; ABIM "Pulmonary Disease") | Plan | PCP first (asthma and COPD are mostly managed in primary care), then a pulmonologist |
| `gastroenterology` | Gastroenterology | Gastroenterology (GI) | Plan | PCP first, then referral for endoscopy or colonoscopy. Prior authorization is often needed. |
| `neurology` | Neurology | Neurology | Plan | PCP first. Stroke goes to the ED by 911. |
| `endocrinology` | Endocrinology | Endocrinology (ABIM "Endocrinology, Diabetes and Metabolism") | Plan | PCP manages most type 2 diabetes. Endocrinology is by referral. |
| `nephrology` | Nephrology (kidneys) | Nephrology | Plan | PCP referral. Kidney stones and UTIs are not nephrology first contacts in the US (see `urology`). |
| `hematology` | Hematology (blood) | Hematology (often combined as hematology/oncology) | Plan | PCP first. Iron deficiency is usually handled by the PCP. |
| `rheumatology` | Rheumatology | Rheumatology | Plan | PCP first, then referral |
| `general-surgery` | General surgery | General surgery (ABS "General Surgery"); colon and rectal surgery for some bowel conditions | Plan | PCP or ED referral. Gallbladder removal is done by a surgeon (NIDDK). |
| `hepatobiliary-surgery` | Liver and gallbladder surgery | **No separate ABMS specialty.** Gallbladder surgery is general surgery. Complex liver and pancreas surgery is done by surgeons with hepato-pancreato-biliary (HPB), surgical-oncology or transplant training at larger centers. ABMS lists "Complex General Surgical Oncology" and "Transplant Hepatology", the latter a medical certificate. | n/a for readers | Replace with "general surgeon" in US routes. NIDDK: the doctor "may refer you to a gastroenterologist or surgeon". |
| `vascular-surgery` | Vascular surgery | Vascular surgery (ABS "Vascular Surgery") | Plan | Aortic dissection: 911 and ED, then vascular or cardiothoracic surgery. DVT: usually diagnosed and treated by the PCP, urgent care or ED with anticoagulants, not first by a vascular surgeon (see §3). |
| `urology` | Urology | Urology (American Board of Urology) | Plan | Kidney stones: ED or urgent care for severe pain, then urology. UTI: PCP, urgent care or telehealth. Testicular torsion: ED. |
| `orthopedics` | Orthopedics | Orthopaedic surgery; orthopaedic sports medicine; non-surgical primary-care sports medicine (FM, IM, EM, PM&R, pediatrics) | Plan | PCP, urgent care (injuries) or direct physical therapy first; orthopedics by referral or directly under PPO |
| `spine-surgery` | Spine surgery | **No separate ABMS specialty.** Spine surgery is done by orthopaedic surgeons and neurosurgeons (ABMS "Neurological Surgery"). NIAMS names both. | Plan | PCP, PT or PM&R first. Surgery "may be suggested if all other treatments tried have not relieved your pain" (NIAMS). Emergency red flags such as cauda equina signs go to the ED. |
| `pain-management` | Pain clinic | Pain medicine: ABMS subspecialty offered through anesthesiology, PM&R, neurology, family medicine, emergency medicine and radiology boards | Mostly by referral | Not a first contact. PCP first, then PT or PM&R, then pain medicine for persistent pain. Shingles-related nerve pain usually starts with the PCP. |
| `rehabilitation` | Rehabilitation | Physical medicine and rehabilitation (PM&R, "physiatry") for physicians; physical therapy (PT) and occupational therapy (OT) for therapy | PT: yes in all states with conditions (APTA). PM&R: Plan. | For most musculoskeletal problems, PT is the most common direct route. Use "physical therapy" in copy, not "rehabilitation department". |
| `dermatology` | Dermatology (skin) | Dermatology | Plan; often booked directly | Shingles and cellulitis: PCP, urgent care or telehealth first, not a dermatologist, because treatment is time-sensitive |
| `gynecology` | Gynecology | Obstetrics and gynecology (OB-GYN) | **Yes, in-network, no referral** (ACA; not grandfathered plans) | Direct or via PCP. Mastitis while breastfeeding: OB-GYN, PCP or the baby's pediatrician's lactation support. |
| `ophthalmology` | Ophthalmology (eyes) | Ophthalmology; optometrists (O.D.) for eye exams and many eye infections | Plan; often booked directly | Acute angle-closure glaucoma: ED or an ophthalmologist immediately (NEI). Pink eye: PCP, urgent care or telehealth. |
| `ent` | Ear, nose and throat (ENT) | Otolaryngology (ENT); ABMS "Otolaryngology – Head and Neck Surgery" | Plan | Ear infections, tonsillitis and sinusitis go to the PCP, urgent care or telehealth first. ENT only for repeated or complicated cases. |

**Ids with no direct US equivalent:** `fever-clinic` (none), `hepatobiliary-surgery` (general surgery in practice; HPB is a fellowship, not a specialty a reader books) and `spine-surgery` (orthopaedic surgery or neurosurgery). `pain-management` exists as "pain medicine" but is a referral-only, later-stage service, so it should not appear first in any US route. `nephrology` and `vascular-surgery` exist, but the current lists place them where US first contact is a different service (kidney stone, UTI, DVT).

Sources for the table rows: ABMS as cited above. Spine surgeons: [NIAMS — "Back Pain: Diagnosis, Treatment, and Steps to Take"](https://www.niams.nih.gov/health-topics/back-pain/diagnosis-treatment-and-steps-to-take), checked 2026-12-02. That page lists pain specialists, family or primary care doctors, orthopaedists, neurologists, neurosurgeons, physiatrists, rheumatologists and physical therapists. It names orthopaedists and neurosurgeons as performing spine surgery. Gallbladder: [NIDDK — "Treatment for Gallstones"](https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones/treatment), checked 2026-12-02 ("A surgeon performs an open cholecystectomy…"; referral "to a gastroenterologist or surgeon").

## 2. Body readings

The ten readings follow the order in `vitals.json`. Readings 1–5 cite sources inline. Readings 6–10 cite them by key from a source list at the start of each reading.

### Readings 1–5: blood pressure, heart rate, heart rhythm, SpO2, body temperature

Scope: the English edition, United States first. "Current" means the text in `src/content/i18n/en/vitals.json` and the band order, `severity`, `usual` and `measuresDirectly` values in `src/content/vitals.json` as read on 2026-12-02. All sources checked 2026-12-02.

Source-access notes:
- The 2025 BP guideline and the 2023 AF guideline full texts at ahajournals.org return 403 to scripted fetches. I read both in a normal browser session at the same URLs. Recommendation tables and some figures in both are images; I quote only text and HTML tables I could read.
- professional.heart.org, jacc.org and validatebp.org also return 403 to scripted fetches. validatebp.org was read in the browser.
- The session's web-search budget ran out partway through. Items that needed a further search are marked **unverified**.

---

#### blood-pressure

**1. Applicable US guideline**

- Guideline: "2025 AHA/ACC/AANP/AAPA/ABC/ACCP/ACPM/AGS/AMA/ASPC/NMA/PCNA/SGIM Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines". It was published 14 August 2025 in *Circulation* 152(11), doi 10.1161/CIR.0000000000001356, at the same time as *Hypertension* (doi 10.1161/HYP.0000000000000249) and *JACC* (doi 10.1016/j.jacc.2025.05.007). [AHA Journals — "2025 AHA/ACC/… Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults"](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356), checked 2026-12-02. Corrections were published (Circulation doi 10.1161/CIR.0000000000001396; Hypertension doi 10.1161/HYP.0000000000000257). These come from the Europe PMC record listing, and I did not read their content.
- The guideline replaces the 2017 guideline and keeps the 2017 categories unchanged. ACC lists the endorsing organizations. [ACC — "New High Blood Pressure Guideline Emphasizes Prevention, Early Treatment to Reduce CVD Risk" (14 Aug 2025)](https://www.acc.org/About-ACC/Press-Releases/2025/08/13/20/03/New-high-blood-pressure-guideline-emphasizes-prevention-early-treatment-to-reduce-cvd-risk), checked 2026-12-02.
- Patient page: [AHA — "Understanding Blood Pressure Readings"](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings) (last reviewed 14 Aug 2025), checked 2026-12-02.
- Home measurement patient page: [AHA — "Home Blood Pressure Monitoring"](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home) (last reviewed 14 Aug 2025), checked 2026-12-02.
- Low blood pressure: [NHLBI — "Low Blood Pressure"](https://www.nhlbi.nih.gov/health/low-blood-pressure) (last updated 24 Mar 2022) and [AHA — "Low Blood Pressure - When Blood Pressure Is Too Low"](https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/low-blood-pressure-when-blood-pressure-is-too-low) (last reviewed 6 May 2024), checked 2026-12-02.

**2. Units**

- mmHg on home monitors and in clinic records. The AHA and the guideline write it "mm Hg", and US devices and reports write "mmHg" (convention; no separate source). There is no secondary unit. The current `unit: "mmHg"` stays.

**3–4. US bands and classification rule**

The guideline's Table 4, "Categories of Blood Pressure in Adults*", reads verbatim from the HTML table [AHA Journals, 2025 guideline, Table 4](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356), checked 2026-12-02:

| Category | SBP | | DBP |
|---|---|---|---|
| Normal | <120 mm Hg | and | <80 mm Hg |
| Elevated | 120 to 129 mm Hg | and | <80 mm Hg |
| Hypertension Stage 1 | 130 to 139 mm Hg | or | 80 to 89 mm Hg |
| Hypertension Stage 2 | ≥140 mm Hg | or | ≥90 mm Hg |

- Footnote: "Adults with SBP and DBP in 2 categories should be designated to the higher BP category." The table "excludes individuals who are pregnant". BP is "based on an average of ≥2 careful readings obtained on ≥2 occasions". Source as above.
- Severe hypertension: "Severe hypertension in nonpregnant individuals, defined as blood pressure >180/120 mm Hg, without evidence of acute target organ damage, should be evaluated and treated in the outpatient setting…" (Top Take-Home Message 10). Hypertensive emergencies: "severe elevations in BP (>180/120 mm Hg) associated with evidence of acute target organ damage" (Section 6.2). Source as above.
- The AHA patient chart adds two rows. Severe Hypertension is "Higher than 180 and/or Higher than 120" (call your healthcare professional if you have no symptoms). Hypertensive Emergency uses the same numbers and says "If you have any of these symptoms, call 911." The page tells readers to wait 1 minute and retake a reading above 180/120. If it is still that high, they should check for chest pain, shortness of breath, back pain, numbness, weakness, change in vision or difficulty speaking. The page does not say which category applies to a split pair. It says only that "A higher systolic or diastolic reading may be used to diagnose high blood pressure." [AHA — "Understanding Blood Pressure Readings"](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings), checked 2026-12-02.
- Low blood pressure: NHLBI says "Low blood pressure is blood pressure that is lower than 90/60 mm Hg" [NHLBI — "Low Blood Pressure"](https://www.nhlbi.nih.gov/health/low-blood-pressure). The AHA says it "occurs when blood pressure is less than 90/60 mm Hg" [AHA — "Low Blood Pressure - When Blood Pressure Is Too Low"](https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/low-blood-pressure-when-blood-pressure-is-too-low). Both checked 2026-12-02. MedlinePlus states the normal adult range as "between 90/60 mmHg and 120/80 mmHg" [MedlinePlus — "Low blood pressure"](https://medlineplus.gov/ency/article/007278.htm) (reviewed 1/1/2025), checked 2026-12-02. The 2025 guideline does not define a hypotension category. I found no numeric hypotension definition in the guideline text I searched. Neither US patient page says whether "lower than 90/60" means both numbers or either one. The current site rule ("systolic < 90 **or** diastolic < 60") is therefore an editorial reading, not a quoted US rule (**unverified** as a US definition).
- Orthostatic hypotension: "a decrease in blood pressure of 20 mm Hg or more systolic or 10 mm Hg or more diastolic within three minutes" of standing from supine, or of head-up tilt to at least 60 degrees. The source is the 2011 consensus (Freeman et al.). It is measured after 5 minutes supine and again 3 minutes after standing. With supine hypertension (≥140/90 after 5 minutes supine), a systolic fall of ≥30 mm Hg is used. [AAFP — "Orthostatic Hypotension: A Practical Approach", Am Fam Physician 2022;105(1):39-49](https://www.aafp.org/pubs/afp/issues/2022/0100/p39.html), checked 2026-12-02. NHLBI's low-BP page gives no numeric definition, and MedlinePlus says only that "A drop of as little as 20 mmHg can cause problems for some people" (sources above).

Proposed US band list, in order. "Severity" reuses the existing enum. Each band's `feelings` need rewriting where noted.

| # | Label (US English) | Range text | Setting | Severity | Action |
|---|---|---|---|---|---|
| 0 | Low blood pressure | Lower than 90/60 mm Hg (systolic < 90 or diastolic < 60) | Any single reading | low | If you have symptoms such as dizziness or nausea, contact your healthcare professional (AHA). Call 911 for signs of shock (NHLBI). |
| 1 | Normal | Systolic < 120 **and** diastolic < 80 | Office (average of ≥2 readings on ≥2 occasions) | normal | None |
| 2 | Elevated | Systolic 120–129 **and** diastolic < 80 | Office | elevated | Lifestyle; recheck |
| 3 | Stage 1 hypertension | Systolic 130–139 **or** diastolic 80–89 | Office | high | See a healthcare professional |
| 4 | Stage 2 hypertension | Systolic ≥ 140 **or** diastolic ≥ 90 | Office | high | See a healthcare professional |
| 5 | Severe hypertension | Systolic > 180 and/or diastolic > 120, **no symptoms** | Single reading, rechecked after 1 minute | high | Contact your healthcare professional promptly |
| 6 | Hypertensive emergency | Systolic > 180 and/or diastolic > 120 **with** chest pain, shortness of breath, back pain, numbness, weakness, change in vision or difficulty speaking | Symptoms required | critical | Call 911 |

This is still seven bands. The current zh master has severities `low, normal, elevated, high, high, high, critical`, and the proposed list keeps that shape. The test in `blood-pressure.test.ts` that asserts this severity sequence would still pass if the US bands are mapped this way. Band meanings change, though: index 2 "High-normal 120–139/80–89" becomes "Elevated 120–129/<80", and the 160/100 split disappears.

**Classification rule, codeable** (office category, integers, from Table 4 and the >180/120 definitions):

```
sysLevel(s) = s < 120 → 1 (normal) | 120–129 → 2 (elevated) | 130–139 → 3 (stage 1) | 140–180 → 4 (stage 2) | s > 180 → 5 (severe)
diaLevel(d) = d < 80  → 1 (normal) |                          80–89  → 3 (stage 1) | 90–120  → 4 (stage 2) | d > 120 → 5 (severe)
band = max(sysLevel, diaLevel)        // "designated to the higher BP category"
if band == 1 and (s < 90 or d < 60) → band 0 (low)   // NHLBI/AHA 90/60; editorial "or"
band 6 (emergency) is never reached from numbers; it needs reported symptoms.
```

- The diastolic number has no "elevated" level. "Elevated" exists only when diastolic < 80. Floors are therefore not symmetric. Systolic floors are `120/130/140/181` and diastolic floors are `80/90/121` (diastolic skips level 2). The present code's `level()` with parallel floor arrays cannot express this. Use separate level tables.
- Severe uses strict ">" on both numbers. So 180/120 is Stage 2, while 181/x or x/121 is severe.
- Test vectors: 119/79 → Normal. 120/79 → Elevated. 129/80 → Stage 1. 135/85 → Stage 1 (the current code returns "high-normal"). 139/89 → Stage 1. 140/70 → Stage 2. 130/90 → Stage 2. 180/120 → Stage 2. 181/80 → Severe. 170/121 → Severe. 85/55 → Low. 150/55 → Stage 2 (split).
- What a single reading can say: the categories describe an average of ≥2 readings on ≥2 occasions (Table 4 note). A form that classifies one typed pair should say that the result describes that reading only.

**Home and ambulatory values corresponding to office values.** Guideline Table 7, "Values of Systolic/Diastolic Blood Pressure for Ambulatory and Home Blood Pressure Monitoring Corresponding to Office Systolic/Diastolic Blood Pressure Levels", verbatim:

| Office | HBPM | Daytime ABPM | Nighttime ABPM | 24-Hour ABPM |
|---|---|---|---|---|
| 120/80 | 120/80 | 120/80 | 100/65 | 115/75 |
| 130/80 | 130/80 | 130/80 | 110/65 | 125/75 |
| 140/90 | 135/85 | 135/85 | 120/70 | 130/80 |
| 160/100 | 145/90 | 145/90 | 140/85 | 145/90 |

[AHA Journals, 2025 guideline, Table 7](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001356), checked 2026-12-02.

- Table 9 footnote: "High out-of-office BP is defined as SBP ≥130 mm Hg or DBP ≥80 mm Hg when using awake BP and SBP ≥125 mm Hg or DBP ≥75 mm Hg when using 24-hour BP. These BP thresholds correspond to an office SBP ≥130 mm Hg or DBP ≥80 mm Hg." The footnote says it is unclear whether asleep BP should be used. Table 9 defines sustained normotension, sustained hypertension, masked hypertension (office not high, out-of-office high) and white-coat hypertension (office high, out-of-office not high). Source as above.
- Home BP monitoring is recommended to help confirm an office diagnosis and to track care [ACC press release, above]. "Reliance on cuffless devices, including smartwatches, for accurate blood pressure measurements should be avoided until these devices demonstrate greater precision and reliability" (Top Take-Home Message 9) [2025 guideline, above].
- Treatment goal: "The overarching BP treatment goal is <130/80 mm Hg for all adults, with additional considerations." [ACC — "New in Clinical Guidance | High Blood Pressure Focus of New ACC/AHA Guideline" (1 Oct 2025)](https://www.acc.org/Latest-in-Cardiology/Articles/2025/10/01/01/New-in-Clinical-Guidance-HBP), checked 2026-12-02.

**Measurement technique (US sources)**

- Use an automatic, cuff-style monitor on the upper arm. "Wrist and finger monitors are not recommended." Choose a validated device (validatebp.org, or ask a healthcare professional or pharmacist), and measure the arm to choose the cuff size. Before measuring, do not smoke, drink caffeinated beverages or exercise within 30 minutes, and empty your bladder. Rest at least 5 minutes without talking. Sit with the arm supported at heart level, with the cuff on bare skin just above the bend of the elbow. "Take two readings one minute apart" at the same time each day, and keep a log. Either arm is acceptable. A single high reading is not an immediate cause for alarm: retake it and tell your healthcare professional. [AHA — "Home Blood Pressure Monitoring"](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home), checked 2026-12-02.
- Cuff sizes by mid-upper-arm circumference: Small adult 22–26 cm (8.7–10.2 in), 12 × 22 cm cuff. Adult 27–34 cm (10.6–13.4 in), 16 × 30 cm. Large adult 35–44 cm (13.8–17.3 in), 16 × 36 cm. Extra-large adult 45–52 cm (17.7–20.5 in), 16 × 42 cm. Manufacturers do not size cuffs consistently, so check the device's stated range. [Target:BP (AHA/AMA) — "Selecting a Cuff Size"](https://targetbp.org/patient-measured-bp/implementing/smbp-selecting-the-right-cuff-size/), checked 2026-12-02.
- Validated devices: the AMA's US Validated Device Listing (VDL) at validatebp.org listed 178 devices. Categories are Home, Office, Ambulatory, Kiosk, Office Automated, RPM and Wrist. An independent committee reviews each device's validation documentation against the VDL Criteria, and the AMA receives no manufacturer funding for it. [AMA — "Devices | Validate BP"](https://www.validatebp.org/devices), checked 2026-12-02 (read in browser). The guideline links this site as "a carefully vetted list of validated devices available in the United States" (Section 3.1.1).
- Clinic measurement: "an average of ≥2 BP measurements obtained on ≥2 separate occasions" [2025 guideline, Section 3.1.1]. The office checklist (Figure 3) is an image and was not transcribed.

**5. Differences between current notes and US sources**

| Current English note | US position |
|---|---|
| Diagnosis per China: office ≥140/90 on 3 days; home average ≥135/85; ABPM 24-h ≥130/80, day ≥135/85, night ≥120/70 | US stage 1 begins at office 130/80. The equivalent home threshold is 130/80, and 135/85 home corresponds to office 140/90 (stage 2). Out-of-office "high" is awake ≥130/80 or 24-h ≥125/75 (Tables 7, 9). |
| "Higher grade counts" | Same rule in the US ("designated to the higher BP category"). Keep it, but cite Table 4. |
| 2 readings 30–60 s apart; 3rd if >10 mmHg difference; both arms first time | AHA home page: 2 readings 1 minute apart; either arm acceptable. No US patient source found for the >10 mmHg third-reading rule (**unverified** for US). |
| Large cuff if arm >32 cm; small if <24 cm | Use the Target:BP four-size table in inches and cm. |
| "Guideline does not recommend mercury monitors" | Not a US patient point. AHA instead says wrist and finger monitors are not recommended. |
| Standing measurement at 1 and 3 minutes; OH = fall **more than** 20/10 | US definition is **20 mm Hg or more** systolic or **10 mm Hg or more** diastolic within 3 minutes (≥, not >). Measure after 5 min supine, then 3 min standing (AAFP/consensus). |
| Treatment target <140/90, then <130/80 | US: <130/80 for all adults, with additional considerations. |
| "Call emergency services" | Say "call 911" (AHA wording). Add "wait 1 minute and retake" (already present). |
| ACC/AHA categories given as a side note | These become the bands. Remove the China note. |
| None | Add: do not rely on cuffless devices or smartwatches for BP measurement (2025 guideline). |

**6. Devices (US)**

| Current row | US status | Recommendation |
|---|---|---|
| Upper-arm electronic BP monitor (`measuresDirectly: true`) | Noninvasive BP measurement systems are Class II, 510(k) required (21 CFR 870.1130, product code DXN) [FDA — Product Classification "DXN"](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPCD/classification.cfm?ID=DXN), checked 2026-12-02. AHA recommends upper-arm cuffs and validatebp.org. | Keep. Rewrite the note to cite AHA and the VDL instead of China's guideline. |
| HUAWEI WATCH D2 (`true`) | No FDA 510(k) found for any Huawei Technologies applicant. openFDA's 510(k) search for applicant "huawei" returned only two glove clearances from Chifeng Huawei Medical Science & Technology Co. [FDA openFDA — device/510k, applicant:huawei](https://api.fda.gov/device/510k.json?search=applicant:huawei&limit=20), checked 2026-12-02. consumer.huawei.com/us/ serves the "Huawei Global" page. It has no prices or buy buttons, and its wearables list shows WATCH D3, not D2 [Huawei — "Huawei Global | Smartphones,Laptops,Tablets,Watches and Smart Home"](https://consumer.huawei.com/us/), checked 2026-12-02. US retail sale was not confirmed (**unverified**; no official Huawei US store page found). | Remove for the US edition, or label "not FDA-cleared; not sold by Huawei in the US." The Guangdong registration text must not appear in the US edition. |
| Samsung Galaxy Watch, Samsung Health Monitor BP (`false`) | Samsung US: "While you cannot use it to monitor blood pressure in the United States, you can record electrocardiogram (ECG) data, determine your heart's rhythm, monitor for signs of sleep apnea…" (Samsung Health Monitor blurb on [Samsung US — "Check your blood pressure using a Galaxy smartwatch"](https://www.samsung.com/us/support/answer/ANS10010530/), checked 2026-12-02). The same page's body describes calibration (every 28 days, 3 cuff readings within 30 minutes, Android 12+, Wear OS 4.0+) without a US statement, so the page contradicts itself. An openFDA search for Samsung 510(k)s under product codes DXN, DQA, SFR or QDB returned no records [FDA openFDA — device/510k query](https://api.fda.gov/device/510k.json?search=applicant:samsung+AND+product_code:(DXN+OR+DQA+OR+SFR+OR+QDB)&limit=20) (HTTP 404 = no matches), checked 2026-12-02. | Remove for the US, or state "not available in the US (Samsung)." |
| Apple Watch, Hypertension notifications (`false`) | FDA 510(k) **K250507**, "Hypertension Notification Feature (HTNF)", Apple Inc., decision 09/11/2025, Substantially Equivalent. Regulation 21 CFR 870.2380 (Cardiovascular Machine Learning-Based Notification Software), product code SFR (reassigned by a 12 Sep 2025 letter; originally QXO). Indications: "intended for over-the-counter (OTC) use by adults age 22 and over who have not been previously diagnosed with hypertension. It is not intended to replace traditional methods of diagnosis, to monitor hypertension treatment effect, or to be used as a method of blood pressure surveillance. It is not intended for use during pregnancy. The absence of a notification does not indicate the absence of hypertension." [FDA — 510(k) K250507](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K250507) and [decision letter/summary PDF](https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250507.pdf), checked 2026-12-02. Apple US: Series 9 or later or Ultra 2 or later (not SE), iPhone 11 or later, age 22+, not pregnant, not previously diagnosed. It analyzes 30-day periods. After a notification, it prompts a 7-day Blood Pressure Log with a third-party cuff. It "might not be available on Apple Watch Series 12 or Apple Watch Ultra 4 in your region" because further clearances are pending [Apple Support — "Hypertension notifications on your Apple Watch"](https://support.apple.com/en-us/117296) (published 14 Sep 2026). The US is listed as available [Apple — "watchOS Feature Availability"](https://www.apple.com/watchos/feature-availability/). Both checked 2026-12-02. | Keep. Rewrite for the US: FDA-cleared OTC (K250507), US-available, no mainland-China text, add the Series 12/Ultra 4 caveat. |

Missing US device types: a wrist cuff is a common US purchase that the AHA discourages. That warning belongs in the cuff row's note rather than a new row (source: AHA home monitoring page above).

---

#### heart-rate

**1. Applicable US source**

There is no US clinical practice guideline that sets population bands for resting heart rate. Official US patient sources define the numbers:
- [AHA — "All About Heart Rate"](https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/all-about-heart-rate-pulse) (last reviewed 13 May 2024): "A normal resting heart rate is between 60 and 100 beats per minute" (sitting or lying, calm, well). A lower rate is "common for athletes". "Call 911 if your heart rate is suddenly very high or very low for you." Contact your healthcare professional if the rate is consistently slower or faster than usual, especially with weakness or dizziness. Checked 2026-12-02.
- [AHA — "Tachycardia: Fast Heart Rate"](https://www.heart.org/en/health-topics/arrhythmia/about-arrhythmia/tachycardia--fast-heart-rate) (24 Sep 2024): "Tachycardia is a resting heart rate over 100 beats per minute." Checked 2026-12-02.
- [AHA — "Bradycardia: Slow Heart Rate"](https://www.heart.org/en/health-topics/arrhythmia/about-arrhythmia/bradycardia--slow-heart-rate) (25 Sep 2024): "An adult resting heart rate of fewer than 60 beats per minute (BPM) qualifies as bradycardia." It may fall below 60 during sleep, and athletes and physically active adults can be below 60. Checked 2026-12-02.
- [MedlinePlus — "Pulse"](https://medlineplus.gov/ency/article/003399.htm) (reviewed 1/1/2025): 60–100 for children 10 and older and adults; 40–60 for well-trained athletes. Child ranges: newborn 70–190, 1–11 months 80–160, 1–2 years 80–130, 3–4 years 80–120, 5–6 years 75–115, 7–9 years 70–110. Checked 2026-12-02.

**2. Units**: "bpm" (beats per minute). The AHA writes "BPM" on the bradycardia page and "beats per minute" elsewhere. No secondary unit.

**3. Bands (current vs US)**: The current four bands match US sources: < 60 (slow; bradycardia per AHA), 40–60 athletes (MedlinePlus), 60–100 (AHA/MedlinePlus), > 100 (tachycardia per AHA). The operators are consistent: AHA "fewer than 60", "over 100", "between 60 and 100". Change the `standard` text to cite AHA and MedlinePlus as the source of the cutoffs. No band change is needed. Optional: note that children's ranges differ (MedlinePlus table).

**5. Technique differences**

| Current note | US source |
|---|---|
| "Rest for at least 10 minutes before you check" | Neither AHA nor MedlinePlus gives a 10-minute figure. AHA says to measure sitting or lying down, calm. The 10-minute figure is **unverified** for the US. Replace it with the AHA wording. |
| Wrist or neck; count 1 minute, or 30 s × 2 | MedlinePlus: count 1 full minute; 30 s × 2 or 15 s × 4 is usually accurate. AHA: count beats in 60 seconds; sites are wrist, inside of the elbow, side of the neck, top of the foot. |
| Neck: one side only, sit or lie | Same in MedlinePlus ("Never check both sides of the neck at once"). |
| "Call emergency services" for chest pain | Say "call 911". Also add AHA's "Call 911 if your heart rate is suddenly very high or very low for you." |

**6. Devices**

| Current row | US status |
|---|---|
| Feeling the pulse with fingers | Keep (MedlinePlus/AHA technique). |
| Apple Watch, Heart Rate app and high/low heart rate notifications | Apple US: "available only on Apple Watch Series 1 or later for ages 13 and up". The user chooses the BPM thresholds, and there are no notifications in Low Power Mode. "Apple Watch cannot detect heart attacks." [Apple Support — "Heart health notifications on your Apple Watch"](https://support.apple.com/en-us/120276) (published 28 Sep 2026), checked 2026-12-02. The current text matches. Heart-rate display is not a separately FDA-authorized function (I searched no record; treat it as a wellness feature, **unverified**). |
| Fingertip pulse oximeter (pulse rate) | Keep. See the spo2 section for FDA status (prescription/510(k) vs OTC wellness). |

---

#### heart-rhythm

**1. Applicable US guideline**

- [AHA Journals — "2023 ACC/AHA/ACCP/HRS Guideline for the Diagnosis and Management of Atrial Fibrillation: A Report of the American College of Cardiology/American Heart Association Joint Committee on Clinical Practice Guidelines"](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001193), *Circulation* 149(1), originally published 30 Nov 2023. Checked 2026-12-02 (read in browser).
  - The guideline introduces a stage-based classification "recognizing AF as a progressive disease" (Section 2.2, Figure 4 "AF Stages: Evolution of Atrial Arrhythmia Progression"). The stage figure is an image; its stage definitions were not transcribed (**unverified** wording).
  - Diagnosis by consumer devices: "Electrocardiographic monitors often deploy automated algorithms for AF detection, but due to variable accuracy, the initial diagnosis should rely on a health care professional's examination of the electrocardiographic tracing. Although photoplethysmography monitors may alert individuals to obtain an electrocardiographic tracing, it is not sufficiently reliable to establish an AF diagnosis." Also: "mass population screening with a smartwatch app only rarely detected a new diagnosis of AF."
- Patient pages: [AHA — "What are the Symptoms of Atrial Fibrillation?"](https://www.heart.org/en/health-topics/atrial-fibrillation/what-are-the-symptoms-of-atrial-fibrillation-afib-or-af) (last reviewed 27 Jun 2025). Some people have no symptoms. Listed symptoms are fatigue, rapid and irregular heartbeat, fluttering or "thumping" in the chest, dizziness, shortness of breath and anxiety, weakness, faintness or confusion, fatigue when exercising, sweating, and chest pain or pressure. Chest pain or pressure is a medical emergency. For stroke signs (B.E. F.A.S.T.), "call 911 … even if the symptoms go away". Checked 2026-12-02. [NHLBI — "Atrial Fibrillation Symptoms"](https://www.nhlbi.nih.gov/health/atrial-fibrillation/symptoms) (last updated 30 Nov 2022): AF "often occurs with no symptoms". The most common symptom is fatigue. The page gives no 911 advice. Checked 2026-12-02.

**2. Units**: no numeric unit. The reading is a rhythm classification as shown by the ECG app. US wording on Apple's US page: "Sinus rhythm", "Atrial fibrillation (AFib)", "Low or high heart rate", "Inconclusive", "Poor Recording" (version 2).

**3. Bands**: No US guideline defines consumer-facing bands for heart rhythm. The current three bands (sinus rhythm; AFib; AFib with emergency symptoms) are built from Apple's app categories plus emergency advice. For the US:
- Band 1 "Sinus rhythm, 50–100 bpm, regular": Apple US defines sinus rhythm as "a uniform beat between 50 and 100 BPM" [Apple Support — "Take an ECG with the ECG app on Apple Watch"](https://support.apple.com/en-us/120278) (14 Sep 2026), checked 2026-12-02. Keep it, citing Apple. Note that this differs from the AHA resting-rate band (60–100).
- Band 2 "AFib": keep. Add that a watch result is not a diagnosis and that a clinician must review the tracing (2023 guideline).
- Band 3 "AFib with emergency symptoms": change the source from NHS to the AHA symptoms page. The action is call 911 for chest pain or pressure or stroke signs. The current note "Do not drive yourself to the emergency department" is NHS-derived and was not found on the US pages read (**unverified** for US; keep only if another US source is found).
- `standard` text: replace "NHS atrial fibrillation page" with the AHA/NHLBI pages and the 2023 ACC/AHA/ACCP/HRS guideline.

**5. Technique/notes differences**: The current notes are generic and match US content. Change "call emergency services" to "call 911". The note on blood thinners is generic and needs no US change. Add the 2023 guideline point that smartwatch PPG alerts cannot establish an AF diagnosis.

**6. Devices**

| Current row | FDA status | US availability / requirements |
|---|---|---|
| Apple Watch, ECG app (`true`) | De Novo **DEN180044**, "ECG App", Apple Inc., granted 11 Sep 2018, 21 CFR 870.2345, product code QDA ("Electrocardiograph software for over-the-counter use") [FDA — De Novo DEN180044](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?ID=DEN180044). ECG App version 2: 510(k) **K201525**, decision 10/08/2020, QDA [FDA — 510(k) K201525](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K201525). Both checked 2026-12-02. | US: listed as available [Apple — "watchOS Feature Availability"](https://www.apple.com/watchos/feature-availability/). Series 4 or later and all Ultra; not SE. Not for people under 22. 30-second recording, finger on the Digital Crown. AFib is checked at 50–120 BPM (v1) or 50–150 BPM (v2). Cannot detect heart attacks, blood clots, stroke, high blood pressure, heart failure, high cholesterol or other arrhythmias [Apple Support 120278, above]. Remove "Available in mainland China…". |
| Apple Watch, Irregular Rhythm Notifications (`false`) | De Novo **DEN180042**, "Irregular Rhythm Notification Feature", Apple Inc., 09/11/2018, regulation 870.2790, product code QDB [FDA — De Novo DEN180042](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?ID=DEN180042), checked 2026-12-02. | US: available (feature availability page). Not for under 22; "not designed for people who have been diagnosed with AFib"; checks occasionally, usually when still; off in Low Power Mode [Apple Support 120276, above]. |
| Apple Watch, AFib History (`false`) | 510(k) **K213971**, "Atrial Fibrillation History Feature", Apple Inc., 06/03/2022, product code QDB (Photoplethysmograph Analysis Software For Over-The-Counter Use) [FDA — 510(k) K213971](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K213971), checked 2026-12-02. | US: available. Requires a physician diagnosis of AFib and age 22+. Weekly estimate on Mondays, never 0% ("2% or less"). Wear at least 12 h/day, 5 days/week. Does not notify during an episode [Apple Support — "Track your AFib History with Apple Watch"](https://support.apple.com/en-us/108375) (14 Sep 2026), checked 2026-12-02. |

Missing US options. These are FDA-cleared and widely sold, though US retail availability was not checked beyond Samsung:
- Samsung Galaxy Watch ECG: 510(k) **K201168** "ECG Monitor App", 08/04/2020, QDA. **K230292** "Samsung ECG Monitor Application with Irregular Heart Rhythm Notification", 2023-05-02, QDA [FDA openFDA — device/510k, applicant Samsung Electronics](https://api.fda.gov/device/510k.json?search=applicant:%22samsung%20electronics%22&limit=50); [FDA — 510(k) K201168](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K201168). Both checked 2026-12-02. Samsung US says the Health Monitor app can "record electrocardiogram (ECG) data, determine your heart's rhythm" in the US (ANS10010530 page above). The ECG app is "not intended" for users under 22 [Samsung US — "How to set up the Samsung Health Monitor app"](https://www.samsung.com/us/support/answer/ANS10003432/), checked 2026-12-02.
- Fitbit: **K200948** "Fitbit ECG App" (2020-09-11, QDA); **K212372** "Fitbit Irregular Rhythm Notifications" (2022-04-08, QDB).
- AliveCor Kardia: e.g. **K191406** "KardiaMobile, KardiaStation" (2020-01-24, DXH); **K210753/K220350** "KardiaMobile 6L"; **K262139** "Kardia 1L (AC-037)" (2026-11-16).
- Fitbit and AliveCor records: [FDA openFDA — device/510k, applicant fitbit OR alivecor](https://api.fda.gov/device/510k.json?search=applicant:(fitbit+OR+alivecor)&limit=40), checked 2026-12-02.

---

#### spo2

**1. Applicable US sources**

No US clinical guideline sets consumer bands for SpO2. Official US sources:
- [MedlinePlus — "Pulse Oximetry"](https://medlineplus.gov/lab-tests/pulse-oximetry/) (last updated 12 Sep 2024): "A normal oxygen saturation level ranges between 95% and 100%." Contact your provider at 92% or lower. "If it falls to 88% or lower, seek immediate medical attention." Results "may be 2% to 4% higher or lower than your actual blood oxygen level." Dark nail polish, artificial nails, darker skin pigmentation, poor circulation, cold skin and tobacco use can affect results. Checked 2026-12-02.
- [FDA — "Pulse Oximeters"](https://www.fda.gov/medical-devices/products-and-medical-procedures/pulse-oximeters) (content current 01/06/2025). It cites "ongoing concerns that pulse oximeters may be less accurate in individuals with darker skin pigmentation". Consumer advice: "Do not rely only on a pulse oximeter", track symptoms, and "Contact a health care provider if your symptoms are serious or get worse." The 2021 safety communication ("Pulse Oximeter Accuracy and Limitations: FDA Safety Communication") is now linked only as an archived copy. It lists poor circulation, skin pigmentation, skin thickness, skin temperature, tobacco use and fingernail polish as factors. Checked 2026-12-02. The archived copy itself returned 403 (not read directly).
- Draft guidance: "Pulse Oximeters for Medical Purposes - Non-Clinical and Clinical Performance Testing, Labeling, and Premarket Submission Recommendations", issued 7 Jan 2025 (docket FDA-2023-N-4976). It will supersede the 2013 510(k) guidance when final [FDA — "Pulse Oximeters"](https://www.fda.gov/medical-devices/products-and-medical-procedures/pulse-oximeters). It proposes Monk Skin Tone Scale plus individual typology angle assessment and more study participants. OTC general-wellness oximeters are "not reviewed or evaluated by the agency prior to being available to the public", and the guidance does not apply to them. A small number of medical-purpose oximeters are OTC after FDA clearance [FDA — "FDA Proposes Updated Recommendations to Help Improve Performance of Pulse Oximeters Across Skin Tones" (6 Jan 2025)](https://www.fda.gov/news-events/press-announcements/fda-proposes-updated-recommendations-help-improve-performance-pulse-oximeters-across-skin-tones), checked 2026-12-02. Whether the draft has since been finalized was not checked (**unverified**).
- Coverage threshold (context only): Medicare covers home oxygen at rest with arterial PO2 ≤55 mm Hg or saturation ≤88% (Group I). Group II covers 56–59 mm Hg or 89% with edema, pulmonary hypertension/cor pulmonale or hematocrit >56%. [CMS — "Home Use of Oxygen" (NCD 240.2), version 2, effective 09/27/2021](https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=169), checked 2026-12-02. The page carries an "older version" banner, and the current version was not read (**unverified**).
- NIH COVID-19 treatment guideline thresholds were not checked (those guidelines are archived; **unverified**). ATS home-oxygen guidance was not checked.

**2. Units**: "%" (SpO2). No secondary unit. Lab arterial blood gas reports SaO2 % and PaO2 in mm Hg (CMS NCD above uses mm Hg).

**3. Bands**: The current four bands follow MedlinePlus, and the operators match: ≤ 88% "seek immediate medical attention"; 89–92% "contact your provider" (MedlinePlus: "92% or lower"); 93–94% below normal, for which MedlinePlus gives no action; 95–100% normal. Keep them. The `standard` text already cites MedlinePlus. Action wording for the US: "≤ 88%: get medical help right away (call 911 if you also have severe trouble breathing)". The 911 clause is editorial and not in MedlinePlus; MedlinePlus says "seek immediate medical attention".

**5. Notes differences**: The current notes match MedlinePlus. Add FDA's "Do not rely only on a pulse oximeter" and the advice to track symptoms. Add that store-bought "wellness/sport" oximeters are not FDA-reviewed, while prescription and some OTC oximeters are FDA-cleared.

**6. Devices**

| Current row | US status |
|---|---|
| Fingertip pulse oximeter (`true`) | Medical-purpose oximeters are Class II and need a 510(k) (regulation 870.2700, product code DQA) [FDA — Product Classification "DQA"](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPCD/classification.cfm?ID=DQA), checked 2026-12-02. OTC general-wellness units are not FDA-reviewed (FDA press release above). Rewrite the note: check the box or label for "FDA cleared" and a 510(k) number. A device labeled for sports, aviation or wellness has not been evaluated for medical decisions. |
| Apple Watch, Blood Oxygen app (`true`) | Apple US: Series 6 or later and all Ultra; not SE. Not for under 18. "not intended for medical use and are only designed for general fitness and wellness purposes." "For models of Apple Watch purchased in the United States on or after January 18, 2024 … with part numbers ending in LW/A or LS/A, the Blood Oxygen data analysis is performed on iPhone and results can be viewed in the Health app." Fails with low perfusion, some tattoos, motion, or resting HR above 150 bpm [Apple Support — "How to use the Blood Oxygen app on Apple Watch"](https://support.apple.com/en-us/120358) (14 Sep 2026), checked 2026-12-02. On 14 Aug 2025 Apple said a redesigned feature measures on the watch and calculates on the paired iPhone for some US Series 9, Series 10 and Ultra 2 owners. It requires iOS 18.6.1 / watchOS 11.6.1 and "was enabled by a recent U.S. Customs ruling" [Apple Newsroom — "An update on Blood Oxygen for Apple Watch in the U.S."](https://www.apple.com/newsroom/2025/08/an-update-on-blood-oxygen-for-apple-watch-in-the-us/), checked 2026-12-02. The feature availability page lists the US as available, with "Measurements are calculated and viewed on iPhone in the Health app" (above). Not FDA-cleared; Apple describes it as wellness. The current state of the ITC/Masimo dispute after Sept 2026 was not checked (**unverified**); the Sept 2026 Apple page still describes iPhone-side analysis. Remove "Available in mainland China". Keep the US paragraph and state that the result appears in the iPhone Health app. |

---

#### body-temperature

**1. Applicable US sources**

No US guideline grades fever as low-grade, moderate, high or hyperpyrexia. US official sources define a single fever threshold, site differences, hypothermia and when to call.
- [MedlinePlus — "Body temperature norms"](https://medlineplus.gov/ency/article/001982.htm) (reviewed 1/1/2025): average "98.6°F (37°C)"; some studies show "97°F (36.1°C) to 99°F (37.2°C)"; "A temperature over 100.4°F (38°C) most often means you have a fever". Lowest in the early morning. Checked 2026-12-02.
- [MedlinePlus — "Fever"](https://medlineplus.gov/ency/article/003090.htm) (reviewed 7/31/2024). Children: rectal 100.4°F (38°C) or higher; oral 99.5°F (37.5°C) or higher; armpit 99°F (37.2°C) or higher. Adults: fever likely when oral temperature is above 99°F to 99.5°F (37.2°C to 37.5°C), depending on time of day. Call the provider right away for an infant 3 months or younger with rectal ≥100.4°F, or an adult with ≥105°F (40.6°C) unless it comes down readily and they are comfortable. Call 911 for, among others, someone who cannot be awakened easily, confusion, difficulty breathing, blue lips, tongue or nails, very bad headache, stiff neck or seizure. Checked 2026-12-02.
- [MedlinePlus — "Temperature measurement"](https://medlineplus.gov/ency/article/003400.htm) (reviewed 1/14/2026). Average oral 98.6°F (37°C). Rectal and ear run 0.5–1°F higher than oral, and armpit and forehead scanner run 0.5–1°F lower. Fever is a reading 1–1.5°F above your normal. Wait 20–30 minutes after smoking, eating or a hot or cold drink, and 1 hour after heavy exercise or a hot bath. Times: oral 3 min or until beep; rectal (infants and small children) ½–1 inch, 3 min; armpit 5 min. Probe and forehead thermometers are more accurate than ear thermometers. Plastic strips are not recommended. The AAP recommends against mercury glass thermometers. Checked 2026-12-02.
- [AAP HealthyChildren — "How to Take Your Child's Temperature"](https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/How-to-Take-a-Childs-Temperature.aspx) (updated 4/17/2024). Fever "usually is a temperature of 100.4 degrees Fahrenheit (38 degrees Celsius) or higher". Rectal is best for infants under 3 months. Temporal artery can be used at all ages, tympanic from 6 months, oral from age 4, and armpit at any age for screening only (least accurate). Call the pediatrician right away for a child 2 months or younger with rectal ≥100.4°F, or if fever repeatedly rises above 104°F (40°C). Do not use mercury thermometers. Checked 2026-12-02.
- [AAP HealthyChildren — "Fever Without Fear: Information for Parents"](https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/Fever-Without-Fear.aspx) (updated 9/23/2025): under 3 months ≥100.4°F (38.0°C) → call right away; under 2 years, fever >24 h → call; 2 years and older, fever >3 days → call. Checked 2026-12-02.
- Hypothermia: "a dangerously low body temperature, below 95°F (35°C)". Call 911 "anytime you suspect someone has hypothermia" [MedlinePlus — "Hypothermia"](https://medlineplus.gov/ency/article/000038.htm) (reviewed 10/14/2025), checked 2026-12-02.
- CDC fever definition (100.4°F) for illness reporting: the CDC pages tried returned 404, so no CDC citation was obtained (**unverified**).

Operator note: MedlinePlus "Body temperature norms" says "**over** 100.4°F". AAP and MedlinePlus "Fever" (rectal) say "100.4°F **or higher**". Use "100.4°F (38°C) or higher", the AAP form that most US pages use, and cite AAP.

**2. Units**: °F primary, °C secondary in parentheses, one decimal place (e.g. "100.4°F (38.0°C)"). US sources print °F first (all pages above). Current `unit: "°C"` should become "°F". The overlay can change `unit` and `range` text.

**3. Proposed US bands** (adult, oral unless stated). The current six bands use Chinese textbook grades. A US edition can keep the band count only by relabeling without "grades":

| # | Label | Range (°F, °C) | Source | Current severity |
|---|---|---|---|---|
| 0 | Hypothermia | Below 95°F (35°C) | MedlinePlus Hypothermia | critical |
| 1 | Normal | About 97–99°F (36.1–37.2°C); average 98.6°F oral | MedlinePlus norms | normal |
| 2 | Slightly raised | Oral above 99°F–99.5°F and below 100.4°F | MedlinePlus Fever (adult oral) | elevated |
| 3 | Fever | 100.4°F (38°C) or higher | AAP; MedlinePlus norms | high |
| 4 | High fever | Above 104°F (40°C) repeatedly → call the doctor (AAP, children); adults 105°F (40.6°C) or higher → contact a provider right away (MedlinePlus) | AAP; MedlinePlus Fever | high |
| 5 | (none in US sources) | Current "> 41.0°C (105.8°F) hyperpyrexia" has no US official source found | — | critical |

- Band 5 has no US source. Either merge it into band 4 with "105°F (40.6°C) or higher: contact a provider right away" or keep it marked as an editorial band. The overlay cannot drop a band, so this is a schema decision.
- The band boundaries between 99.5°F and 100.4°F are site-dependent. The US sources treat fever as one threshold plus site offsets, not as graded intensity.
- Infants: any rectal ≥100.4°F at 3 months or younger (AAP Fever Without Fear; MedlinePlus) or 2 months or younger (AAP How to Take…) → call right away. The two AAP pages use different ages; cite both or use "3 months or younger" with MedlinePlus.

**5. Technique differences**

| Current note | US source |
|---|---|
| Normal by site: oral 36.3–37.2, rectal 36.5–37.7, armpit 36–37 °C | MedlinePlus gives offsets instead: rectal and ear +0.5–1°F, armpit and forehead −0.5–1°F vs oral 98.6°F. Rewrite in °F with offsets. |
| "The NHS calls 38°C or higher a fever" | Replace with AAP: "100.4°F (38°C) or higher". |
| Daily variation and 1°C swing | MedlinePlus: lowest in early morning, highest in the evening. No US figure for the size of the swing was found (**unverified**). |
| Hypothermia "call emergency services… do not drive yourself" | MedlinePlus: call 911 anytime you suspect hypothermia. "Do not drive yourself" was not in the US source read. |
| None | Add the MedlinePlus wait times (20–30 min after eating or drinking, 1 h after exercise or bath) and the AAP site-by-age table. Add that mercury thermometers should not be used. |

**6. Devices**

| Current row | US status |
|---|---|
| Thermometer (`true`) | Split the note by US type: digital stick (oral, rectal, armpit), temporal artery (forehead), tympanic (ear), as in the AAP and MedlinePlus pages above. Mercury: AAP says do not use. EPA says "Some states and municipalities have passed laws or ordinances barring the manufacture, sale and/or distribution" of mercury fever thermometers, and that digital thermometers are the closest alternative [EPA — "Mercury Thermometers"](https://www.epa.gov/mercury/mercury-thermometers) (updated 8 Apr 2026), checked 2026-12-02. FDA: clinical electronic thermometers fall under 21 CFR 880.2910, Class II, 510(k) (product code FLL, which the database page names "Continuous measurement thermometer") [FDA — Product Classification "FLL"](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfPCD/classification.cfm?ID=FLL), checked 2026-12-02. Product code for ordinary home digital thermometers not separately confirmed (**unverified**). |
| Apple Watch, wrist temperature (`false`) | Apple US: Series 8 or later, any Ultra, or SE 3. Designed for users 14 or older. Needs about 5 nights for a baseline, then shows changes from baseline. "Not a medical device", not a thermometer, no on-demand readings [Apple Support — "Track your nightly wrist temperature changes with Apple Watch"](https://support.apple.com/en-us/102674) (14 Sep 2026), checked 2026-12-02. The current text matches. |
| Apple Watch, Vitals app (`false`) | Apple US: needs 7 nights for a typical range. Overnight heart rate, respiratory rate, blood oxygen, wrist temperature and sleep duration. Daytime resting HR and HRV on Series 12 / Ultra 4 only. "Vitals app measurements are not intended for medical use." On US-bought LW/A or LS/A watches, blood oxygen appears in Health, not Vitals [Apple Support — "Track your overnight and daytime vitals with Apple Watch"](https://support.apple.com/120142) (14 Sep 2026). "Available worldwide" [Apple — watchOS Feature Availability]. Both checked 2026-12-02. Add the US blood-oxygen caveat to the note. |

Possible US addition: Fitbit "Body Temperature Software (BTS)" has FDA De Novo **DEN230050** (2023-12-15, product code QZA) and 510(k) **K243778** (2025-02-13) (openFDA Fitbit/AliveCor query above). Its indications and US availability were not read (**unverified**). Do not add it without reading the FDA summary.

---

### Readings 6–10: blood glucose, respiratory rate, HRV, sleep breathing, body weight

How the citations work: each reading starts with a numbered source list in the required format, and each fact below cites its source by key, for example [G1]. A key always points to the page in that reading's list. All pages were opened on 2026-12-02. Where a page could not be opened, or did not contain the fact, the fact is marked **unverified**.

---

#### blood-glucose

**Sources**
- [G1] [American Diabetes Association Professional Practice Committee for Diabetes, Diabetes Care — "2. Diagnosis and Classification of Diabetes: Standards of Care in Diabetes—2026"](https://pmc.ncbi.nlm.nih.gov/articles/PMC12690183/), Diabetes Care 2026;49(Suppl. 1):S27–S49, doi:10.2337/dc26-S002, published online 2025-12-08, checked 2026-12-02
- [G2] [American Diabetes Association Professional Practice Committee for Diabetes, Diabetes Care — "6. Glycemic Goals, Hypoglycemia, and Hyperglycemic Crises: Standards of Care in Diabetes—2026"](https://pmc.ncbi.nlm.nih.gov/articles/PMC12690178/), Diabetes Care 2026;49(Suppl. 1):S132–S149, doi:10.2337/dc26-S006, checked 2026-12-02
- [G3] [CDC — "Diabetes Testing"](https://www.cdc.gov/diabetes/diabetes-testing/index.html), page dated 2024-05-15, checked 2026-12-02
- [G4] [NIDDK — "Diabetes Tests & Diagnosis"](https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis), last reviewed July 2022, checked 2026-12-02
- [G5] [NIDDK — "Low Blood Glucose (Hypoglycemia)"](https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/low-blood-glucose-hypoglycemia), last reviewed July 2021, checked 2026-12-02
- [G6] [CDC — "Low Blood Sugar (Hypoglycemia)"](https://www.cdc.gov/diabetes/about/low-blood-sugar-hypoglycemia.html), page dated 2024-05-16, checked 2026-12-02
- [G7] [CDC — "Diabetic Ketoacidosis"](https://www.cdc.gov/diabetes/about/diabetic-ketoacidosis.html), page dated 2024-05-15, checked 2026-12-02
- [G8] [Umpierrez GE et al., Diabetologia (joint ADA/EASD/JBDS/AACE/DTS consensus, also in Diabetes Care, doi:10.2337/dci24-0032) — "Hyperglycaemic crises in adults with diabetes: a consensus report"](https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/), Diabetologia 2024;67(8):1455–1479, checked 2026-12-02
- [G9] [FDA — "Blood Glucose Monitoring Devices"](https://www.fda.gov/medical-devices/in-vitro-diagnostics/blood-glucose-monitoring-devices), content current as of 2024-11-14, checked 2026-12-02
- [G10] [FDA — "FDA Clears First Over-the-Counter Continuous Glucose Monitor"](https://www.fda.gov/news-events/press-announcements/fda-clears-first-over-counter-continuous-glucose-monitor), news release 2024-03-05, checked 2026-12-02
- [G11] [FDA 510(k) letter K260935 — "Stelo Glucose Biosensor System" (Indications for Use, Form FDA 3881)](https://www.accessdata.fda.gov/cdrh_docs/pdf26/K260935.pdf), letter dated 2026-06-12, checked 2026-12-02
- [G12] [Abbott — "Abbott Receives U.S. FDA Clearance for Two New Over-the-Counter Continuous Glucose Monitoring Systems"](https://abbott.mediaroom.com/2024-06-10-Abbott-Receives-U-S-FDA-Clearance-for-Two-New-Over-the-Counter-Continuous-Glucose-Monitoring-Systems), 2024-06-10, checked 2026-12-02
- [G13] [Abbott — "Lingo by Abbott – Glucose Biosensor & App | Glucose Monitor"](https://www.hellolingo.com/), checked 2026-12-02
- [G14] [FDA — "Do Not Use Smartwatches or Smart Rings to Measure Blood Glucose Levels: FDA Safety Communication"](https://www.fda.gov/medical-devices/safety-communications/do-not-use-smartwatches-or-smart-rings-measure-blood-glucose-levels-fda-safety-communication), 2024-02-21, checked 2026-12-02

**1. Guideline that applies in the US**
- Diagnosis and prediabetes: ADA *Standards of Care in Diabetes—2026*, section 2, "Diagnosis and Classification of Diabetes", Tables 2.1 and 2.2 [G1]. The 2026 edition exists. It is the January 2026 supplement (Diabetes Care 2026;49 Suppl. 1), published online on 2025-12-08 [G1][G2].
- Low blood sugar levels, treatment goals and CGM targets: ADA *Standards of Care—2026*, section 6, "Glycemic Goals, Hypoglycemia, and Hyperglycemic Crises", Tables 6.2, 6.3 and 6.4 [G2].
- Hyperglycemic crises (DKA, HHS): the 2024 consensus report that section 6 cites [G8].
- Patient pages that state the same diagnostic numbers in mg/dL: CDC "Diabetes Testing" [G3] and NIDDK "Diabetes Tests & Diagnosis" [G4]. Low blood sugar: NIDDK [G5] and CDC [G6]. DKA warning signs and when to go to the ER: CDC [G7].

**2. Units**
- Primary: mg/dL. FDA: "In the U.S., meters report results in milligrams of glucose per deciliter of blood, or mg/dL." [G9]. CDC and NIDDK patient pages use only mg/dL [G3][G4].
- Secondary: mmol/L. ADA prints mmol/L in brackets after each mg/dL value, e.g. 126 mg/dL (7.0 mmol/L), 200 mg/dL (11.1 mmol/L), 70 mg/dL (3.9 mmol/L), 54 mg/dL (3.0 mmol/L) [G1][G2]. These pairs match dividing mg/dL by about 18. The factor 18 itself is not stated on the pages opened: **unverified as a quoted rule** (arithmetic only).
- A1C: percent. CDC and NIDDK report A1C only in % [G3][G4]. ADA gives % first and IFCC mmol/mol in brackets, e.g. "A1C ≥6.5% (≥48 mmol/mol)" and "5.7–6.4% (39–47 mmol/mol)" [G1]. ADA requires an NGSP-certified method standardized to the DCCT assay for diagnosis [G1]. US lab reports use % (inferred from CDC/NIDDK and ADA's ordering); a statement that US labs never print mmol/mol was not found: **unverified**.

**3. Bands as the US guideline defines them**

Population: non-pregnant adults. Specimen for diagnosis: plasma glucose measured by a laboratory, and A1C by an NGSP-certified method [G1]. Fasting = "no caloric intake for at least 8 h" [G1]. OGTT = 75 g anhydrous glucose in water, value at 2 h [G1]. Random = "any time of the day without regard to time since previous meal" [G1].

Diagnosis and prediabetes (ADA Tables 2.1, 2.2 [G1]; same numbers on CDC [G3] and NIDDK [G4]):

| Band (US label) | Fasting plasma glucose | 2-h plasma glucose, 75-g OGTT | A1C | Random plasma glucose |
|---|---|---|---|---|
| Normal | < 100 mg/dL (NIDDK: "≤ 99") | < 140 mg/dL (NIDDK: "≤ 139") | < 5.7% | — |
| Prediabetes | 100–125 mg/dL (5.6–6.9 mmol/L) = impaired fasting glucose (IFG) | 140–199 mg/dL (7.8–11.0 mmol/L) = impaired glucose tolerance (IGT) | 5.7–6.4% (39–47 mmol/mol) | not used |
| Diabetes | ≥ 126 mg/dL (≥ 7.0 mmol/L) | ≥ 200 mg/dL (≥ 11.1 mmol/L) | ≥ 6.5% (≥ 48 mmol/mol) | ≥ 200 mg/dL (≥ 11.1 mmol/L) **only** with classic symptoms of hyperglycemia or a hyperglycemic crisis |

- Note on CDC wording: CDC's table lists the normal 2-h value as "≤140 mg/dL" and prediabetes as "140 to 199 mg/dL", so 140 appears in both rows [G3]. ADA and NIDDK put 140 in prediabetes [G1][G4]. Use ADA/NIDDK.
- Confirmation: without unequivocal hyperglycemia, diagnosis needs two abnormal results, either two different tests from the same sample or the same test at two time points [G1].
- What to do: a home meter "cannot diagnose diabetes" [G4]; ADA says there is "insufficient evidence to support the use of continuous glucose monitoring (CGM)" for screening or diagnosis [G1]. A reader with a high home reading should get a lab test through a primary care clinician.
- A1C limits: may not be suitable with anemia, erythropoietin treatment, some hemoglobin variants, pregnancy, HIV and conditions that change red cell turnover; use plasma glucose instead (ADA Rec. 2.4) [G1].
- Point-of-care A1C for diagnosis: only FDA-approved devices in CLIA-certified laboratories of moderate complexity or higher (ADA Rec. 2.2b) [G1].
- OGTT preparation: at least 150 g/day carbohydrate for 3 days before, to avoid a false positive [G1].

Low blood sugar (ADA Table 6.4 [G2]; for people with diabetes):

| Band | Threshold | Source |
|---|---|---|
| Level 1 | < 70 mg/dL (3.9 mmol/L) and ≥ 54 mg/dL (3.0 mmol/L) | [G2] |
| Level 2 | < 54 mg/dL (3.0 mmol/L) | [G2] |
| Level 3 | A severe event with altered mental and/or physical status that needs another person's help, at any glucose value | [G2] |

- Patient wording: CDC: "Blood sugar below 70 mg/dL is considered low"; below 54 mg/dL is severe low [G6]. NIDDK: below 70 mg/dL for many people with diabetes; your number may differ [G5].
- What to do (level 1–2): treat at ≤ 70 mg/dL with fast-acting carbohydrate; ADA: 15 g for most people, recheck in 15 minutes, repeat if still low [G2]. NIDDK gives "15 to 20 grams", e.g. four glucose tablets or 4 oz non-diet juice, then recheck after 15 minutes [G5]. People on automated insulin delivery usually take 5–10 g [G2].
- What to do (level 3): glucagon (injection or nasal spray); others should "call 911 right away after giving you glucagon or if you don't have a glucagon emergency kit" [G5]. ADA 2026 adds Rec. 6.17 on keeping oral glucose in first-aid kits: **unverified** (seen only in a search summary, not opened in the ADA text).
- Symptoms from US pages: shakiness, hunger, tiredness, dizziness, irritability, fast or irregular heartbeat, headache, trouble seeing or speaking clearly; very low: loss of consciousness or seizure; during sleep: crying out or nightmares, sweating, waking tired or confused [G5]. CDC adds sweating, nervousness or anxiety, confusion, fainting [G6].

Treatment goals (not diagnostic bands; for people with diabetes) [G2]:
- A1C < 7% (< 53 mmol/mol) for many non-pregnant adults (Rec. 6.3a).
- Pre-meal capillary plasma glucose 80–130 mg/dL (4.4–7.2 mmol/L); peak after meals < 180 mg/dL (< 10.0 mmol/L), 1–2 h after the start of the meal (Table 6.3).
- CGM targets (Table 6.2): time in range 70–180 mg/dL > 70%; below 70 mg/dL < 4%; below 54 mg/dL < 1%; above 180 mg/dL < 25%; above 250 mg/dL < 5%. Older adults with complex or intermediate health: in range > 50%, below 70 < 1%, above 180 < 50%, above 250 < 10%. That these targets come from the international consensus on time in range is stated in ADA's references but was not confirmed in the text read: **unverified** attribution.

High blood sugar crisis:
- DKA (adults): glucose ≥ 200 mg/dL (11.1 mmol/L) **or** a prior history of diabetes at any glucose; blood β-hydroxybutyrate ≥ 3.0 mmol/L; and acidosis. Severity table: mild pH > 7.25 to < 7.30 or bicarbonate 15–18 mmol/L; moderate pH 7.00–7.25 or bicarbonate 10 to < 15; severe pH < 7.0 or bicarbonate < 10 [G8]. The single acidosis cutoff (pH < 7.3 and/or bicarbonate < 18 mmol/L) is in the report's Figure 2a image, which could not be read as text: **unverified** beyond the severity table.
- HHS: defined as significant hyperglycemia and hyperosmolality without severe ketonemia or acidosis; most have pH ≥ 7.30 and bicarbonate ≥ 18 mmol/L [G8]. The admission threshold of ≥ 600 mg/dL glucose and effective osmolality > 300 mOsm/kg is in Figure 2b (image): **unverified** from text.
- Euglycemic DKA in pregnancy or with some drugs can occur with glucose < 200 mg/dL [G2].
- What to do (patient): if sick or glucose ≥ 250 mg/dL, check glucose every 4–6 hours and test urine for ketones; go to the ER or call 911 if glucose stays at 300 mg/dL or above, breath smells fruity, vomiting keeps food and drink down, trouble breathing, or several DKA signs [G7]. CDC DKA symptoms: very thirsty, urinating a lot; later fast deep breathing, dry skin and mouth, flushed face, fruity-smelling breath, headache, muscle stiffness or aches, very tired, nausea and vomiting, stomach pain [G7].

Pregnancy (exclude from the adult bands above) [G1]:
- One-step 75-g OGTT at 24–28 weeks after ≥ 8 h fast; gestational diabetes if **any** value is met or exceeded: fasting 92 mg/dL (5.1 mmol/L), 1 h 180 mg/dL (10.0), 2 h 153 mg/dL (8.5).
- Two-step: 50-g 1-h screen ≥ 130, 135 or 140 mg/dL (7.2, 7.5 or 7.8 mmol/L) leads to a 100-g OGTT; diagnosis if ≥ 2 values met or exceeded: fasting 95 (5.3), 1 h 180 (10.0), 2 h 155 (8.6), 3 h 140 (7.8). ACOG notes one elevated value can be used.
- Before 15 weeks: ADA defines "abnormal glucose metabolism" in early pregnancy as A1C 5.9–6.4% (41–47 mmol/mol) or fasting 110–125 mg/dL (6.1–6.9 mmol/L) [G1].

Screening that touches this reading: test adults with BMI ≥ 25 kg/m², or ≥ 23 kg/m² in people of Asian ancestry, who have a risk factor; test everyone else from age 35 [G1]. (USPSTF version is under body-weight below.)

**4. Measurement technique notes that differ from the current English text**
- Current text says values are "plasma glucose from a vein" under the Chinese 2024 guideline. US: diagnosis uses laboratory plasma glucose or A1C; capillary meters and CGM are for self-monitoring, not diagnosis [G1][G4].
- Current IFG band is 6.1 to < 7.0 mmol/L (WHO 1999). US IFG starts at 100 mg/dL (5.6 mmol/L). A fasting value of 100–109 mg/dL is "normal" on the current page and "prediabetes" in the US [G1].
- Current page has no A1C band; in the US A1C is a primary diagnostic test with its own prediabetes range 5.7–6.4% [G1][G3].
- ADA hypoglycemia levels match the current text numerically (3.9 / 3.0 mmol/L) [G2]; only the unit changes to 70 / 54 mg/dL.
- Current crisis band uses "≥ 33.3 mmol/L" for HHS and "often ≥ 11.1" for DKA. US: DKA ≥ 200 mg/dL or known diabetes [G8]; patient action threshold is CDC's 300 mg/dL-and-persisting rule [G7].
- Alternate-site meter results "should never" be used to calibrate a CGM or for insulin dosing [G9].

**5. Devices**

| Row in vitals.json | US status | Source |
|---|---|---|
| Finger-prick blood glucose meter (measuresDirectly true) | Sold OTC in the US; reports mg/dL; accuracy depends on strips, technique, medicines, environment and storage. Replace the note "China's guideline advises everyone with diabetes…" with a US source. | [G9] |
| Continuous glucose monitor (measuresDirectly true) | Sold in the US. Prescription CGMs exist (e.g. Dexcom G7 is the predicate named in the Stelo file, K231081: **unverified** beyond the search listing). OTC CGMs: **Dexcom Stelo**, first OTC CGM, cleared 2024-03-05 (510(k) K234070), adults 18+ not on insulin; not designed to alert to dangerous lows [G10]. A second 510(k), **K260935** (2026-06-12), extends Stelo OTC use to "people 2 years and older not on insulin" [G11]. **Abbott Lingo** (OTC, users 18+ not on insulin, "NOT intended for diagnosis of diseases, including diabetes") is sold in the US, $54 for a 2-week plan [G12][G13]. **Abbott FreeStyle Libre Rio** (OTC, adults 18+ with type 2 diabetes not on insulin) was announced as cleared on 2024-06-10 [G12]; its 510(k) number and whether it is on sale now: **unverified**. Lingo's 510(k) number: **unverified**. | [G10]–[G13] |
| Apple Watch and other smartwatches and smart rings, "Cannot measure blood sugar" (measuresDirectly false) | Correct for the US. FDA "has not authorized, cleared, or approved any smartwatch or smart ring" that measures or estimates glucose on its own; watch apps that display data from FDA-authorized CGMs are different [G14]. Keep. | [G14] |

Missing common US device type: none essential. Optional: urine/blood ketone meters or strips, which CDC tells people to use when sick or ≥ 250 mg/dL [G7].

---

#### respiratory-rate

**Sources**
- [R1] [MedlinePlus (NLM) — "Vital signs"](https://medlineplus.gov/ency/article/002341.htm), review date 2025-01-01, checked 2026-12-02
- [R2] [MedlinePlus (NLM) — "Rapid shallow breathing"](https://medlineplus.gov/ency/article/007198.htm), review date 2025-04-01, checked 2026-12-02
- [R3] [Apple Support — "Track your sleep with Apple Watch" (watchOS 26 user guide)](https://support.apple.com/guide/watch/track-your-sleep-apd830528336/26/watchos/26), checked 2026-12-02
- [R4] [Apple Support — "Track your overnight and daytime vitals with Apple Watch"](https://support.apple.com/en-us/120142), published 2026-09-14, checked 2026-12-02
- [R5] [Apple — "watchOS Feature Availability"](https://www.apple.com/watchos/feature-availability/), checked 2026-12-02

**1. Guideline that applies in the US**
- No US guideline issuer publishes graded bands (slow / normal / fast) for adults at home. The official US source is MedlinePlus, which gives only a normal range [R1][R2].
- The two MedlinePlus pages differ. "Vital signs": "Breathing: 12 to 18 breaths per minute" for the average healthy adult at rest [R1]. "Rapid shallow breathing": "A normal breathing rate for an adult at rest is 12 to 20 breaths per minute" [R2]. Recommendation: keep 12–20 (the page whose topic is the abnormal rate, and the one the site already cites) and mention that MedlinePlus's vital-signs page says 12–18.
- Infants: "30 to 60 breaths per minute" [R2]. No child ranges on [R1].

**2. Units**
- Breaths per minute [R1][R2]. Same in English everywhere; no change.

**3. Bands**

| Band | Boundary | Source / status |
|---|---|---|
| Slow | < 12 at rest | Derived from the lower end of MedlinePlus normal [R1][R2]; no US page names a cutoff. Mark as derived. |
| Normal | 12–20 at rest (MedlinePlus "Vital signs": 12–18) | [R2] ([R1]) |
| Fast | > 20 at rest | Derived from [R2]; no US cutoff for "tachypnea" found. |
| Fast with danger signs → call 911 | Rapid breathing plus any of: bluish or grayish skin, nails, gums, lips or area around the eyes; chest pain; chest wall pulling in with each breath; fever; labored or difficult breathing; rapid breathing never had before; symptoms getting more severe | [R2] |

- Causes listed by MedlinePlus for rapid shallow breathing: asthma, blood clot in a lung artery, choking, COPD and other chronic lung disease, heart failure, bronchiolitis, pneumonia, transient tachypnea of the newborn, anxiety and panic, interstitial lung disease or bronchiectasis, diabetic ketoacidosis or other acid buildup [R2].
- The current "Slow" band and its causes rely on Cleveland Clinic, a US hospital, not a public authority. No MedlinePlus or NIH page for bradypnea was opened: **unverified** from an official source.

**4. Technique notes that differ from the current English text**
- Current note: "call emergency services now". US: "call 911, go to the emergency room, or contact the local emergency number" [R2].
- MedlinePlus "Vital signs" does not describe how to count breaths [R1]. No official US instruction on counting technique was found: **unverified**.

**5. Devices**

| Row | US status | Source |
|---|---|---|
| Apple Watch, breathing rate during sleep (measuresDirectly true) | Available in the US. Health app path on iPhone: Search › Respiratory › Respiratory Rate › Show More Respiratory Rate Data; "The Sleep entry shows the range of your respiratory rate as you've slept"; "Respiratory Rate measurements are not intended for medical use." Model list not on the page. | [R3] |
| Apple Watch, Vitals app (measuresDirectly false) | Vitals is "Available worldwide", so includes the US [R5]. Overnight metrics: heart rate, respiratory rate, blood oxygen, wrist temperature, sleep duration (HRV replaces sleep duration on Series 12 / Ultra 4). Next-morning notification when multiple metrics are outside the typical range; "not intended for medical use" [R4]. **US-specific difference:** for US models with part numbers ending LW/A or LS/A bought on or after 2024-01-18, "Blood Oxygen data is not available in the Vitals app"; blood oxygen is calculated on the iPhone instead [R4]. The current note lists blood oxygen as a Vitals input without this caveat. | [R4][R5] |

Missing common US device types: Samsung Galaxy Watch, Fitbit/Google Pixel Watch, Oura and Garmin also show sleep breathing rate. None of their pages was opened for this reading: **unverified**.

---

#### hrv

**Sources**
- [H1] [Cleveland Clinic — "Heart Rate Variability: What Is It?"](https://my.clevelandclinic.org/health/symptoms/21773-heart-rate-variability-hrv), last updated 2026-09-02, checked 2026-12-02 (US academic medical center; not a public authority)
- [H2] [Apple Developer — "heartRateVariabilitySDNN" (HealthKit documentation, JSON form of the page)](https://developer.apple.com/tutorials/data/documentation/healthkit/hkquantitytypeidentifier/heartratevariabilitysdnn.json), checked 2026-12-02
- [H3] [Apple Support — "Track your overnight and daytime vitals with Apple Watch"](https://support.apple.com/en-us/120142), published 2026-09-14, checked 2026-12-02
- [H4] [Oura — "Heart Rate Variability" (Oura Help)](https://support.ouraring.com/hc/en-us/articles/360025441974-Heart-Rate-Variability), checked 2026-12-02
- [H5] [Apple — "watchOS Feature Availability"](https://www.apple.com/watchos/feature-availability/), checked 2026-12-02

**1. Guideline that applies in the US**
- Explicit answer: **no US guideline gives population bands for HRV readings from consumer devices.** No CDC, NIH, MedlinePlus, AHA/ACC or USPSTF page with HRV bands was found. (The search budget ran out before a MedlinePlus HRV search could be run, so "none found" is based on the pages opened plus prior searches: treat as **unverified negative**.)
- The 1996 Task Force of the European Society of Cardiology and the North American Society of Pacing and Electrophysiology, "Heart rate variability: standards of measurement…" (Circulation 1996;93:1043) is the measurement standard; the AHA Journals page returned 403: **unverified**.
- Cleveland Clinic gives 24-hour SDNN values: < 50 ms "unhealthy", 50–100 ms "compromised", > 100 ms healthy, measured as "a standard deviation of milliseconds (ms) between heartbeats over 24 hours" [H1]. These apply to 24-hour ECG recordings, not to overnight or spot watch readings. Keep them out of the bands, as the current record does.

**2. Units**
- Milliseconds (ms) [H1][H2][H4].
- Apple: HealthKit "uses SDNN heart rate variability, which uses the standard deviation of the inter-beat (RR) intervals between normal heartbeats (typically measured in milliseconds)" [H2]. This verifies the "Apple uses SDNN" statement the Chinese review deleted.
- Oura: reports HRV in ms, recorded only during sleep in five-minute samples, shown as the night's average plus the highest value; typical span below 20 ms to above 200 ms; Oura's help page does not name RMSSD [H4]. That Oura, Fitbit, Garmin or Samsung use RMSSD: **unverified** (Garmin's HRV Status page had no metric text; the Fitbit help URL tried returned 404).

**3. Bands**
- One band, "Compare with your own baseline", is correct for the US. Cleveland Clinic: "HRV that's normal in one person may not be normal for someone else"; HRV falls with age; compare current HRV with past values [H1].
- Severity stays "normal" as a method marker only (as now).

**4. Technique notes**
- Same as current text: an ECG (US spelling on the source: "EKG") is more accurate; wrist trackers often "aren't sensitive enough to detect HRV accurately" [H1]. Use "EKG" or "ECG (EKG)" for US readers [H1].
- Add: SDNN and RMSSD values are not interchangeable, so numbers from different brands should not be compared (follows from [H2] and [H4] using different or unstated methods; editorial).

**5. Devices**

| Row | US status | Source |
|---|---|---|
| Apple Watch, HRV in the Vitals app (measuresDirectly true) | Vitals is available worldwide, including the US [H5]. On Series 12 or Ultra 4, HRV is shown overnight (replacing sleep duration) and as a daytime metric with resting heart rate; "Vitals app measurements are not intended for medical use" [H3]. Older models still record HRV in the Health app as SDNN samples [H2]. Current note is accurate for the US. | [H2][H3][H5] |

Missing common US device types: Oura (nightly average HRV in ms) [H4]; Fitbit/Pixel Watch, Garmin, WHOOP, Samsung: **unverified**.

---

#### sleep-breathing

**Sources**
- [S1] [Kapur VK et al., American Academy of Sleep Medicine, J Clin Sleep Med — "Clinical Practice Guideline for Diagnostic Testing for Adult Obstructive Sleep Apnea: An American Academy of Sleep Medicine Clinical Practice Guideline"](https://pmc.ncbi.nlm.nih.gov/articles/PMC5337595/), JCSM 2017;13(3):479–504, checked 2026-12-02
- [S2] [CMS — "Continuous Positive Airway Pressure (CPAP) Therapy For Obstructive Sleep Apnea (OSA)" (NCD 240.4)](https://www.cms.gov/medicare-coverage-database/view/ncd.aspx?ncdid=226), effective 2008-03-13; MCD marks this as an older version, checked 2026-12-02
- [S3] [NHLBI — "Sleep Apnea - Diagnosis"](https://www.nhlbi.nih.gov/health/sleep-apnea/diagnosis), last updated 2025-01-09, checked 2026-12-02
- [S4] [MedlinePlus (NLM) — "Obstructive sleep apnea - adults"](https://medlineplus.gov/ency/article/000811.htm), review date 2025-01-10, checked 2026-12-02
- [S5] [FDA — De Novo Summary DEN230041, "De Novo Classification Request for Sleep Apnea Feature" (Samsung)](https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN230041.pdf), and [FDA De Novo database entry](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/denovo.cfm?id=DEN230041), checked 2026-12-02
- [S6] [FDA 510(k) database — K240929 "Sleep Apnea Notification Feature (SANF)", Apple Inc.](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K240929), checked 2026-12-02
- [S7] [Apple Support — "Sleep apnea notifications on your Apple Watch"](https://support.apple.com/en-us/120031), published 2026-09-14, checked 2026-12-02
- [S8] [Apple — "watchOS Feature Availability"](https://www.apple.com/watchos/feature-availability/), checked 2026-12-02
- [S9] [Samsung US — "Samsung Health Monitor"](https://www.samsung.com/us/apps/samsung-health-monitor/), checked 2026-12-02

**1. Guideline that applies in the US**
- Diagnosis: AASM clinical practice guideline (Kapur 2017) [S1], which applies the ICSD-3 definition: obstructive respiratory disturbance index "≥ 5 events/h associated with the typical symptoms of OSA", or "≥ 15 events/h (even in the absence of symptoms)" [S1].
- Severity grades: the AASM guideline analyses at AHI ≥ 5, ≥ 15 and ≥ 30 but does not label them mild/moderate/severe in the text read [S1]. The conventional US grades (mild 5 to < 15; moderate 15 to < 30 or 15–30; severe ≥ 30 or > 30) come from the AASM 1999 "Chicago" criteria and the AASM Scoring Manual / ICSD-3, which could not be opened (journal link failed, ICSD-3 is paywalled): **unverified**, including the operator at 30. FDA's Samsung file uses "moderate-to-severe obstructive sleep apnea (AHI ≥15)" and "mild sleep apnea (AHI ≥ 5)" [S5], which confirms the 5 and 15 boundaries as inclusive lower bounds.
- Medicare coverage (a US payer rule, not a diagnosis guideline): CPAP is covered for AHI or RDI "greater than or equal to 15 events per hour", or "greater than or equal to 5 events and less than or equal to 14 events per hour" with documented sleepiness, impaired cognition, mood disorder or insomnia, or hypertension, ischemic heart disease or stroke history [S2].
- Patient pages: NHLBI [S3] and MedlinePlus [S4] give no AHI numbers.
- The current English source is the MSD Manual Professional. Replace it with the AASM guideline above; this research does not use MSD/Merck Manuals as a source.

**2. Units**
- AHI, events per hour of sleep. Home tests may report REI or RDI; the AASM guideline notes AHI depends on the hypopnea rule used [S1]. No imperial/metric issue.

**3. Bands**

| Band | Boundary | Source / status |
|---|---|---|
| Below diagnostic level | AHI < 5 | Derived from ICSD-3 cutoff [S1] |
| Mild | 5 ≤ AHI < 15 (diagnosis only with symptoms) | ≥ 5 and ≥ 15 cutoffs [S1][S5]; label "mild" for ≥ 5 [S5] |
| Moderate | 15 ≤ AHI < 30 | lower bound [S1][S5]; upper operator **unverified** |
| Severe | AHI ≥ 30 | **unverified** operator (≥ 30 vs > 30) |

- Diagnosis rule (keep the current note, re-source it): symptoms + AHI ≥ 5, or AHI ≥ 15 without symptoms [S1].
- What to do: questionnaires and prediction tools must not be used to diagnose OSA (AASM Rec. 1, strong) [S1]. Uncomplicated adults with daytime sleepiness plus two of loud snoring, witnessed apnea or gasping/choking, or diagnosed hypertension: in-lab polysomnography (PSG) or a technically adequate home sleep apnea test (HSAT) (Rec. 2) [S1]. If one HSAT is negative, inconclusive or technically inadequate, do PSG, not a repeat HSAT (Rec. 3) [S1]. NHLBI: a provider will refer you to a sleep specialist or a center for a sleep study [S3].
- Symptoms (MedlinePlus): loud snoring soon after falling asleep; silent pauses ended by a snort or gasp, usually noticed by a bed partner; waking unrefreshed, daytime sleepiness, irritability, forgetfulness, headaches especially in the morning [S4]. Contact a provider for daytime sleepiness, symptoms noticed by family, or symptoms not improving with treatment [S4].

**4. Technique notes that differ from the current English text**
- Current: "overnight study in hospital (polysomnography) is best". US: "This testing can be done in your home or in a sleep lab" [S4]; AASM accepts PSG or an adequate HSAT for uncomplicated adults [S1]. Medicare accepts attended in-lab PSG or unattended home tests with Type II, III or IV monitors (Type IV with at least 3 channels) [S2].
- "Sleep center" / "sleep lab" is the US term rather than "hospital" [S3][S4].

**5. Devices**

| Row | US status | Source |
|---|---|---|
| Overnight sleep study (PSG) | Standard US test; attended PSG in a sleep laboratory [S1][S2]. Keep, change "hospital" to "sleep lab or sleep center". | [S1][S2][S4] |
| Home sleep apnea test | Used in the US (HSAT, Types II–IV) [S1][S2]. Keep. | [S1][S2] |
| Apple Watch, Sleep apnea notifications (measuresDirectly false) | FDA 510(k) **K240929**, "Sleep Apnea Notification Feature (SANF)", Apple Inc., decision 2024-09-13, product code QZW (OTC device to assess risk of sleep apnea), substantially equivalent [S6]. Available in the United States [S8]. Uses the accelerometer to look for breathing disturbances, nightly "Elevated"/"Not Elevated"; analyzed every 30 days; needs at least 10 nights of sleep with the watch in 30 days; for people 18+ not diagnosed with sleep apnea; Series 9 or later, Ultra 2 or later, or SE 3; "not intended to diagnose, treat, or aid in managing sleep apnea"; not everyone with sleep apnea gets a notification; a PDF report can be exported for a clinician; Health path: Browse › Respiratory › Breathing Disturbances; alcohol, upper respiratory illness and some medicines can raise disturbances [S7]. Delete the mainland-China sentence and the en-gb link; use the en-us page. | [S6][S7][S8] |
| *(missing)* Samsung Galaxy Watch, Sleep apnea feature | FDA De Novo **DEN230041**, decision 2024-02-06, Samsung Electronics, 21 CFR 868.2378, product code QZW, Class II [S5]. OTC software on a compatible Samsung Galaxy Watch **and** Samsung Galaxy phone; detects signs of moderate to severe OSA in adults **22 and older** over a two-night period within 10 days; uses PPG-derived SpO₂ dips and an estimated AHI threshold of 15 events/h; not for people already diagnosed, pregnant people, or people with Parkinson's, tremor, PLMS, heart failure, AFib, COPD, chronic bronchitis, emphysema or pulmonary fibrosis; cannot detect central sleep apnea [S5]. Samsung US page lists the feature, two nights within 10 days with about 4 hours of sleep each, users must be at least 22; it is inconsistent on supported watches ("Galaxy Watch7, with support coming later for Galaxy Watch4 and later models" vs "available on Galaxy Watch4 and later models") [S9]. US availability: the feature appears on Samsung's US site [S9]; a Samsung statement with a US launch date was not opened (US newsroom timed out): partly **unverified**. | [S5][S9] |

Other US devices (e.g. Withings Sleep Analyzer, overnight recording oximeters): **unverified**, no pages opened.

---

#### body-weight

**Sources**
- [W1] [CDC — "Adult BMI Categories"](https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html), page dated 2024-03-19, checked 2026-12-02
- [W2] [CDC — "Calculating BMI" (Growth Chart Training)](https://www.cdc.gov/growth-chart-training/hcp/using-bmi/calculating-bmi.html), page dated 2024-06-18, checked 2026-12-02
- [W3] [CDC — "BMI Frequently Asked Questions"](https://www.cdc.gov/bmi/faq/index.html), page dated 2024-06-28, checked 2026-12-02
- [W4] [NHLBI — "Overweight and Obesity - Symptoms and Diagnosis"](https://www.nhlbi.nih.gov/health/overweight-and-obesity/symptoms), last updated 2022-03-24, checked 2026-12-02
- [W5] [NHLBI — "Assessing Your Weight and Health Risk" (Aim for a Healthy Weight)](https://www.nhlbi.nih.gov/health/educational/lose_wt/risk), checked 2026-12-02
- [W6] [USPSTF — "Weight Loss to Prevent Obesity-Related Morbidity and Mortality in Adults: Behavioral Interventions"](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/obesity-in-adults-interventions), released 2018-09-18, checked 2026-12-02
- [W7] [USPSTF — "Prediabetes and Type 2 Diabetes: Screening"](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/screening-for-prediabetes-and-type-2-diabetes), released 2021-08-24, checked 2026-12-02
- [W8] [ADA, Diabetes Care — "2. Diagnosis and Classification of Diabetes: Standards of Care in Diabetes—2026"](https://pmc.ncbi.nlm.nih.gov/articles/PMC12690183/), Table 2.5, checked 2026-12-02
- [W9] [Rubino F et al., Lancet Diabetes Endocrinol — "Definition and diagnostic criteria of clinical obesity"](https://pmc.ncbi.nlm.nih.gov/articles/PMC11870235/), 2025;13(3):221–262, published online 2025-01-14, checked 2026-12-02
- [W10] [CDC — "Weight Gain During Pregnancy"](https://www.cdc.gov/maternal-infant-health/pregnancy-weight/index.html), page dated 2024-05-15, checked 2026-12-02

**1. Guideline that applies in the US**
- Adult BMI categories: CDC "Adult BMI Categories", for adults 20 and older, "based on a person's BMI regardless of age, sex, or race" [W1]. NHLBI gives the same categories [W4].
- Waist: NHLBI, unhealthy waist "greater than 40 inches" for men and "greater than 35 inches" for women [W4][W5].
- Treatment trigger: USPSTF (grade B, 2018): offer or refer adults with BMI ≥ 30 to intensive, multicomponent behavioral interventions; an update is listed as in progress [W6].
- Asian Americans: there is no separate CDC BMI scale [W1][W3]. Two US bodies use BMI ≥ 23 for diabetes screening only: USPSTF ("a BMI of 23 or greater may be an appropriate cut point in Asian American persons") [W7] and ADA 2026 Table 2.5 (≥ 23 kg/m² in people "of Asian ancestry" with a risk factor) [W8].
- 2025 changes: the Lancet Diabetes & Endocrinology Commission (2025) defines "clinical obesity" and "preclinical obesity", says BMI should be used "only as a surrogate measure of health risk at a population level", and asks that excess fat be confirmed by direct measurement or at least one other body measure (waist circumference, waist-to-hip or waist-to-height ratio), except BMI > 40 kg/m²; endorsed by 76 organizations [W9]. It is not a US government guideline, and CDC's adult categories page still uses BMI alone [W1]. Whether CDC, NHLBI or USPSTF has adopted it: none of their pages opened mentions it.

**2. Units**
- Weight: pounds (lb) primary, kilograms secondary. Height: feet and inches. CDC's worked example: an adult 5 ft 8 in and 200 lb has BMI 30.4 [W3].
- BMI formula, US customary: "BMI = weight (lb) / [height (in)]² x 703"; metric: weight (kg) / [height (m)]² [W2]. Convert ounces to pounds first (16 oz = 1 lb), per the search summary of [W2]; not on the text returned: **unverified**.
- BMI itself is reported in kg/m² in both systems [W1].
- Waist: inches [W4][W5]. Centimeter equivalents (40 in = 101.6 cm; 35 in = 88.9 cm) are arithmetic, not on the NHLBI page [W5].

**3. Bands (adults 20+) [W1]; NHLBI equivalents [W4]**

| Band (CDC label) | BMI | NHLBI wording |
|---|---|---|
| Underweight | < 18.5 | "less than 18.5" |
| Healthy Weight | 18.5 to < 25 | "18.5 to 24.9" |
| Overweight | 25 to < 30 | "25 to 29.9" |
| Obesity | ≥ 30 | "30 or above" |
| Class 1 Obesity | 30 to < 35 | — |
| Class 2 Obesity | 35 to < 40 | — |
| Class 3 Obesity (Severe Obesity) | ≥ 40 | — |

- CDC calls BMI "one potential health indicator", not a substitute for medical advice [W1]; BMI "cannot distinguish between fat, muscle, and bone mass" and "is not a direct measure of body fat" [W3].
- Waist (adults): men > 40 in, women > 35 in = unhealthy waist, higher risk [W4][W5].
- What to do: BMI ≥ 30 → clinician should offer or refer to intensive behavioral programs [W6]. BMI ≥ 25 (≥ 23 for Asian Americans) aged 35–70 → screen for prediabetes and type 2 diabetes [W7].
- Children and teens 2–19: use BMI-for-age percentiles, not adult categories [W1]. Underweight < 5th percentile; healthy 5th to < 85th; overweight 85th to < 95th; obesity ≥ 95th [W3][W4]. USPSTF recommends screening children for obesity from age 6 (as reported by [W4]).
- Pregnancy: adult categories describe pre-pregnancy BMI; CDC recommended total gain (one baby): underweight (< 18.5) 28–40 lb; normal (18.5–24.9) 25–35 lb; overweight (25.0–29.9) 15–25 lb; obese (30.0–39.9) 11–20 lb [W10]. Twins and triplets differ [W10].
- Older adults: no US standard equivalent to China's WS/T 868-2025 range for age 80+ was found; CDC applies the same categories "regardless of age" for adults [W1].

**4. Technique notes that differ from the current English text**
- Waist position. Current text: midpoint between the lowest rib and the top of the hip bone, on the mid-axillary line (Chinese/WHO method). NHLBI: "stand and place a tape measure around your middle, just above your hipbones. Measure your waist just after you breathe out." [W5]
- Waist cutoffs. Current: ≥ 90 cm men / ≥ 85 cm women, with a "pre-central obesity" band. US: > 40 in men / > 35 in women, no intermediate band [W4][W5]. Note the operator: US uses "greater than", China uses "≥".
- Current BMI bands (China: overweight 24.0 to < 28.0, obesity ≥ 28.0) must be replaced by CDC's (overweight 25 to < 30, obesity ≥ 30) [W1].
- Current note cites UK NHS cutoffs for Asian people (23–27.4 / ≥ 27.5). US has no general Asian BMI scale; use the USPSTF/ADA ≥ 23 diabetes-screening threshold instead [W7][W8].
- Feelings for obesity currently come from NHS. A US patient page listing these was not opened: **unverified**.

**5. Devices**

| Row | US status | Source |
|---|---|---|
| Scale (measuresDirectly true) | Generic; US scales display lb (with kg option). Change note to the lb/in formula: weight (lb) ÷ height (in)² × 703 [W2]. | [W2] |
| Tape measure (measuresDirectly true) | Generic; measure in inches, just above the hipbones after breathing out [W5]. | [W5] |

Missing common US device type: smart scales that estimate body fat by bioelectrical impedance are widely sold; no FDA or manufacturer page was opened: **unverified**. CDC's own adult BMI calculator (online, lb/in) could be linked as a tool [W1].

---

## 3. Care route per disease

Source of current data: `src/content/diseases.json` (urgency, departments) and `src/content/i18n/en/diseases.json` (redFlags, seeDoctorSoon), read 2026-12-02. The site's urgency is kept unchanged in every group.

US route vocabulary used below:
- **911**: call 911 for an ambulance. Do not drive yourself.
- **ED**: go to a hospital emergency department.
- **Same-day**: the PCP's same-day slot or after-hours line, urgent care, or telehealth if no exam is needed.
- **Within days**: a PCP appointment within a few days.
- **Routine**: a normal PCP appointment.
- **Referral or direct**: as defined in §1.2.

### 3.1 Emergency: call 911 (do not drive yourself)

**Ids:** `myocardial-infarction`, `stroke`, `aortic-dissection`, `pulmonary-embolism`, `subarachnoid-haemorrhage`

- **First contact:** 911 now. Hospital follow-up comes later: cardiology for heart attack; neurology or stroke team for stroke; vascular or cardiothoracic surgery for aortic dissection; pulmonology, hematology or the PCP for anticoagulation after PE; neurosurgery or neurointerventional teams for subarachnoid hemorrhage. All follow-up is arranged by the hospital.
- **Heart attack:** NHLBI says to call 9-1-1 even if unsure, and "Do not drive to the hospital or let someone else drive you." [NHLBI — "Heart Attack - Symptoms | NHLBI, NIH"](https://www.nhlbi.nih.gov/health/heart-attack/symptoms), checked 2026-12-02. AHA says to call 911 for any heart attack symptoms because EMS can begin treatment on arrival. [AHA — "Warning Signs of a Heart Attack | American Heart Association"](https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack), checked 2026-12-02
- **Stroke:** CDC says to call 9-1-1 right away and not to drive to the hospital, because ambulance staff can start treatment on the way. Note the time symptoms started. CDC uses **B.E. F.A.S.T.** (Balance, Eyes, Face, Arms, Speech, Time). The site's English text uses the face/arms/speech checks without the B.E. prefix. [CDC — "Signs and Symptoms of Stroke | Stroke | CDC"](https://www.cdc.gov/stroke/signs-symptoms/index.html), checked 2026-12-02
- **Aortic dissection:** MedlinePlus says to call 911 or the local emergency number, or go to the ER as quickly as possible. [MedlinePlus (NLM) — "Aortic dissection: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/article/000181.htm), checked 2026-12-02
- **Pulmonary embolism:** The NHLBI VTE symptoms page says to call your provider right away for VTE symptoms. It gives no 911 wording. The 911 route here follows the MedlinePlus general rule (sudden trouble breathing, fainting) in §1.6. Disease-specific 911 wording from a federal source is **unverified**.
- **Current department lists:** These use `emergency` first, which is correct for the US. `vascular-surgery` (aortic dissection) and `respiratory` (PE) are hospital follow-up services, not reader choices.

### 3.2 Emergency: go to the ED now (call 911 if collapsing, confused, or unable to get there safely)

**Ids:** `appendicitis`, `gallstones-cholecystitis`, `acute-pancreatitis`, `ruptured-spleen`, `testicular-torsion`, `acute-angle-closure-glaucoma`

- **First contact:** ED. Specialists follow inside the hospital: general surgery (appendicitis, ruptured spleen, gallbladder); gastroenterology (pancreatitis, bile-duct stones); urology (testicular torsion); ophthalmology (glaucoma).
- **Appendicitis:** "Appendicitis is a medical emergency that requires immediate care". The page says to see a doctor or go to the ER right away. [NIDDK — "Symptoms & Causes of Appendicitis - NIDDK"](https://www.niddk.nih.gov/health-information/digestive-diseases/appendicitis/symptoms-causes), checked 2026-12-02
- **Testicular torsion:** MedlinePlus says to get emergency care as soon as possible. "It is better to go to an emergency room instead of an urgent care" because surgery may be needed right away. Surgery within 6 hours usually saves most of the testicle. [MedlinePlus (NLM) — "Testicular torsion: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/article/000517.htm), checked 2026-12-02
  - This should be US copy: "Go to an emergency room, not urgent care."
- **Acute angle-closure glaucoma:** "a medical emergency"; "Go to the doctor or emergency room immediately" if the symptoms come on suddenly. [NEI (NIH) — "Types of Glaucoma | National Eye Institute"](https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/glaucoma/types-glaucoma), checked 2026-12-02
  - An ophthalmologist seen the same hour is acceptable. An optometrist's office or urgent care is not the route. The latter is **unverified** as an explicit official statement.
- **Gallstones and cholecystitis:** NIDDK says to contact your doctor for a gallbladder attack. The site keeps `emergency` urgency because its red flags include severe pain, fever with chills and jaundice. Surgery is by a general surgeon (§1.9). [NIDDK — "Treatment for Gallstones"](https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones/treatment), checked 2026-12-02
- **Department flags:**
  - `gallstones-cholecystitis` and `acute-pancreatitis` list **`hepatobiliary-surgery`**, which has no US route. Replace it with general surgery.
  - `ruptured-spleen` cites "glandular fever". The US term is "mono (infectious mononucleosis)". This is a wording point that affects recognition.

### 3.3 Soon: chest symptoms, the same day (heart causes ruled out first)

**Ids:** `angina`, `atrial-fibrillation`, `costochondritis`, `intercostal-neuralgia`

- **First contact:**
  - New, unexplained chest pain: the same day with the PCP, or the ED if the pain is happening now or matches the red flags.
  - Known angina that is stable and unchanged: the PCP or cardiologist within days.
  - New palpitations or AFib: the PCP the same day or within days, then cardiology or electrophysiology by referral.
  - Costochondritis and intercostal neuralgia: the PCP or urgent care the same day for a first episode, so that heart and lung causes can be excluded. No specialist usually follows.
- **Angina:** NHLBI says that for chest pain that does not go away, "call 9-1-1 immediately". It also says unstable angina needs immediate hospital treatment. [NHLBI — "Angina (Chest Pain) - What Is Angina? | NHLBI, NIH"](https://www.nhlbi.nih.gov/health/angina), checked 2026-12-02 · [NHLBI — "Angina (Chest Pain) - Treatment | NHLBI, NIH"](https://www.nhlbi.nih.gov/health/angina/treatment), checked 2026-12-02
- **Nitroglycerin timing differs from the site.** The site's red flag uses the NHS rule: a second dose after 5 minutes, then emergency if symptoms persist 5 minutes after the second dose. The US label works differently. Nitrostat allows one tablet every 5 minutes, "No more than three tablets are recommended within a 15-minute period", and prompt medical attention "if the pain persists after a total of 3 tablets in a 15-minute period". [DailyMed (NLM) — NITROSTAT (nitroglycerin sublingual tablets, USP), Viatris Specialty LLC](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9a52da75-d0af-4237-96c0-0b12adfa8636), checked 2026-12-02
  - MedlinePlus says to call for emergency help if pain has not gone 5 minutes after the third dose. It adds that the doctor may tell you to call right away if the first dose does not help much. [MedlinePlus (NLM) — "Nitroglycerin Sublingual: MedlinePlus Drug Information"](https://medlineplus.gov/druginfo/meds/a601086.html), checked 2026-12-02
  - MedlinePlus patient instructions: "Wait for 5 minutes after the first dose of nitroglycerin. If your symptoms are not better, are worse, or return after going away, call 911 or the local emergency number right away." It adds: "Some people will be told to try 3 nitroglycerin doses 5 minutes apart before calling 911 or the local emergency number." [MedlinePlus (NLM) — "Angina - when you have chest pain"](https://medlineplus.gov/ency/patientinstructions/000088.htm), checked 2026-12-02 (the editor re-read this page and the drug page above). No 5-minute rule appears on the AHA page "Angina (Chest Pain) | American Heart Association" (https://www.heart.org/en/health-topics/heart-attack/angina-chest-pain, checked 2026-12-02), so MedlinePlus is the US source for this rule.
  - Recommended US copy: "If you use nitroglycerin, take 1 dose. If your chest pain is not better, is worse, or comes back 5 minutes later, call 911. Follow different instructions only if your doctor gave them to you." (Same wording as §4.1.)
- **Department flags:** `costochondritis` lists `general-practice, cardiology, orthopedics`. In the US, orthopedics is not a route for costochondritis; the PCP is. `intercostal-neuralgia` lists `neurology, pain-management`. In the US, the PCP comes first, and pain medicine only for persistent pain.

### 3.4 Soon: same day, in person, because a scan or blood test is likely

**Ids:** `deep-vein-thrombosis`, `kidney-stone`, `diverticulitis`, `osteoporotic-vertebral-fracture`

- **First contact:** The PCP the same day if a slot exists. Otherwise urgent care that has imaging, or the ED. The ED is right for severe pain, fever with a kidney stone, or any red flag.
- **DVT:** "Call your healthcare provider right away if you think you may have symptoms of VTE." [NHLBI — "Venous Thromboembolism - Symptoms | NHLBI, NIH"](https://www.nhlbi.nih.gov/health/venous-thromboembolism/symptoms), checked 2026-12-02
  - In the US, an ultrasound is arranged the same day and treatment is started by the PCP, urgent care or ED. Hematology may follow by referral.
  - **Flag:** the current list is `vascular-surgery` only. That is not a US first contact for suspected DVT.
- **Kidney stones:** "See a health care professional right away" for sharp pain in the back, side, lower abdomen or groin. [NIDDK — "Symptoms & Causes of Kidney Stones - NIDDK"](https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/symptoms-causes), checked 2026-12-02
  - Urology follows by referral or ED arrangement.
  - **Flag:** `nephrology` is listed. In the US it is a later route for repeated stones with a metabolic cause, not first contact.
- **Diverticulitis:** The PCP the same day, or urgent care. The ED for the red flags. GI or general surgery follow by referral (colon and rectal surgery for recurrent disease). No disease-specific federal source was fetched; route based on §1.4 general rules.
- **Osteoporotic vertebral fracture:** The PCP or urgent care with X-ray; the ED after a fall with severe pain or leg symptoms. Follow-up: orthopaedics (orthopaedic spine) or neurosurgery by referral; endocrinology or the PCP for osteoporosis.
  - **Flag:** `spine-surgery` should read "orthopaedic spine surgeon or neurosurgeon" (NIAMS, §1.9).

### 3.5 Soon: a treatment window, so be seen within about 1–3 days or sooner

**Ids:** `herpes-zoster`, `bells-palsy`, `giant-cell-arteritis`

- **Shingles:** The PCP, urgent care or telehealth the same day or next day. CDC says antivirals "work best when you take them as soon as the rash appears" and to contact a doctor as soon as possible. [CDC — "About Shingles (Herpes Zoster) | Shingles (Herpes Zoster) | CDC"](https://www.cdc.gov/shingles/about/index.html), checked 2026-12-02
  - CDC's clinician page says "Treatment is most effective within 72 hours of symptom onset." [CDC — "Clinical Overview of Shingles (Herpes Zoster) | Shingles (Herpes Zoster) | CDC"](https://www.cdc.gov/shingles/hcp/clinical-overview/index.html), checked 2026-12-02
  - CDC counts from symptom onset. The site's text says "within 3 days of the rash appearing".
  - A rash on the eye or nose, or vision change, needs an eye doctor the same day. That is **unverified** from a federal page; the CDC page lists vision loss as a complication only.
  - **Flag:** the current list is `dermatology, pain-management`. In the US neither is first contact; the PCP, urgent care or telehealth is. Pain medicine applies only to the later `postherpetic-neuralgia`.
- **Bell's palsy:** "Contact your provider right away if your face droops." The provider can check for more serious conditions such as stroke. [MedlinePlus (NLM) — "Bell palsy: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/article/000773.htm), checked 2026-12-02
  - The PCP or urgent care the same day. If arm weakness or speech trouble is present, call 911 (stroke, §3.1).
  - Neurology or ENT follow only if recovery stalls, as the site already says at 3 weeks.
- **Giant cell arteritis:** "Contact your provider" for a persistent throbbing headache or loss of vision. Steroids "are often started even before a biopsy is done", and prompt treatment helps prevent blindness or stroke. [MedlinePlus (NLM) — "Giant cell arteritis: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/article/000448.htm), checked 2026-12-02
  - Suspected GCA without vision symptoms: the PCP the same day.
  - Sudden vision loss or double vision: the ED now (site red flag).
  - Rheumatology follows by referral; ophthalmology for eye involvement.

### 3.6 Soon: infections and acute flares, same day to within 1–2 days (PCP, urgent care or telehealth)

**Ids:** `pneumonia`, `uti`, `acute-otitis-media`, `cellulitis`, `mastitis`, `acute-hepatitis`, `gout`

- **Pneumonia:** The PCP or urgent care, which can do a chest X-ray. Not telehealth alone if short of breath. The ED or 911 for the red flags. Pulmonology only for complicated or recurring cases.
  - **Flag:** the current list includes **`fever-clinic`** and puts `respiratory` first. The US route is PCP or urgent care first.
- **UTI:** "See a healthcare professional if you or your child has one or more symptoms of a UTI." Kidney infection signs are fever, chills, back or side pain and nausea. A child under 3 months with a fever of 100.4°F (38°C) or higher needs a professional right away. [CDC — "Urinary Tract Infection Basics | UTI | CDC"](https://www.cdc.gov/uti/about/index.html), checked 2026-12-02
  - The PCP, urgent care or telehealth. Urology by referral for repeated infections.
  - **Flag:** `urology, nephrology` are the current first two. Neither is a US first contact.
- **Middle ear infection:** CDC says to seek care for:
  - a fever of 102.2°F (39°C) or higher
  - discharge from the ear
  - worsening symptoms
  - symptoms lasting more than 2–3 days
  - hearing loss
  - a fever of 100.4°F or higher in a child under 3 months, which needs care right away.
  [CDC — "Ear Infection Basics | Ear Infection | CDC"](https://www.cdc.gov/ear-infection/about/index.html), checked 2026-12-02
  - First contact: the pediatrician or PCP, or urgent care. ENT only by referral for recurrent infections or ear tubes.
  - **Flag:** `ent` is the only department listed.
- **Cellulitis:** The PCP or urgent care the same day. The ED for the sepsis red flags. No federal patient page was fetched; route from §1.4 rules.
  - **Flag:** `dermatology, general-surgery` are listed. Neither is first contact in the US; general surgery only for an abscess needing drainage.
- **Mastitis:** The OB-GYN, PCP or the provider who delivered the baby, the same day or next day. A lactation consultant can help with feeding. A breast surgeon only for an abscess that is not settling. Route **unverified** against an official US page (no ACOG or CDC page was fetched).
  - **Flag:** `general-surgery` is the only department listed. In the US, the OB-GYN is the direct-access route (ACA, §1.2).
- **Acute hepatitis:** The PCP within days, or the same day if jaundiced and unwell. GI or hepatology by referral. Hepatitis A and B exposure questions can also go to the local health department. That is **unverified**.
- **Gout:** The PCP or urgent care within a day or two for a first attack. The ED for fever with a hot joint (possible septic arthritis). Rheumatology by referral for recurrent gout.
  - **Flag:** `endocrinology` is listed. It is not a US route for gout.
  - Number to convert for the US edition: the red flag "above 38.3°C" equals 101°F.

### 3.7 Routine: long-term conditions managed by the PCP

**Ids:** `hypertension`, `type-2-diabetes`, `hyperthyroidism`, `iron-deficiency-anaemia`

- **Hypertension:** A PCP appointment. Cardiology by referral only for resistant or complicated cases.
  - **Flag:** `cardiology` is the only department listed. In the US the PCP manages most high blood pressure.
  - Red-flag route: AHA says that for a reading higher than 180/120 mm Hg with symptoms (chest pain, shortness of breath, back pain, numbness, weakness, vision change or difficulty speaking), call 911 and "Do not wait to see whether your blood pressure comes down on its own." Without symptoms, wait a minute and retest, then contact your health care professional as soon as possible. [AHA — "When To Call 911 About High Blood Pressure"](https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/hypertensive-crisis-when-you-should-call-911-for-high-blood-pressure), checked 2026-12-02
  - The site's current red flags match this AHA wording.
- **Type 2 diabetes:** The PCP. Endocrinology by referral. A diabetes care and education specialist may be involved.
  - CDC says high ketones can be an early sign of DKA: "Call 911 or go to the emergency room right away". It also says to go if blood sugar stays at 300 mg/dL or above, breath smells fruity, or there is vomiting that stops you keeping fluids down. [CDC — "Diabetic Ketoacidosis | Diabetes | CDC"](https://www.cdc.gov/diabetes/about/diabetic-ketoacidosis.html), checked 2026-12-02
  - The site's ketone thresholds are in mmol/L from NHS material. CDC uses mg/dL for glucose and gives no ketone number on that page.
  - **Flag:** `endocrinology` is the only department listed.
- **Overactive thyroid:** The PCP, which orders blood tests, then endocrinology by referral. The ED for the thyroid-storm red flags.
- **Iron deficiency anemia:** The PCP. GI by referral to find a bleeding source when indicated; hematology by referral only if unexplained or not responding.
  - **Flag:** `hematology` is first in the list.

### 3.8 Routine: breathing and sleep

**Ids:** `asthma`, `copd`, `obstructive-sleep-apnoea`

- **Asthma:** The PCP or pediatrician manages it. A pulmonologist or allergist by referral.
  - NHLBI: call 9-1-1 if medicines are not relieving symptoms during an attack, or breathing is still very hard. Go to the ER if symptoms do not go away soon after at-home medicines. Call the provider if medicines do not relieve an attack. [NHLBI — "Asthma - Asthma Attack | NHLBI, NIH"](https://www.nhlbi.nih.gov/health/asthma/attacks), checked 2026-12-02
  - The site's red flag uses the UK reliever regimen ("1 puff every 30 to 60 seconds, up to 10 puffs"). NHLBI gives no puff count. US copy should say "use your rescue inhaler as your asthma action plan says". US readers say "rescue inhaler", and inhaler colors vary.
  - The site's "see a doctor within 2 days after an attack" is NHS-derived. A US federal equivalent is **unverified**.
- **COPD:** The PCP manages it. Pulmonology by referral. The ED or 911 for the red flags.
- **Obstructive sleep apnea:** The PCP first. The provider will ask you "to see a sleep specialist or go to a center for a sleep study". [NHLBI — "Sleep Apnea - Diagnosis | NHLBI, NIH"](https://www.nhlbi.nih.gov/health/sleep-apnea/diagnosis), checked 2026-12-02
  - In the US, sleep medicine is the specialty, and it is an ABMS certificate from several boards including otolaryngology and family medicine (§1.9 ABMS source).
  - **Flag:** `respiratory, ent` are listed. Add or prefer "sleep medicine specialist" for US copy.

### 3.9 Routine: nose, throat and colds

**Ids:** `common-cold`, `tonsillitis`, `sinusitis`

- **First contact:** Self-care. Then the PCP, urgent care, retail clinic or telehealth if the site's seeDoctorSoon signs appear. The ED for the red flags (difficulty breathing or swallowing, or for sinusitis, swelling around the eye or confusion).
- **Sore throat:** CDC says to see a provider for difficulty breathing or swallowing, blood in saliva or phlegm, excessive drooling in young children, dehydration, joint swelling, rash, or symptoms that do not improve within a few days. [CDC — "Sore Throat Basics | Sore Throat | CDC"](https://www.cdc.gov/sore-throat/about/index.html), checked 2026-12-02
- **Specialist:** ENT by referral only for recurrent tonsillitis or chronic sinusitis.
- **Flags:**
  - `common-cold` lists `general-practice, respiratory, fever-clinic`. Drop `fever-clinic` and `respiratory` for the US.
  - `tonsillitis` lists `ent, general-practice, fever-clinic`. Put the PCP first and drop `fever-clinic`.
  - `sinusitis` lists `ent` only. Put the PCP first.

### 3.10 Routine: digestive

**Ids:** `gastritis`, `peptic-ulcer`, `gerd`, `ibs`, `functional-dyspepsia`, `gastroenteritis`, `constipation`, `inguinal-hernia`

- **First contact:** A PCP appointment. Gastroenteritis is usually self-care with a call to the PCP or telehealth if seeDoctorSoon signs appear.
- **Specialists:** GI by referral for endoscopy or colonoscopy; these often need prior authorization (§1.3). Inguinal hernia: general surgery by referral.
- **Emergency routes:** The ED for the red flags:
  - vomiting blood or coffee-ground vomit, or black stools
  - sudden severe pain
  - a hernia that is stuck, tender or no longer goes back in
  - for gastroenteritis: green vomit, stiff neck, or signs of shock.
- **Gastroenteritis "may have swallowed something poisonous":** the US route is Poison Help 1-800-222-1222, or 911 if the person is collapsed or not breathing (§1.6).
- **Flags:**
  - `gastritis`, `peptic-ulcer`, `gerd`, `ibs` and `functional-dyspepsia` list only `gastroenterology`. In the US the PCP is first contact.
  - `gastroenteritis` and `constipation` list `gastroenterology` before `general-practice`. Reverse the order.
  - UK terms to adapt: "oral rehydration sachets" (US: oral rehydration solution), "nappies" (diapers), "poo" and "tummy".
  - The site's two-day school or work exclusion matches CDC's norovirus advice (wait at least 48 hours after symptoms stop); see §5.4 for the CDC source and the FDA Food Code rule for food workers.

### 3.11 Routine: headache, nerve and dizziness

**Ids:** `migraine`, `tension-headache`, `cluster-headache`, `trigeminal-neuralgia`, `postherpetic-neuralgia`, `bppv`, `carpal-tunnel-syndrome`, `meralgia-paraesthetica`

- **First contact:** A PCP appointment for all eight. The ED or 911 for the headache red flags, which are stroke or subarachnoid hemorrhage signs (§3.1).
- **Specialists by referral:**
  - neurology for migraine, cluster headache and trigeminal neuralgia when treatment fails
  - neurosurgery for trigeminal neuralgia procedures
  - ENT or vestibular physical therapy for BPPV; repositioning maneuvers are often done by the PCP or a PT
  - orthopaedic or hand surgery for carpal tunnel release
  - pain medicine for postherpetic neuralgia not controlled by the PCP
- **Trigeminal neuralgia:** "Your health care provider, a neurologist, or a pain specialist may be involved in your care." [MedlinePlus (NLM) — "Trigeminal neuralgia: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/article/000742.htm), checked 2026-12-02
  - NINDS describes diagnosis by neurological exam and MRI. [NINDS — "Trigeminal Neuralgia | National Institute of Neurological Disorders and Stroke"](https://www.ninds.nih.gov/health-information/disorders/trigeminal-neuralgia), checked 2026-12-02
  - The site's advice to see a dentist first to rule out a tooth problem was **not found** in the MedlinePlus or NINDS pages checked. It remains reasonable for a US reader: a dentist is booked directly, with separate dental insurance. A US source is **unverified**.
- **Flags:**
  - `trigeminal-neuralgia`, `meralgia-paraesthetica` and `postherpetic-neuralgia` list `pain-management`. For postherpetic neuralgia it is listed first. In the US the PCP comes first and pain medicine follows by referral.
  - `bppv` lists `ent, neurology`. The PCP is first.
  - `carpal-tunnel-syndrome` lists `orthopedics, neurology`. The PCP is first; hand surgery is by orthopaedic or plastic surgeons (ABMS "Surgery of the Hand").

### 3.12 Routine: back and neck

**Ids:** `lumbar-disc-herniation`, `low-back-strain`, `back-muscle-strain`, `cervical-spondylosis`, `torticollis`, `coccydynia`, `ankylosing-spondylitis`

- **First contact:** Self-care. Then a PCP appointment, or a physical therapist directly (APTA direct access, §1.8; payment depends on the plan).
- **When to see a doctor:** NIAMS says to see a doctor if back pain does not improve after a few weeks, or comes with:
  - numbness or tingling
  - severe pain not helped by medicine
  - pain after a fall or injury
  - trouble urinating
  - leg weakness
  - fever
  - unintended weight loss.
  [NIAMS — "Back Pain Symptoms, Types, & Causes | NIAMS"](https://www.niams.nih.gov/health-topics/back-pain), checked 2026-12-02
- **Specialists:** PM&R (physiatry) or primary-care sports medicine for persistent pain. Orthopaedic spine surgeon or neurosurgeon only if conservative care fails (NIAMS, §1.9). Pain medicine for persistent radicular pain (injections). Rheumatology by referral for ankylosing spondylitis.
- **Emergency route:** The ED for the cauda equina red flags already on the site (both legs affected, numbness around the genitals or anus, bladder or bowel changes) and for back pain after a serious accident.
- **Flags:**
  - `lumbar-disc-herniation` and `cervical-spondylosis` list `spine-surgery` second. Replace with "orthopaedic spine surgeon or neurosurgeon, by referral".
  - Several entries list `pain-management` third. Acceptable as a later step only.
  - `ankylosing-spondylitis` lists `rheumatology` first. In the US a PCP visit usually comes first to order tests and refer.

### 3.13 Routine: joints, tendons and muscles

**Ids:** `frozen-shoulder`, `knee-osteoarthritis`, `hip-osteoarthritis`, `greater-trochanteric-pain`, `plantar-fasciitis`, `tennis-elbow`, `achilles-tendinopathy`, `bakers-cyst`, `hamstring-injury`, `shin-splints`, `repetitive-strain-injury`

- **First contact:** Self-care, then the PCP, or a physical therapist directly (§1.8). Urgent care for an acute injury where an X-ray may be needed.
- **Specialists:** Orthopaedics or orthopaedic sports medicine, primary-care sports medicine, or PM&R, by referral or directly under PPO-type plans. Podiatry is commonly booked directly for plantar fasciitis. That is **unverified** as a sourced statement; podiatrists are not ABMS physicians. Rheumatology for inflammatory arthritis.
- **Emergency or same-day routes:**
  - The ED for a hot swollen joint with fever (septic arthritis), being unable to bear weight after injury, or a snap with sudden pain at the heel (Achilles rupture).
  - `bakers-cyst`: if calf swelling raises the possibility of DVT, a same-day assessment (§3.4). Chest pain or shortness of breath: 911 (PE, §3.1).
- **Flags:**
  - `rehabilitation` should be presented as "physical therapy" in US copy.
  - `pain-management` (frozen shoulder, tennis elbow, greater trochanteric pain, repetitive strain injury) is a later, referral-only step.
  - Repetitive strain injury: US work-related injuries may fall under workers' compensation, which has its own provider rules. **Unverified**; not researched here.

### 3.14 Routine: eye

**Ids:** `conjunctivitis`

- **First contact:** The PCP, urgent care, retail clinic, telehealth or an optometrist. An eye doctor the same day for eye pain, light sensitivity, vision change or very red eyes (the site's seeDoctorSoon list).
- **Newborns:** CDC says "newborns with symptoms of pink eye should be seen by a doctor right away." [CDC — "About Pink Eye | Conjunctivitis (Pink Eye) | CDC"](https://www.cdc.gov/conjunctivitis/about/index.html), checked 2026-12-02
  - The site's "baby less than 30 days old" item should route to the pediatrician the same day, or the ED after hours.
- **Flag:** `ophthalmology` is the only department listed. In the US, most pink eye is seen in primary or urgent care.

### 3.15 Routine: women's health and breast

**Ids:** `dysmenorrhea`, `breast-pain`

- **First contact:**
  - Period pain: the OB-GYN directly (no referral, ACA §1.2) or the PCP.
  - Breast pain: the PCP or OB-GYN. They order a mammogram or ultrasound if needed. A breast surgeon by referral for a lump needing biopsy.
- **Flag:** `breast-pain` lists `general-surgery` only. In the US the PCP or OB-GYN is first contact. The site's "family history of breast cancer" item can point to the PCP for risk assessment.

### 3.16 Check that every id appears once

Counted from the groups above: §3.1 has 5, §3.2 has 6, §3.3 has 4, §3.4 has 4, §3.5 has 3, §3.6 has 7, §3.7 has 4, §3.8 has 3, §3.9 has 3, §3.10 has 8, §3.11 has 8, §3.12 has 7, §3.13 has 11, §3.14 has 1 and §3.15 has 2, for a total of 76. By urgency: emergency 11 (§3.1–3.2), soon 18 (§3.3–3.6), routine 47 (§3.7–3.15). These match `diseases.json`.

**Records whose current department list contains `fever-clinic`:** `common-cold`, `pneumonia`, `tonsillitis`.

**Records whose list contains a department with no US route:**
- `hepatobiliary-surgery`: `gallstones-cholecystitis`, `acute-pancreatitis`
- `spine-surgery`: `lumbar-disc-herniation`, `cervical-spondylosis`, `osteoporotic-vertebral-fracture`

**Records whose first-listed department is not a US first contact:** 46 of the 47 routine records (all except `common-cold`, which lists `general-practice` first), and 17 of the 18 soon records (all except `costochondritis`, which lists `general-practice` first). The specialist-first entries that most mislead a US reader are `deep-vein-thrombosis` (vascular surgery), `kidney-stone` and `uti` (urology, nephrology), `herpes-zoster` (dermatology, pain management), `mastitis` (general surgery), `cellulitis` (dermatology) and `gout` (rheumatology, endocrinology).

The US data model needs a first-contact field separate from the specialist list. This is because the PCP, urgent care, telehealth, PT and OB-GYN direct-access routes do not fit the current department-order array.

## 4. Medicines named in the content

Scope: every medicine or drug class found by searching all strings in `src/content/i18n/en/{diseases,symptoms,vitals,exams,pain-types}.json` (source titles and URLs excluded) and `src/i18n/ui/en/*.ts`. The UI files name no medicine; `ui/en/about.ts` only says "Follow your doctor's advice on medicines, tests and treatment." No Korean brand name, UK brand name, or "GTN" appears in the English text. The UK-specific wording that remains is: "paracetamol", "blue reliever inhaler" plus the 10-puff regimen, "oral rehydration sachets", and "the contraceptive pill".

Record ids are `diseases.<id>` unless another collection is named. Rx = prescription only in the US. OTC = sold over the counter in the US.

### 4.1 Nitroglycerin (angina, heart attack)

- **Where:** `angina.signs[3]` "after using your angina medicine (nitroglycerin)"; `angina.redFlags[0]` "chest pain does not stop after rest or medicine"; `angina.redFlags[1]` "the first dose does not work, you take a second dose 5 minutes later, and you still have symptoms 5 minutes after the second dose"; `myocardial-infarction.symptomNotes.chest-pain` and `.signs[2]` "not relieved by rest or nitroglycerin"; `pain-types.crushing-pain.mechanism` "does not ease with rest or with nitroglycerin under the tongue".
- **US pack name:** nitroglycerin sublingual tablets. The brand named on MedlinePlus is Nitrostat. [NLM MedlinePlus — "Nitroglycerin Sublingual: MedlinePlus Drug Information"](https://medlineplus.gov/druginfo/meds/a601086.html), checked 2026-12-02.
- **Status:** Rx. The Nitrostat label is a Human Prescription Drug Label and carries "Rx only". [NLM DailyMed — "NITROSTAT- nitroglycerin tablet"](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9a52da75-d0af-4237-96c0-0b12adfa8636), checked 2026-12-02.
- **US label dosing:** one tablet under the tongue at the first sign of an attack; one more tablet every 5 minutes until relief; "No more than three tablets are recommended within a 15-minute period"; seek prompt medical attention. Same DailyMed source, checked 2026-12-02.
- **US patient advice:** MedlinePlus tells the patient to wait 5 minutes after the first dose and, if symptoms are not better, are worse, or return, to "call 911 or the local emergency number right away". It adds: "Some people will be told to try 3 nitroglycerin doses 5 minutes apart before calling 911", and those people follow their provider's instructions. [NLM MedlinePlus — "Angina - when you have chest pain: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/patientinstructions/000088.htm), checked 2026-12-02.
- The MedlinePlus drug sheet describes the same two paths: emergency help right away if symptoms do not improve much or get worse after the first dose, or (if the doctor says so) a second and third dose at 5-minute intervals, then emergency help if the pain has not gone away 5 minutes after the third dose. [NLM MedlinePlus — "Nitroglycerin Sublingual: MedlinePlus Drug Information"](https://medlineplus.gov/druginfo/meds/a601086.html), checked 2026-12-02.
- **Conflict:** `angina.redFlags[1]` waits for a second dose plus 5 more minutes, about 10 minutes in total, before treating it as an emergency. That matches neither US default. The US default is to call 911 if pain is not better 5 minutes after the **first** dose. Suggested US wording: "If you use nitroglycerin: take 1 dose. If your chest pain is not better, or is worse, 5 minutes later, call 911. Follow different instructions only if your doctor gave them to you."

### 4.2 Aspirin

- **Where:** `gastritis.signs[4]`, `functional-dyspepsia.signs[4]`, `iron-deficiency-anaemia.signs[3]` name aspirin, with ibuprofen, as a cause of stomach irritation or bleeding. No record tells the reader to take aspirin during a heart attack.
- **Status:** OTC (aspirin is sold OTC as a pain reliever; it is in the NSAID group named on the OTC ibuprofen label: "NSAIDs [aspirin, ibuprofen, naproxen, or others]"). [FDA — Advil (ibuprofen 200 mg) OTC labeling, NDA 018989, supplement 104 (2025), label PDF](https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/018989Orig1s104lbl.pdf), checked 2026-12-02.
- **US heart-attack advice (for an author who wants to add it):** the AHA says to "call 911 right away. Don't do anything before calling 911", that "the operator may recommend taking an aspirin" after checking for allergy or risk, and that "You should not start aspirin therapy on your own." [American Heart Association — "Aspirin and Dual Antiplatelet Therapy"](https://www.heart.org/en/health-topics/heart-attack/treatment-of-a-heart-attack/aspirin-and-heart-disease), checked 2026-12-02. The AHA warning-signs page says "Call 911 if you have any symptoms of heart attack" and does not mention aspirin. [American Heart Association — "Warning Signs of a Heart Attack"](https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack), checked 2026-12-02.
- **Conflict:** none. If aspirin advice is added, it must follow the 911-first order above.

### 4.3 Ibuprofen and other NSAIDs; "painkillers" in general

- **Where:** `gastritis.signs[4]`, `peptic-ulcer.signs[3]`, `iron-deficiency-anaemia.signs[3]`, `functional-dyspepsia.signs[3]` and `[4]` (ibuprofen as a cause of stomach damage or bleeding); `cluster-headache.signs[6]` "Paracetamol and ibuprofen do not help". Generic "painkillers": `tension-headache.signs[4]` (overuse causes headaches), `tension-headache.seeDoctorSoon[1]`, `trigeminal-neuralgia.seeDoctorSoon[0]`, `sinusitis.seeDoctorSoon[1]`, `dysmenorrhea.seeDoctorSoon[0]`, `torticollis.seeDoctorSoon[3]`, `breast-pain.seeDoctorSoon[3]`, `cluster-headache.seeDoctorSoon[3]`, `acute-hepatitis.signs[6]`.
- **US pack name:** ibuprofen (Advil is a US brand); 200 mg OTC tablets. Status OTC. Drug Facts: "Stomach bleeding warning: This product contains an NSAID, which may cause severe stomach bleeding." Risk is higher at "age 60 or older", with past ulcers or bleeding, with "a blood thinning (anticoagulant) or steroid drug", with other NSAIDs, with "3 or more alcoholic drinks every day", or with use for longer than directed. "Heart attack and stroke warning: NSAIDs, except aspirin, increase the risk of heart attack, heart failure, and stroke." Directions: 1 tablet every 4 to 6 hours, "do not exceed 6 tablets in 24 hours, unless directed by a doctor". "Stop use and ask a doctor if … pain gets worse or lasts more than 10 days." It also says to ask a doctor before use with "liver cirrhosis, kidney disease, asthma" and not to use ibuprofen "at 20 weeks or later in pregnancy" unless a doctor directs it. [FDA — Advil OTC labeling, NDA 018989 S-104 (2025), label PDF](https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/018989Orig1s104lbl.pdf), checked 2026-12-02.
- **Conflict:** none. The site's statements that NSAIDs and aspirin can harm the stomach agree with the US label. The "painkillers do not help → see a doctor" items agree with the label's 10-day stop rule.

### 4.4 Paracetamol → acetaminophen

- **Where:** `cluster-headache.signs[6]` "Paracetamol and ibuprofen do not help". Also relevant: `acute-hepatitis.signs[6]` "ask a pharmacist or doctor before taking painkillers".
- **US pack name:** acetaminophen (brand example Tylenol). FDA lists "Tylenol, paracetamol and panadol" as names for acetaminophen. Status OTC. "The current maximum recommended adult dose of acetaminophen is 4,000 milligrams per day", counting all medicines taken; "taking too much acetaminophen can lead to overdose and severe liver damage"; talk to a health care professional if you "drink three or more alcoholic beverages a day" or have "a history of liver disease". [FDA — "Don't Overuse Acetaminophen"](https://www.fda.gov/consumers/consumer-updates/dont-overuse-acetaminophen), checked 2026-12-02.
- **Conflict:** the word "Paracetamol" should be "Acetaminophen". The hepatitis advice agrees with the FDA advice on liver disease. The site gives no acetaminophen dose, so no dose conflicts.

### 4.5 Antacids

- **Where:** `peptic-ulcer.symptomNotes.epigastric-pain` and `.signs[1]` "milk, food or antacids ease it"; `pain-types.burning-pain.mechanism` "Eating or taking antacids often relieves it"; `pain-types.vague-pain.examples[0]`.
- **Status:** OTC. "You can buy many antacids without a prescription." They "help to treat heartburn" but "cannot treat more serious problems, such as … a stomach ulcer". Contact a provider if you need antacids on most days. [NLM MedlinePlus — "Taking antacids: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/patientinstructions/000198.htm), checked 2026-12-02.
- **Conflict:** none in substance. The site describes short-term relief, not treatment. If an author adds advice, add the US point that daily antacid use needs a provider visit.

### 4.6 Asthma reliever inhaler (albuterol / ICS-formoterol)

- **Where:** `asthma.redFlags[1]` "No improvement after using your reliever inhaler the maximum number of times for an attack (blue reliever inhaler: 1 puff every 30 to 60 seconds, up to 10 puffs; or follow the asthma action plan your doctor gave you)"; `asthma.redFlags[2]` "do not have your inhaler with you"; `asthma.seeDoctorSoon[1]` "need your inhaler more and more often"; `exams.spirometry.plain` "inhale a medicine that opens the airways".
- **US pack name:** albuterol sulfate inhalation aerosol (example: Ventolin HFA). US labels use "albuterol", not "salbutamol". Status Rx: the Ventolin HFA label is a Human Prescription Drug Label and shows "Rx only". Label dose for ages 4 and up: "2 inhalations … repeated every 4 to 6 hours". The label tells patients to seek medical attention immediately if the inhaler becomes less effective, if symptoms worsen, or if they need it more often than usual. [NLM DailyMed — "VENTOLIN HFA- albuterol sulfate aerosol, metered"](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d92c5d6b-ff10-4087-36a2-1cfc464cb967), checked 2026-12-02.
- **US patient advice (NHLBI):** "use your reliever inhaler as soon as you start to have symptoms"; "Follow your asthma action plan to help you know what to do and when to call 9-1-1"; call 9-1-1 if your medicines are not relieving your symptoms; "go to the emergency room if your symptoms do not go away soon after taking your at-home medicines." The page gives no puff count. [NHLBI — "Asthma - Asthma Attack"](https://www.nhlbi.nih.gov/health/asthma/attacks), checked 2026-12-02. NHLBI calls quick-relief medicines "relievers" and names inhaled short-acting beta2-agonists (SABAs). [NHLBI — "Asthma - Treatment and Action Plan"](https://www.nhlbi.nih.gov/health/asthma/treatment-action-plan), checked 2026-12-02.
- **US guideline (NAEPP 2020 focused update, clinician guide):** for ages 12+, "Use SABA as needed for symptoms … up to 3 treatments at 20-minute intervals as needed". For moderate to severe persistent asthma (steps 3 and 4), the preferred treatment is "a single inhaler with ICS-formoterol (referred to as single maintenance and reliever therapy, or 'SMART') used both daily and as needed", 1 to 2 puffs as needed up to a total daily maintenance plus rescue maximum of 12 puffs (ages 12+) or 8 puffs (ages 4–11). [NHLBI — "2020 Focused Updates to the Asthma Management Guidelines: At-a-Glance Guide"](https://www.nhlbi.nih.gov/sites/default/files/publications/Asthma%20Clinicians%20At-a-Glance%20508_02-03-21.pdf), checked 2026-12-02.
- **Conflict:** the "1 puff every 30 to 60 seconds, up to 10 puffs" regimen has no counterpart in the NHLBI patient page, the NAEPP 2020 guide, or the US albuterol label. It also does not fit SMART users, whose reliever is ICS-formoterol with a daily cap of 8 or 12 puffs. "Blue reliever inhaler" is a UK description. **Unverified:** I found no official US source that assigns albuterol inhalers a color, so color should not be used to identify the reliever. Suggested US wording: "During an attack, use your quick-relief (rescue) inhaler as your asthma action plan says. Call 911 if your medicine is not helping, or if you feel worse at any point."

### 4.7 Triptans and oxygen (cluster headache)

- **Where:** `cluster-headache.signs[6]` "attacks are treated with oxygen or a triptan injection or nasal spray"; `cluster-headache.seeDoctorSoon[4]` "your usual treatment is not working".
- **US pack name and status:** sumatriptan injection (brand Imitrex). Rx: Human Prescription Drug Label with "Rx only", indicated for "acute treatment of cluster headache" in adults. [NLM DailyMed — "IMITREX- sumatriptan injection"](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fee7d073-0b99-48f2-7985-0d8cf970894b), checked 2026-12-02.
- MedlinePlus lists "Breathing in 100% (pure) oxygen" and "Triptan medicines, such as sumatriptan (Imitrex)" for attacks, and says "Pain medicines and narcotics do not usually relieve cluster headache pain because they take too long to work." [NLM MedlinePlus — "Cluster headache: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/article/000786.htm), checked 2026-12-02.
- **Unverified:** (a) the US prescription status of home oxygen; the FDA medical-gas page was not fetched. (b) Whether any triptan **nasal spray** has a US label indication for cluster headache. I did not check the nasal spray labels. The author should check both before keeping "nasal spray".
- **Conflict:** "Paracetamol" → "acetaminophen". Otherwise consistent.

### 4.8 Antiviral medicine (shingles)

- **Where:** `herpes-zoster.seeDoctorSoon[0]` "antiviral medicine works best when started within 3 days of the rash appearing, and may not work after 3 days".
- **US:** CDC names acyclovir, valacyclovir and famciclovir as the three preferred antivirals and says "Treatment is most effective within 72 hours of symptom onset." [CDC — "Clinical Overview of Shingles (Herpes Zoster)"](https://www.cdc.gov/shingles/hcp/clinical-overview/index.html), checked 2026-12-02. The US valacyclovir label (Valtrex, Human Prescription Drug Label) says therapy "is most effective when started within 48 hours of the onset of rash" and that efficacy when started more than 72 hours after rash onset has not been established. [NLM DailyMed — "VALTREX- valacyclovir hydrochloride tablet, film coated"](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f8e0d8f8-cb73-4206-a484-88f5c4fbd719), checked 2026-12-02. The fetched page text did not show "Rx only", which was probably in the unread end of the page; mark the Rx status **unverified** from this source.
- **Conflict:** none. "Within 3 days" agrees with the US 72-hour limit.

### 4.9 Antibiotics

- **Where:** `pneumonia.seeDoctorSoon[3]`, `mastitis.seeDoctorSoon[3]`, `cellulitis.signs[5]`, `cellulitis.seeDoctorSoon[1]`, `exams.urine-culture.plain`; fluoroquinolones as a tendon risk in `achilles-tendinopathy.signs[4]`.
- **US:** CDC: "Antibiotics DO NOT work on viruses"; "Take them exactly as prescribed"; "Do not take antibiotics prescribed for someone else." [CDC — "Healthy Habits: Antibiotic Do's and Don'ts"](https://www.cdc.gov/antibiotic-use/about/index.html), checked 2026-12-02. CDC: "Antibiotic drugs will not help treat norovirus infections." [CDC — "About Norovirus"](https://www.cdc.gov/norovirus/about/index.html), checked 2026-12-02.
- **Unverified:** a single official page stating that all oral antibiotics are Rx in the US. The fetched CDC page assumes a prescription but does not say so. The fluoroquinolone tendon warning was not checked against the current FDA label.
- **Conflict:** none.

### 4.10 Steroid tablets

- **Where:** `giant-cell-arteritis.signs[7]` "doctors often start steroids"; `osteoporotic-vertebral-fracture.signs[3]` and `achilles-tendinopathy.signs[4]` "steroid tablets for a long time" as a risk factor.
- **US pack name and status:** prednisone tablets, Rx (Human Prescription Drug Label, "Rx Only"). [NLM DailyMed — "PREDNISONE TABLETS, USP, 5 MG- prednisone tablet"](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a173fcbb-99be-4b3e-a3a4-4e9ae04ad83f), checked 2026-12-02.
- **Conflict:** none.

### 4.11 Blood thinners (anticoagulants)

- **Where:** `pulmonary-embolism.signs[2]` "anticoagulant medicine for at least 3 months"; `vitals.heart-rhythm.notes[3]` "blood thinners (anticoagulants) … do not change them yourself".
- **US:** "Blood thinners are medicines that prevent blood clots from forming"; anticoagulant examples heparin and warfarin (Coumadin); antiplatelet examples aspirin and clopidogrel; "follow the directions carefully". [NLM MedlinePlus — "Blood Thinners | Anticoagulants"](https://medlineplus.gov/bloodthinners.html), checked 2026-12-02. The "at least 3 months" duration was not checked against a US source (**unverified**).
- **Conflict:** none found.

### 4.12 Oral rehydration

- **Where:** `gastroenteritis.seeDoctorSoon[3]` "Signs of dehydration that last after using oral rehydration sachets".
- **US:** "Oral rehydration fluids that you can get over the counter are most helpful for mild dehydration"; "Sports drinks and other drinks without caffeine or alcohol can help with mild dehydration." [CDC — "About Norovirus"](https://www.cdc.gov/norovirus/about/index.html), checked 2026-12-02.
- **Conflict:** "sachets" is UK packaging language. In the US the product is usually sold as a ready-to-drink oral rehydration solution. Suggested wording: "after drinking an oral rehydration solution (sold over the counter)". No brand name is needed.

### 4.13 Insulin and ketone readings

- **Where:** `type-2-diabetes.redFlags[2]` "If you use insulin: a blood ketone level above 3 mmol/L, or urine ketones of 2+ or more"; `type-2-diabetes.seeDoctorSoon[1]` (blood ketones 0.6–1.5 and 1.6–3 mmol/L); `vitals.blood-glucose.bands[2].label` and `notes[0]` "glucose-lowering medicine".
- **US:** urine ketone results are "typically listed as small, moderate, or large"; "A negative test result is normal." [NLM MedlinePlus — "Ketones urine test: MedlinePlus Medical Encyclopedia"](https://medlineplus.gov/ency/article/003585.htm), checked 2026-12-02.
- **Conflict:** "2+" is not the scale on US urine strips. Replace with "moderate or large". **Unverified:** US (ADA) blood-ketone action thresholds. The ADA ketoacidosis page returned 404 and the ADA Standards returned 403, so the NHS-derived 0.6/1.5/3 mmol/L cut points are unconfirmed for the US.

### 4.14 Contraceptive pill and hormone therapy

- **Where:** `deep-vein-thrombosis.signs[3]` "birth control pills or hormone replacement therapy that contain estrogen"; `breast-pain.signs[1]` "the contraceptive pill, hormone replacement therapy and some antidepressants".
- **US:** FDA approved Opill (norgestrel), a progestin-only pill, as the first daily oral contraceptive sold without a prescription; "Other approved formulations and dosages of other oral contraceptives will remain available by prescription only." [FDA — "FDA Approves First Nonprescription Daily Oral Contraceptive"](https://www.fda.gov/news-events/press-announcements/fda-approves-first-nonprescription-daily-oral-contraceptive), checked 2026-12-02.
- **Conflict:** none in substance. The DVT item correctly limits the risk to estrogen-containing products. Change "the contraceptive pill" to "birth control pills" for US readers.

### 4.15 Other mentions needing no change

- Opioid painkillers (`constipation.seeDoctorSoon[5]`, `vitals.respiratory-rate.notes[1]`, `pain-types.hyperalgesia.mechanism` and `.examples[2]`), "some medicines" (`gerd.signs[4]`, `gout.signs[4]`, `constipation.signs[4]`), "some antidepressants" (`breast-pain.signs[1]`), "glucose-lowering medicine" and "blood pressure medicine" (`hypertension.seeDoctorSoon[0]`, `vitals.blood-pressure.notes[0]`, `[2]`), "tablets" (`meralgia-paraesthetica.signs[4]`), and the contrast dye and test substances in `exams.*`. These name no product, dose or supply route. US supply status was not researched.

## 5. Screening, public-health and everyday advice in the content

Scope: statements in the same English files about screening, risk groups, ancestry, work or school exclusion, vaccination and infection control. Section 4 covers medicine advice. Thresholds for readings (BP 140/90 vs 130/80, BMI bands, glucose units) belong to the readings section of the dossier and are mentioned here only where they are part of a screening rule.

### 5.1 Blood pressure screening

- **Where:** `hypertension.signs[3]` "If you are over 40 and have not had your blood pressure checked for more than 5 years, get it checked."
- **US:** USPSTF (Grade A, released April 27, 2021): "screening for hypertension in adults 18 years or older with office blood pressure measurement"; screen "every year in adults 40 years or older" and in adults at increased risk; "every 3 to 5 years" for adults 18 to 39 not at increased risk with a prior normal reading; get measurements outside the clinical setting to confirm the diagnosis before starting treatment. [USPSTF — "Recommendation: Hypertension in Adults: Screening"](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/hypertension-in-adults-screening), checked 2026-12-02.
- **Difference:** the site's over-40 / 5-year rule matches the NHS Health Check interval, not US advice. Suggested US wording: "Adults 18 and older should have their blood pressure checked: every year from age 40 or if you are at higher risk, and every 3 to 5 years from 18 to 39 if your last reading was normal."
- Also in this record, `hypertension.signs[2]` uses 140/90 office and 135/85 home. That is a readings-threshold question for the readings section.

### 5.2 Type 2 diabetes risk groups and screening

- **Where:** `type-2-diabetes.signs[4]` "Higher risk: people of Chinese, South Asian or African descent over 25, white people over 40, people whose parent, brother or sister has type 2 diabetes, people who are overweight and inactive, and people with high blood pressure"; `type-2-diabetes.seeDoctorSoon[0]` "you are in a high-risk group".
- **US (USPSTF, Grade B, released August 24, 2021):** screen "adults aged 35 to 70 years who have overweight or obesity"; "Screening every 3 years may be a reasonable approach for adults with normal blood glucose levels"; consider "screening at an earlier age if the patient is from a population with a disproportionately high prevalence of diabetes", naming American Indian/Alaska Native, Black, Hispanic/Latino and Native Hawaiian/Pacific Islander people, and "at a lower BMI (≥23) if the patient is Asian American". [USPSTF — "Prediabetes and Type 2 Diabetes: Screening"](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/screening-for-prediabetes-and-type-2-diabetes), checked 2026-12-02.
- **US (CDC risk factors):** overweight or obesity; "age 45 or older"; a parent or sibling with type 2 diabetes; physically active less than 3 times a week; non-alcoholic fatty liver disease; past gestational diabetes or a baby over 9 pounds; "African American, Hispanic or Latino, American Indian, or Alaska Native"; "Some Pacific Islander people and Asian American people also have a higher risk." [CDC — "Diabetes Risk Factors"](https://www.cdc.gov/diabetes/risk-factors/index.html), checked 2026-12-02.
- **US (ADA, patient page):** "If you have prediabetes, you should be checked for type 2 diabetes every one to two years." [American Diabetes Association — "Diabetes Diagnosis & Tests"](https://diabetes.org/about-diabetes/diagnosis), checked 2026-12-02.
- **Unverified:** the ADA Standards of Care criteria (test all adults from age 35; BMI ≥25, or ≥23 for Asian Americans, with one or more risk factors). diabetesjournals.org returned 403, so these were not read.
- **Difference:** the age-by-ancestry thresholds (over 25 for Chinese, South Asian or African descent; over 40 for white people) come from the NHS. No US source uses them. US groups are named by US census categories, and the US age anchors are 35 (USPSTF) and 45 (CDC). Suggested US wording: "Higher risk: age 45 or older (or 35 or older with overweight), overweight, a parent or sibling with type 2 diabetes, being active less than 3 times a week, past diabetes in pregnancy, and being African American, Hispanic or Latino, American Indian or Alaska Native, Pacific Islander or Asian American."

### 5.3 Waist size and BMI cutoffs for Asian people

- **Where:** `vitals.body-weight.notes[0]` "a waist of 90 cm or more for men, or 85 cm or more for women" (Chinese central obesity); `vitals.body-weight.notes[4]` "The UK NHS cutoffs for Chinese and other Asian people are: BMI 23–27.4 is overweight, and 27.5 or more is obese"; `vitals.body-weight.notes[2]` BMI 22.0–26.9 for age 80+ (Chinese WS/T 868-2025).
- **US (NHLBI):** "A waist circumference of more than 35 inches for women or more than 40 inches for men increases your risk." BMI categories: underweight below 18.5; healthy 18.5–24.9; overweight 25–29.9; obese 30 or above. [NHLBI — "Heart-Healthy Living - Aim for a Healthy Weight"](https://www.nhlbi.nih.gov/health/educational/lose_wt/risk.htm), checked 2026-12-02.
- **US Asian cutoff:** USPSTF uses BMI ≥23 for Asian Americans only as a diabetes-screening trigger (source in 5.2). I found no US federal page that sets separate overweight or obese BMI categories for Asian Americans (**unverified**).
- **No US equivalent:** I found no US federal adult BMI range for people aged 80 and over. The WS/T 868-2025 note is a Chinese rule.
- **Difference:** replace the cm cutoffs with the NHLBI inch cutoffs (>40 in men, >35 in women). Remove the NHS Asian-BMI comparison, or replace it with the USPSTF diabetes-screening use of BMI ≥23.

### 5.4 Gastroenteritis: hygiene and staying off work or school

- **Where:** `gastroenteritis.signs[5]` "wash your hands with soap and water often, and stay off work or school until you have had no diarrhoea or vomiting for 2 days".
- **US (CDC, norovirus):** "Wait at least 2 days (48 hours) after symptoms stop", which CDC says is most important for people who work in places such as restaurants, schools or daycares; wash hands "with soap and water for at least 20 seconds"; "Hand sanitizer does not work well against norovirus." [CDC — "How to Prevent Norovirus"](https://www.cdc.gov/norovirus/prevention/index.html), checked 2026-12-02.
- **US food employees (FDA Food Code 2022, §2-201.13):** a food employee excluded for vomiting or diarrhea without a diagnosis may be reinstated when "ASYMPTOMATIC for at least 24 hours" or with a note that the cause is noninfectious. A food employee diagnosed with norovirus is restricted (or, where a highly susceptible population is served, stays excluded) after 24 hours without symptoms. Reinstatement needs regulatory-authority approval and either a medical note that they are free of norovirus or "more than 48 hours have passed since the FOOD EMPLOYEE became ASYMPTOMATIC". [FDA — "Food Code 2022"](https://www.fda.gov/food/fda-food-code/food-code-2022) (full text PDF, section 2-201.13), checked 2026-12-02. The Food Code is a model code that states and localities adopt. Local rules can differ.
- **Unverified:** AAP child-care and school exclusion criteria for diarrhea and vomiting. The healthychildren.org pages tried returned 404.
- **Difference:** the 2-day rule matches CDC's 48-hour advice. Suggested US wording: "stay home from work, school or daycare until 2 days (48 hours) after your symptoms stop. Food workers should also follow their employer's and local health department rules." Also replace UK words in nearby items: "diarrhoea" → "diarrhea", "nappies" (`gastroenteritis.seeDoctorSoon[4]`) → "diapers".

### 5.5 Hepatitis A and B: spread, travel, vaccination

- **Where:** `acute-hepatitis.signs[4]` (hepatitis A spread), `.signs[5]` (hepatitis B spread), `.signs[6]` "Do not drink alcohol while ill, and ask a pharmacist or doctor before taking painkillers", `.seeDoctorSoon[3]` travel or close contact with hepatitis A, `.seeDoctorSoon[4]` possible hepatitis B exposure. Vaccination is not mentioned.
- **US hepatitis A vaccine (CDC):** recommended for "All children ages 12-23 months", "Unvaccinated children and adolescents age 2-18 years", international travelers, "Any person who requests vaccination", and other higher-risk groups. "People who are unvaccinated and exposed to hepatitis A virus within the past 2 weeks" are recommended for vaccination, with a single dose, immune globulin or both. [CDC — "Hepatitis A Vaccine"](https://www.cdc.gov/hepatitis-a/vaccination/index.html), page dated Nov. 10, 2026, checked 2026-12-02.
- **US hepatitis B vaccine (CDC):** recommended for "All infants", "All children and adolescents younger than 19 who have not been vaccinated", adults 19–59, and "Adults 60 and older with risk factors for hepatitis B"; adults 60+ without known risk factors may also receive it. The page lists a 2025 ACIP birth-dose briefing document but its text does not describe any change to the birth dose. [CDC — "Hepatitis B Vaccine"](https://www.cdc.gov/hepatitis-b/vaccination/index.html), page dated Nov. 5, 2026, checked 2026-12-02. Because the infant schedule was under review in 2025–2026, the author should re-check this page on the day of publication.
- **Painkillers with liver disease:** agrees with FDA: consult a health care professional before acetaminophen with "a history of liver disease" (section 4.4 source), and the OTC ibuprofen label "Ask a doctor before use if … liver cirrhosis" (section 4.3 source).
- **Difference:** the content is consistent with US advice but leaves out vaccination. Optional US addition to `.seeDoctorSoon[3]`: "If you were exposed to hepatitis A in the last 2 weeks and are not vaccinated, ask a doctor about a vaccine dose."

### 5.6 Shingles: vaccine

- **Where:** `herpes-zoster.*` and `postherpetic-neuralgia.*`. Vaccination is not mentioned. `herpes-zoster.seeDoctorSoon[2]` names people with a weakened immune system and people "17 or under" (an NHS grouping).
- **US (CDC):** "Adults 50 years and older should get vaccinated" with Shingrix (no maximum age), plus "Adults 19 years and older with weakened immune systems due to disease or therapy"; 2 doses, 2 to 6 months apart (1 to 2 months apart if needed for people with weakened immune systems). [CDC — "Shingles Vaccination"](https://www.cdc.gov/shingles/vaccines/index.html), last reviewed Aug. 19, 2025, checked 2026-12-02.
- **Difference:** no conflict. Optional US addition: Shingrix for adults 50+ and immunocompromised adults 19+. This also lowers the risk of postherpetic neuralgia (that last point is not in the fetched CDC text; **unverified**).

### 5.7 Pink eye: school and work

- **Where:** `conjunctivitis.*`. The English record has no school, child care or work exclusion statement. Its `seeDoctorSoon[4]` covers a baby under 30 days with sticky discharge.
- **US (CDC):** "If you don't have fever or other symptoms, you may be allowed to return with your doctor's approval"; "You should not attend if you still have symptoms, and if your work or school activities involve close contact with others"; "newborns with symptoms of pink eye should be seen by a doctor right away." [CDC — "About Pink Eye"](https://www.cdc.gov/conjunctivitis/about/index.html), dated Apr. 15, 2024, checked 2026-12-02. CDC prevention advice: wash hands with soap and water or sanitizer with at least 60% alcohol, do not share towels, pillowcases or eye drops, and avoid swimming pools while you have pink eye. [CDC — "How to Prevent Pink Eye"](https://www.cdc.gov/conjunctivitis/prevention/index.html), checked 2026-12-02.
- **Difference:** nothing to correct. If an exclusion line is added, use the CDC wording above, not a fixed number of days.

### 5.8 Osteoporosis

- **Where:** `osteoporotic-vertebral-fracture.signs[2]` "Many people with osteoporosis have no symptoms", `.signs[3]` risk factors; `exams.bone-density-scan.plain` "to check for osteoporosis". No screening rule is given.
- **US (USPSTF, released January 14, 2025):** screen women 65 or older (Grade B); screen postmenopausal women younger than 65 with one or more risk factors who are at increased fracture risk on clinical risk assessment (Grade B); for men, evidence is insufficient (I statement). [USPSTF — "Recommendation: Osteoporosis to Prevent Fractures: Screening"](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/osteoporosis-screening), checked 2026-12-02.
- **Difference:** no conflict. Optional US addition to the bone-density exam text: "Recommended for women 65 and older, and for younger women after menopause who are at higher risk."

### 5.9 COPD and smoking

- **Where:** `copd.signs[3]` "Most common in people who smoke or used to smoke, and in people who have breathed in dust, fumes or chemicals at work"; `copd.seeDoctorSoon[2]` "A cough that lasts 3 weeks or more".
- **US (USPSTF, Grade D, released May 10, 2022):** "The USPSTF recommends against screening for chronic obstructive pulmonary disease in asymptomatic adults." [USPSTF — "Recommendation: Chronic Obstructive Pulmonary Disease: Screening"](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/chronic-obstructive-pulmonary-disease-screening), checked 2026-12-02.
- **Difference:** none. The site gives advice for people with symptoms only, which fits the USPSTF position. The 3-week cough threshold was not checked against a US source (**unverified**).

### 5.10 Obstructive sleep apnea

- **Where:** `obstructive-sleep-apnoea.signs[4]` risk factors; `.seeDoctorSoon[0]` and `[1]` (symptoms only).
- **US (USPSTF, I statement, released November 15, 2022):** evidence is "insufficient to assess the balance of benefits and harms of screening" for OSA in adults without signs or symptoms. [USPSTF — "Recommendation: Obstructive Sleep Apnea in Adults: Screening"](https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/obstructive-sleep-apnea-in-adults-screening), checked 2026-12-02.
- **Difference:** none. The record id uses the UK spelling "apnoea"; the visible name already says "apnea".

### 5.11 Blood clots and travel

- **Where:** `deep-vein-thrombosis.signs[3]` "travel by plane, train or car for more than 4 hours"; `pulmonary-embolism.signs[1]` "a plane, train or car journey of 4 hours or more".
- **US (CDC):** "anyone traveling more than 4 hours, whether by air, car, bus, or train, can be at risk for blood clots", and "the risk of developing a blood clot is generally very small". [CDC — "Understanding Your Risk for Blood Clots with Travel"](https://www.cdc.gov/blood-clots/risk-factors/travel.html), checked 2026-12-02.
- **Difference:** none. The PE record says "4 hours or more" where CDC says "more than 4 hours". This is a minor wording difference.

### 5.12 Work and employer advice

- **Where:** `repetitive-strain-injury.signs[3]` "ask your employer about changing how or how long you work".
- **US:** not researched. No US rule is needed for this general advice. No change is proposed.

### 5.13 Topics in the brief that the English content does not mention

- Colorectal cancer screening: not mentioned (`constipation.signs[5]` names bowel cancer only as a rare cause). Abdominal aortic aneurysm screening: not mentioned (`aortic-dissection` gives risk groups only). Flu and COVID-19 vaccination: not mentioned (`common-cold.signs[3]` only contrasts cold and flu). These were not researched. Add US sources only if the author adds such statements.

## 6. Local patient-information sources

Every URL below was opened with WebFetch, one at a time, on 2026-12-02 (checked 2026-12-02). "Page title" is the H1 shown on the page. MedlinePlus is published by the National Library of Medicine (NLM), NIH. No MSD/Merck pages were used.

### 6.1 Diseases (76)

| id | page title | publisher | URL |
|---|---|---|---|
| hypertension | High Blood Pressure | MedlinePlus (NLM/NIH) | https://medlineplus.gov/highbloodpressure.html |
| angina | Angina | MedlinePlus (NLM/NIH) | https://medlineplus.gov/angina.html |
| myocardial-infarction | Heart Attack | MedlinePlus (NLM/NIH) | https://medlineplus.gov/heartattack.html |
| atrial-fibrillation | Atrial Fibrillation | MedlinePlus (NLM/NIH) | https://medlineplus.gov/atrialfibrillation.html |
| aortic-dissection | Aortic dissection | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000181.htm |
| deep-vein-thrombosis | Deep Vein Thrombosis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/deepveinthrombosis.html |
| common-cold | Common Cold | MedlinePlus (NLM/NIH) | https://medlineplus.gov/commoncold.html |
| pneumonia | Pneumonia | MedlinePlus (NLM/NIH) | https://medlineplus.gov/pneumonia.html |
| asthma | Asthma | MedlinePlus (NLM/NIH) | https://medlineplus.gov/asthma.html |
| copd | COPD | MedlinePlus (NLM/NIH) | https://medlineplus.gov/copd.html |
| gastritis | Gastritis | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/001150.htm (note 1) |
| peptic-ulcer | Peptic Ulcer | MedlinePlus (NLM/NIH) | https://medlineplus.gov/pepticulcer.html |
| appendicitis | Appendicitis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/appendicitis.html |
| gallstones-cholecystitis | Gallstones | MedlinePlus (NLM/NIH) | https://medlineplus.gov/gallstones.html (note 2) |
| acute-pancreatitis | Acute pancreatitis | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000287.htm |
| gerd | GERD | MedlinePlus (NLM/NIH) | https://medlineplus.gov/gerd.html |
| ibs | Irritable Bowel Syndrome | MedlinePlus (NLM/NIH) | https://medlineplus.gov/irritablebowelsyndrome.html |
| kidney-stone | Kidney Stones | MedlinePlus (NLM/NIH) | https://medlineplus.gov/kidneystones.html |
| uti | Urinary Tract Infections | MedlinePlus (NLM/NIH) | https://medlineplus.gov/urinarytractinfections.html |
| lumbar-disc-herniation | Herniated Disk | MedlinePlus (NLM/NIH) | https://medlineplus.gov/herniateddisk.html (note 3) |
| cervical-spondylosis | Cervical spondylosis | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000436.htm |
| frozen-shoulder | Frozen shoulder | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000455.htm |
| knee-osteoarthritis | Osteoarthritis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/osteoarthritis.html (note 4) |
| gout | Gout | MedlinePlus (NLM/NIH) | https://medlineplus.gov/gout.html |
| plantar-fasciitis | Plantar fasciitis | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/007021.htm |
| tennis-elbow | Tennis elbow | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000449.htm |
| low-back-strain | Low back pain - acute | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/007425.htm |
| costochondritis | Costochondritis | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000164.htm |
| migraine | Migraine | MedlinePlus (NLM/NIH) | https://medlineplus.gov/migraine.html |
| tension-headache | Tension headache | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000797.htm |
| stroke | Stroke | MedlinePlus (NLM/NIH) | https://medlineplus.gov/stroke.html |
| trigeminal-neuralgia | Trigeminal neuralgia | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000742.htm |
| herpes-zoster | Shingles | MedlinePlus (NLM/NIH) | https://medlineplus.gov/shingles.html |
| postherpetic-neuralgia | Postherpetic neuralgia - aftercare | MedlinePlus Medical Encyclopedia, patient instructions (NLM/NIH) | https://medlineplus.gov/ency/patientinstructions/000555.htm |
| carpal-tunnel-syndrome | Carpal Tunnel Syndrome | MedlinePlus (NLM/NIH) | https://medlineplus.gov/carpaltunnelsyndrome.html |
| bppv | Benign positional vertigo | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/001420.htm |
| bells-palsy | Bell's Palsy | MedlinePlus (NLM/NIH) | https://medlineplus.gov/bellspalsy.html |
| type-2-diabetes | Diabetes Type 2 | MedlinePlus (NLM/NIH) | https://medlineplus.gov/diabetestype2.html |
| hyperthyroidism | Hyperthyroidism | MedlinePlus (NLM/NIH) | https://medlineplus.gov/hyperthyroidism.html |
| iron-deficiency-anaemia | Iron deficiency anemia | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000584.htm |
| acute-otitis-media | Ear Infections | MedlinePlus (NLM/NIH) | https://medlineplus.gov/earinfections.html |
| tonsillitis | Tonsillitis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/tonsillitis.html |
| sinusitis | Sinusitis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/sinusitis.html |
| acute-angle-closure-glaucoma | Types of Glaucoma | National Eye Institute (NEI/NIH) | https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/glaucoma/types-glaucoma (note 5) |
| conjunctivitis | Conjunctivitis or pink eye | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/001010.htm |
| dysmenorrhea | Period Pain | MedlinePlus (NLM/NIH) | https://medlineplus.gov/periodpain.html |
| obstructive-sleep-apnoea | Obstructive sleep apnea - adults | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000811.htm |
| back-muscle-strain | Back Pain | MedlinePlus (NLM/NIH) | https://medlineplus.gov/backpain.html (note 6) |
| ankylosing-spondylitis | Ankylosing Spondylitis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/ankylosingspondylitis.html |
| osteoporotic-vertebral-fracture | Compression fractures of the back | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000443.htm |
| intercostal-neuralgia | Neuralgia (closest; no specific page found) | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/001407.htm (note 7) |
| torticollis | Neck pain | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/003025.htm (note 8) |
| coccydynia | Tailbone trauma (closest) | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000008.htm (note 9) |
| pulmonary-embolism | Pulmonary Embolism | MedlinePlus (NLM/NIH) | https://medlineplus.gov/pulmonaryembolism.html |
| mastitis | Breast infection | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/001490.htm (note 10) |
| breast-pain | Breast pain | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/003152.htm |
| subarachnoid-haemorrhage | Subarachnoid hemorrhage | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000701.htm (note 11) |
| gastroenteritis | Gastroenteritis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/gastroenteritis.html |
| constipation | Constipation | MedlinePlus (NLM/NIH) | https://medlineplus.gov/constipation.html |
| diverticulitis | Diverticulosis and Diverticulitis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/diverticulosisanddiverticulitis.html |
| ruptured-spleen | Spleen Diseases (closest) | MedlinePlus (NLM/NIH) | https://medlineplus.gov/spleendiseases.html (note 12) |
| functional-dyspepsia | Indigestion | MedlinePlus (NLM/NIH) | https://medlineplus.gov/indigestion.html |
| acute-hepatitis | Hepatitis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/hepatitis.html |
| inguinal-hernia | Inguinal Hernia | NIDDK (NIH) | https://www.niddk.nih.gov/health-information/digestive-diseases/inguinal-hernia |
| testicular-torsion | Testicular torsion | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000517.htm |
| cluster-headache | Cluster headache | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000786.htm |
| giant-cell-arteritis | Giant cell arteritis | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/000448.htm |
| hip-osteoarthritis | Osteoarthritis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/osteoarthritis.html (note 4) |
| greater-trochanteric-pain | Greater trochanteric pain syndrome | MedlinePlus Medical Encyclopedia, patient instructions (NLM/NIH) | https://medlineplus.gov/ency/patientinstructions/000777.htm |
| achilles-tendinopathy | Achilles tendinitis | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/001072.htm |
| bakers-cyst | Baker cyst | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/001222.htm |
| hamstring-injury | Hamstring strain - aftercare | MedlinePlus Medical Encyclopedia, patient instructions (NLM/NIH) | https://medlineplus.gov/ency/patientinstructions/000551.htm |
| shin-splints | Shin splints - self-care | MedlinePlus Medical Encyclopedia, patient instructions (NLM/NIH) | https://medlineplus.gov/ency/patientinstructions/000654.htm |
| meralgia-paraesthetica | **unverified** — no page confirmed (note 13) | — | — |
| repetitive-strain-injury | Ergonomics | MedlinePlus (NLM/NIH) | https://medlineplus.gov/ergonomics.html (note 14) |
| cellulitis | Cellulitis | MedlinePlus (NLM/NIH) | https://medlineplus.gov/cellulitis.html |

Notes:
1. `https://medlineplus.gov/gastritis.html` returned HTTP 404 on 2026-12-02. MedlinePlus has no gastritis health topic at that address; the encyclopedia article is the page to use.
2. Second page for the cholecystitis half: [MedlinePlus Medical Encyclopedia — "Acute cholecystitis"](https://medlineplus.gov/ency/article/000264.htm), checked 2026-12-02.
3. MedlinePlus spells it "disk", not "disc". Its "Also called" line: "Bulging disk, Compressed disk, Herniated intervertebral disk, Herniated nucleus pulposus, Prolapsed disk, Ruptured disk, Slipped disk." The site's English name "Slipped disc in the lower back (sciatica)" uses the British spelling "disc".
4. MedlinePlus has one Osteoarthritis topic for all joints ("Also called: Degenerative joint disease, OA, Osteoarthrosis"); there is no knee- or hip-specific MedlinePlus topic. The page links to "Knee Replacement" (https://medlineplus.gov/kneereplacement.html), which was not opened.
5. The NEI page H1 is "Types of Glaucoma"; it has a section headed "Angle-closure glaucoma". MedlinePlus has only a general article: [MedlinePlus Medical Encyclopedia — "Glaucoma"](https://medlineplus.gov/ency/article/001620.htm), checked 2026-12-02. The MedlinePlus encyclopedia A index has no entry starting "Angle".
6. No federal page for upper/middle back muscle strain specifically. "Back Pain" ("Also called: Backache, Lumbago") covers all back regions. A second general page: [MedlinePlus — "Sprains and Strains"](https://medlineplus.gov/sprainsandstrains.html), checked 2026-12-02.
7. The "Neuralgia" article does not mention intercostal neuralgia or the nerves between the ribs (it names postherpetic, trigeminal and glossopharyngeal neuralgia). No MedlinePlus or other NIH patient page for intercostal neuralgia was found; the only NIH-hosted item is a StatPearls clinician review on the NCBI Bookshelf (https://www.ncbi.nlm.nih.gov/books/NBK560865/, not opened, not a patient page). Treat "no official US patient page" as the finding.
8. The site's condition is acute stiff neck in adults. "Neck pain" lists "Sleeping in an uncomfortable position" among causes. The MedlinePlus "Torticollis" article (https://medlineplus.gov/ency/article/000749.htm, H1 "Torticollis", checked 2026-12-02) describes congenital and spasmodic torticollis (cervical dystonia) and does not mention a stiff neck from sleeping awkwardly, so it is the wrong page for this condition.
9. "Tailbone trauma" covers tailbone injury; the words "coccydynia" and "tailbone pain" do not appear in its title. The MedlinePlus encyclopedia T index lists only "Tailbone trauma" and "Tailbone trauma - aftercare" (patientinstructions/000573.htm). No federal page on non-traumatic coccydynia was found.
10. The "Breast infection" article lists "Mastitis" under Alternative Names. The MedlinePlus encyclopedia M index has no "Mastitis" entry.
11. `https://medlineplus.gov/subarachnoidhemorrhage.html` returned HTTP 404. US spelling is "hemorrhage"; the site's English name "Subarachnoid haemorrhage" uses the British spelling.
12. "Spleen Diseases" ("Also called: Splenic diseases") says an injury can rupture the spleen. Its "Ruptured Spleen" link goes to Mayo Clinic (https://www.mayoclinic.org/diseases-conditions/ruptured-spleen/symptoms-causes/syc-20352317), which is not a federal or professional-society source. No federal page dedicated to a ruptured spleen was found.
13. `https://www.ninds.nih.gov/health-information/disorders/meralgia-paresthetica` returned HTTP 403 to WebFetch, so its existence and title are **unverified**. The MedlinePlus encyclopedia M index has no "Meralgia" entry. The closest verified page, [MedlinePlus — "Peripheral Nerve Disorders"](https://medlineplus.gov/peripheralnervedisorders.html), checked 2026-12-02, does not mention meralgia paresthetica. The author should open the NINDS URL in a browser. US spelling is "paresthetica"; the site id and name use British "paraesthetica".
14. The MedlinePlus health-topic index (R) lists "Repetitive Motion Injuries" as a cross-reference to "Ergonomics" (https://medlineplus.gov/healthtopics_r.html, checked 2026-12-02). `https://medlineplus.gov/repetitivemotiondisorders.html` returned HTTP 404. "RSI" is not a MedlinePlus topic name.

### 6.2 Body readings (10)

| id | page title | publisher | URL |
|---|---|---|---|
| blood-pressure | Blood pressure measurement | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/007490.htm |
| heart-rate | Pulse | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/003399.htm |
| heart-rhythm | Arrhythmia | MedlinePlus (NLM/NIH) | https://medlineplus.gov/arrhythmia.html (note a) |
| spo2 | Pulse Oximetry | MedlinePlus Lab Tests (NLM/NIH) | https://medlineplus.gov/lab-tests/pulse-oximetry/ |
| body-temperature | Body temperature norms | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/001982.htm |
| blood-glucose | Blood Glucose | MedlinePlus (NLM/NIH) | https://medlineplus.gov/bloodsugar.html |
| respiratory-rate | Vital Signs | MedlinePlus (NLM/NIH) | https://medlineplus.gov/vitalsigns.html (note b) |
| hrv | **No official US patient page found** — closest: Pulse | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/003399.htm (note c) |
| sleep-breathing | Sleep Apnea | MedlinePlus (NLM/NIH) | https://medlineplus.gov/sleepapnea.html |
| body-weight | Body mass index | MedlinePlus Medical Encyclopedia (NLM/NIH) | https://medlineplus.gov/ency/article/007196.htm |

Notes:
- a. "Arrhythmia" — "Also called: Irregular heartbeat". The atrial fibrillation topic above (https://medlineplus.gov/atrialfibrillation.html, "Also called: AF, AFib") is the second page for this reading.
- b. The "Vital Signs" summary says: "Respiratory rate, which measures your breathing." No MedlinePlus page dedicated to breathing rate was found.
- c. The MedlinePlus encyclopedia H index has no entry starting "Heart rate", and no MedlinePlus health topic on heart rate variability was found. I could not run a wider search (the session's web-search budget ran out), so "no official US patient page for HRV" is **unverified** beyond MedlinePlus. The "Pulse" article covers heart rate, not variability.

Also verified (for other uses): [MedlinePlus — "Sleep Apnea"](https://medlineplus.gov/sleepapnea.html), "Also called: Sleep-disordered breathing", checked 2026-12-02; this is a second page for obstructive-sleep-apnoea.

Spelling differences found (site English name vs US official page): "anaemia" vs "anemia", "apnoea" (id) vs "apnea", "haemorrhage" vs "hemorrhage", "disc" vs "disk", "paraesthetica" vs "paresthetica". The ids can stay; the English display names should use US spelling.

## 7. Search words

Evidence rule: lay terms are cited from official US patient pages (MedlinePlus "Also called" lines, encyclopedia "Alternative Names" lines, page text) and CDC. UK usage is cited from NHS pages where I could confirm it. **There is no official US source for how often people search for a term.** Every claim below about search frequency, or that a phrase is "more common" in the US, is **unverified**. All pages checked 2026-12-02.

| id | current aliases to drop/flag (why) | US words to add | source |
|---|---|---|---|
| nausea-vomiting | Drop "feeling sick": NHS uses it to mean nausea (H1 "Feeling sick (nausea)"); in US speech "feeling sick" usually means feeling ill in general (US meaning **unverified**, no official source). Keep "throwing up", "queasy", "vomiting", "dry heaving", "retching". | "sick to my stomach", "throw up", "upset stomach", "stomach flu" (link to gastroenteritis) | [MedlinePlus — "Nausea and Vomiting"](https://medlineplus.gov/nauseaandvomiting.html) (text: "sick to your stomach", "throw up"; "Also called: Emesis"); [MedlinePlus — "Indigestion"](https://medlineplus.gov/indigestion.html) ("Also called: Dyspepsia, Upset stomach"); [MedlinePlus — "Gastroenteritis"](https://medlineplus.gov/gastroenteritis.html) ("Also called: Stomach flu"); [NHS — "Feeling sick (nausea)"](https://www.nhs.uk/conditions/feeling-sick-nausea/); all checked 2026-12-02 |
| headache | Flag "migraine": it is a diagnosis with its own page, not a description of the symptom; keep only if the search index is meant to route to the migraine page. No British terms. | "sinus headache", "tension headache", "sudden severe headache" | [MedlinePlus — "Headache"](https://medlineplus.gov/headache.html) (summary names tension, sinus and cluster headaches; no "Also called"); [CDC — "Signs and Symptoms of Stroke"](https://www.cdc.gov/stroke/signs-symptoms/index.html) ("Sudden severe headache with no known cause"); checked 2026-12-02 |
| fever | Drop or demote "high temperature": NHS H1 is "High temperature (fever) in adults" and NHS defines it as "38C or above"; US pages say "fever" and give °F. "running a temperature" is used in both countries (**unverified**); keep. Rename "chills and shivering" to the US pairing below. | "fever and chills", "chills", "temperature of 100.4" (°F, for children rectal), "febrile" (only as a clinical synonym) | [MedlinePlus Medical Encyclopedia — "Fever"](https://medlineplus.gov/ency/article/003090.htm) (Alternative Names: "Elevated temperature; Hyperthermia; Pyrexia; Febrile"; uses "chills" and "shivering"; thresholds 100.4°F rectal, 99.5°F oral for children, above 99–99.5°F oral for adults); [MedlinePlus — "Fever"](https://medlineplus.gov/fever.html) ("Also called: Pyrexia"; normal "around 98.6 °F (37 °C)"); [NHS — "High temperature (fever) in adults"](https://www.nhs.uk/symptoms/fever-in-adults/); checked 2026-12-02 |
| stiffness | None to drop; current aliases are ordinary US English. | "stiff joints in the morning", "stiffness in a joint", "joint pain and stiffness", "stiff neck" | [MedlinePlus Medical Encyclopedia — "Joint pain"](https://medlineplus.gov/ency/article/003261.htm) (Alternative Names: "Stiffness in a joint; Pain - joints; Arthralgia; Arthritis"; "Are your joints stiff in the morning?"); [MedlinePlus Medical Encyclopedia — "Headache"](https://medlineplus.gov/ency/article/003024.htm) (lists "stiff neck" as a warning sign); checked 2026-12-02 |
| fatigue | "tired all the time" is common in UK wording; also used in the US (**unverified** both ways); keep. Site name "Tiredness (fatigue)" is fine; MedlinePlus lists "Tiredness" as a synonym. | "feeling tired", "lack of energy", "weariness" | [MedlinePlus — "Fatigue"](https://medlineplus.gov/fatigue.html) ("Also called: Tiredness, Weariness"; text "lack of energy", "feeling tired"); checked 2026-12-02 |
| chest-pain | No British terms. "heart pain" is a lay term with no official US use found; keep as search alias only. | "chest pressure", "crushing chest pain", "chest discomfort", "chest pain with sweating", "heartburn" (as a cross-link, not a synonym) | [MedlinePlus — "Chest Pain"](https://medlineplus.gov/chestpain.html) ("crushing pain or pressure in the chest"; lists heartburn as a digestive cause; no "Also called"); [CDC — "About Heart Attack Symptoms, Risk, and Recovery"](https://www.cdc.gov/heart-disease/about/heart-attack.html) ("Chest pain or discomfort"; "call 9-1-1 immediately"); checked 2026-12-02 |
| shortness-of-breath | None to drop. "breathless" is used on the MedlinePlus page ("Breathlessness"), so it is acceptable US English. | "short of breath", "difficulty breathing", "trouble breathing" (**unverified**, no official page found using it), "not getting enough air" | [MedlinePlus Medical Encyclopedia — "Breathing difficulty"](https://medlineplus.gov/ency/article/003075.htm) (Alternative Names: "Shortness of breath; Breathlessness; Difficulty breathing; Dyspnea"; text "Feeling like you are not getting enough air"); [CDC — "About Heart Attack Symptoms, Risk, and Recovery"](https://www.cdc.gov/heart-disease/about/heart-attack.html) ("Shortness of breath"); checked 2026-12-02 |
| blurred-vision | None to drop. "blurry vision" does not appear on MedlinePlus but is ordinary US English (**unverified**); keep. "flashing lights in eyes" is fine; MedlinePlus uses "flashes of light". | "vision problems", "trouble seeing", "sudden trouble seeing", "floaters", "flashes of light" | [MedlinePlus Medical Encyclopedia — "Vision problems"](https://medlineplus.gov/ency/article/003029.htm) (Alternative Names: "Vision impairment; Impaired vision; Blurred vision"; text uses "double vision", "floaters", "flashes"); [CDC — "Signs and Symptoms of Stroke"](https://www.cdc.gov/stroke/signs-symptoms/index.html) ("Sudden trouble seeing"); checked 2026-12-02 |
| upper-back-pain | None to drop. | "backache", "back pain between shoulder blades" (already close), "pain in the back with chest pain" (cross-link to heart attack warning) | [MedlinePlus — "Back Pain"](https://medlineplus.gov/backpain.html) ("Also called: Backache, Lumbago"); [CDC — "About Heart Attack Symptoms, Risk, and Recovery"](https://www.cdc.gov/heart-disease/about/heart-attack.html) ("Pain or discomfort in the jaw, neck, or back"); checked 2026-12-02 |
| leg-pain | Flag "sciatica": a diagnosis word; MedlinePlus "Leg pain" says "Sciatic nerve pain (radiating pain down the leg)". Keep as search alias. | "charley horse", "leg cramps", "muscle cramp", "shin splints" | [MedlinePlus Medical Encyclopedia — "Leg pain"](https://medlineplus.gov/ency/article/003182.htm) (Alternative Names: "Pain - leg; Aches - leg; Cramps - leg"; gives "charley horse" as another name for a muscle cramp; lists shin splints); checked 2026-12-02 |
| confusion | Flag "talking nonsense": no official US page uses it (**unverified**); US pages say "trouble speaking". Keep "confused", "disoriented". | "sudden confusion", "trouble speaking", "difficulty understanding speech", "altered mental status", "can't think clearly" | [MedlinePlus Medical Encyclopedia — "Confusion"](https://medlineplus.gov/ency/article/003205.htm) (Alternative Names: "Disorientation; Thinking - unclear; Thoughts - cloudy; Altered mental status - confusion"; says to call 911 if confusion comes on suddenly); [CDC — "Signs and Symptoms of Stroke"](https://www.cdc.gov/stroke/signs-symptoms/index.html) ("Sudden confusion, trouble speaking, or difficulty understanding speech"); checked 2026-12-02 |
| bloating | Flag "indigestion": MedlinePlus treats it as its own topic ("Also called: Dyspepsia, Upset stomach"); link to functional-dyspepsia rather than treat as a synonym of bloating. | "passing gas", "belching", "burping", "gas pain" | [MedlinePlus — "Gas"](https://medlineplus.gov/gas.html) ("Also called: Belch, Burp, Eructation, Flatulence, Flatus"; text "pass gas", "belching or burping", "pain and bloating caused by gas"); [MedlinePlus — "Indigestion"](https://medlineplus.gov/indigestion.html); checked 2026-12-02 |
| poor-sleep | None to drop. | "trouble staying asleep", "waking up too early" | [MedlinePlus — "Insomnia"](https://medlineplus.gov/insomnia.html) (text "trouble falling asleep", "staying asleep", "Waking up too early"; links titled "Can't sleep?"); checked 2026-12-02 |
| numbness | Keep "pins and needles": it is US usage too (MedlinePlus Alternative Names: "Pins and needles sensation"). "prickling feeling" does not appear on MedlinePlus (**unverified**); keep or drop at author's choice. | "hand falling asleep", "foot falling asleep", "sudden numbness on one side" | [MedlinePlus Medical Encyclopedia — "Numbness and tingling"](https://medlineplus.gov/ency/article/003206.htm) (Alternative Names: "Sensory loss; Paresthesias; Tingling and numbness; Loss of sensation; Pins and needles sensation"; text: hand or foot "falling asleep"); [CDC — "Signs and Symptoms of Stroke"](https://www.cdc.gov/stroke/signs-symptoms/index.html) ("Sudden numbness or weakness in the face, arm, or leg, especially on one side of the body"); checked 2026-12-02 |
| arm-hand-pain | None to drop. | "pain in one or both arms or shoulders", "shoulder pain" (cross-link) | [CDC — "About Heart Attack Symptoms, Risk, and Recovery"](https://www.cdc.gov/heart-disease/about/heart-attack.html) ("Pain or discomfort in one or both arms or shoulders"); checked 2026-12-02 |
| face-pain | None to drop. "TMJ" and "toothache" are common US search words (**unverified**); MedlinePlus "Face pain" uses "Temporomandibular joint dysfunction syndrome" and "Abscessed tooth" instead. | "sinus pain", "TMJ" (**unverified**), "toothache" (**unverified**), "jaw pain" (already present; CDC uses "jaw") | [MedlinePlus Medical Encyclopedia — "Face pain"](https://medlineplus.gov/ency/article/003027.htm) (no Alternative Names; causes include "sinus infection", "Temporomandibular joint dysfunction syndrome", abscessed tooth); [CDC — "About Heart Attack Symptoms, Risk, and Recovery"](https://www.cdc.gov/heart-disease/about/heart-attack.html) ("Pain or discomfort in the jaw, neck, or back"); checked 2026-12-02 |
| low-back-pain | None to drop. "pulled my back" and "threw my back out" are US idioms with no official source (**unverified**); keep. Do not add "lumbago": MedlinePlus lists it as a synonym but it is rarely used in everyday US speech (**unverified**). | "backache", "lower back strain" | [MedlinePlus — "Back Pain"](https://medlineplus.gov/backpain.html) ("Also called: Backache, Lumbago"); [MedlinePlus Medical Encyclopedia — "Low back pain - acute"](https://medlineplus.gov/ency/article/007425.htm); checked 2026-12-02 |
| cough | Drop "chesty cough": British usage. I could not confirm it from an NHS page (the [NHS — "Cough"](https://www.nhs.uk/conditions/cough/) page does not use the phrase), so the "British" label is **unverified**; no US official page uses it either. "yellow phlegm" is fine. | "productive cough", "coughing up mucus", "phlegm", "sputum"; "wet cough", "hacking cough", "chest congestion" (**unverified**, no official page found using them) | [MedlinePlus Medical Encyclopedia — "Cough"](https://medlineplus.gov/ency/article/003072.htm) ("Some coughs are dry. Others are productive." "A productive cough is one that brings up mucus." "Mucus is also called phlegm or sputum."); [MedlinePlus — "Cough"](https://medlineplus.gov/cough.html) (no "Also called"); checked 2026-12-02 |
| epigastric-pain | Drop "tummy ache": British and child register; MedlinePlus "Abdominal Pain" does not use "tummy" (UK label **unverified**). Keep "stomach pain", "stomach hurts", "belly ache", "pain below breastbone". | "stomachache", "bellyache", "upset stomach", "heartburn" (cross-link: "burning feeling just below or behind the breastbone"), "abdominal pain" | [MedlinePlus — "Abdominal Pain"](https://medlineplus.gov/abdominalpain.html) ("Also called: Bellyache"; resource titles "What to Do About Stomachaches", "Abdominal Pain (Stomach Pain), Long-Term"; "Some people call it the stomach"); [MedlinePlus Medical Encyclopedia — "Heartburn"](https://medlineplus.gov/ency/article/003114.htm) ("Heartburn is a painful burning feeling just below or behind the breastbone."); [MedlinePlus — "Indigestion"](https://medlineplus.gov/indigestion.html) ("Upset stomach"); checked 2026-12-02 |
| dizziness | Flag "head feels heavy and unsteady": reads as a translation; no official US page uses it (**unverified**). Flag "dizzy with blurred vision": a combination, not a search word. Keep "lightheaded", "woozy", "feeling dizzy". | "unsteady on my feet", "room is spinning" (vertigo), "light-headed or faint", "loss of balance" | [MedlinePlus — "Dizziness and Vertigo"](https://medlineplus.gov/dizzinessandvertigo.html) ("lightheaded, woozy or unsteady on your feet"; vertigo: "the room is spinning"; "lose your balance"); [CDC — "About Heart Attack Symptoms, Risk, and Recovery"](https://www.cdc.gov/heart-disease/about/heart-attack.html) ("Feeling weak, light-headed, or faint"); [CDC — "Signs and Symptoms of Stroke"](https://www.cdc.gov/stroke/signs-symptoms/index.html) ("Sudden trouble walking, dizziness, loss of balance, or lack of coordination"); checked 2026-12-02 |

Notes for the author:
- "pins and needles" and "throwing up" are US English as well as British; keep both.
- The display name "Stomach ache (upper abdominal pain)" is acceptable US English; MedlinePlus spells it as one word in its resource titles ("Stomachaches").
- Search frequency: no official US source (CDC, NIH, HHS) publishes search-term frequency. Any ranking of these words by how often they are searched is **unverified**.

## 8. Open questions for a clinician in the United States

Each question names the section where the evidence is.

### Readings

1. **Blood pressure, one typed reading.** The 2025 categories describe an average of 2 or more office readings on 2 or more occasions. Should the reading form classify one typed pair, and if so, which wording should it use? Options:
   - Use the office categories and label the result "this reading only".
   - Use the home equivalents from Table 7 (for example, home 135/85 corresponds to office 140/90).

   Should the form ask whether the reading was taken at home? (§2 blood-pressure)
2. **Low blood pressure.** NHLBI and AHA say "lower than 90/60" without saying whether that means both numbers or either one. Is "systolic < 90 **or** diastolic < 60" acceptable, and should a reading with no symptoms be labelled at all? (§2 blood-pressure)
3. **Severe hypertension.** The site's band runs from 160–179/100–109 up to the old Grade 3, which disappears. Confirm the US replacement:
   - "Severe" means above 180 and/or above 120 with no symptoms: retest after 1 minute and call your healthcare professional.
   - "Hypertensive emergency" is the same numbers with symptoms: call 911.

   The 2025 guideline says severe hypertension without organ damage is managed as an outpatient. Is "call your healthcare professional today" the right timeframe? (§2 blood-pressure)
4. **Orthostatic hypotension at home.** The US consensus measures after 5 minutes lying down and again 3 minutes after standing. The site's text measures from sitting at 1 and 3 minutes. Which home method should the site describe? (§2 blood-pressure)
5. **Body temperature bands.** US sources give one fever threshold (100.4°F / 38°C or higher) plus offsets by measuring site, not grades. The English overlay cannot drop a band. Choose one:
   - Merge the hyperpyrexia band (above 41°C / 105.8°F) into "105°F or higher, contact a provider right away".
   - Keep it as an editorial band.

   Also confirm the adult "slightly raised" band (oral above 99–99.5°F and below 100.4°F). Should infant guidance use 2 months (AAP "How to Take Your Child's Temperature") or 3 months (AAP "Fever Without Fear", MedlinePlus)? (§2 body-temperature)
6. **Home glucose readings against diagnostic bands.** ADA's bands are for laboratory plasma glucose and A1C. Should the site show a capillary meter or CGM reading against them at all? If so, with what caveat? Should A1C be its own band set? (§2 blood-glucose)
7. **Ketone action levels.** The site's blood ketone cutoffs (0.6, 1.5 and 3 mmol/L) are NHS-derived. US blood ketone meters report mmol/L, but no US action thresholds were confirmed, and US urine strips read small, moderate or large rather than "2+". What should the US text say? (§3.7, §4.13)
8. **Sleep apnea severity.** Confirm the US labels and the operator at 30: is severe ≥ 30 or > 30? (AASM scoring manual and ICSD-3 could not be opened.) (§2 sleep-breathing)
9. **Breathing rate.** MedlinePlus gives 12–18 on one page and 12–20 on another. Which should the site use? There is also no US source for a "slow" cutoff below 12. (§2 respiratory-rate)
10. **Heart rhythm.** Apple's "sinus rhythm" covers 50–100 bpm, but AHA's normal resting rate is 60–100. Is it acceptable to show both, each attributed to its source? (§2 heart-rhythm)
11. **Waist and BMI for Asian American readers.** The US has no separate BMI or waist categories for Asian Americans. The only US use of BMI ≥ 23 is as a diabetes-screening trigger. Should the site mention lower thresholds for Asian American readers, and on what US basis? (§2 body-weight, §5.3)

### Care routes and safety instructions

12. **Angina.** MedlinePlus gives two paths:
    - Default: call 911 if pain is not better 5 minutes after the first dose.
    - If your provider told you to: take up to 3 doses 5 minutes apart first.

    The Nitrostat label allows 3 tablets in 15 minutes. Is the first-dose rule the right default for a general reader? (§3.3, §4.1)
13. **Asthma.**
    - What should the site say for readers on SMART therapy (ICS-formoterol as reliever)?
    - Is there a US basis for the NHS "see a doctor within 2 days after an attack"? If not, what follow-up timing should the site give? (§3.8, §4.6)
14. **Pulmonary embolism.** No federal patient page gives disease-specific 911 wording. NHLBI says "call your provider right away". Confirm 911 for sudden shortness of breath or chest pain. (§3.1)
15. **Gallstones and cholecystitis.** The site keeps this as `emergency`, while NIDDK says to contact your doctor for a gallbladder attack. Should the US route split the two? Options:
    - A biliary colic attack goes to the PCP the same day.
    - Fever, jaundice, or pain lasting several hours goes to the ED. (§3.2)
16. **Soon conditions: when to go where.** For DVT, kidney stones, diverticulitis, pneumonia, cellulitis and suspected vertebral fracture, where should a reader go: the PCP the same day, urgent care with imaging, or the ED? For example, should suspected DVT always go to the ED if no same-day ultrasound is available? (§3.4, §3.6)
17. **Disease routes with no federal source.**
    - Mastitis: OB-GYN or delivering provider, plus a lactation consultant.
    - Shingles near the eye: an eye doctor the same day.
    - Trigeminal neuralgia: see a dentist first to rule out a tooth cause.

    Please confirm each. (§3.5, §3.6, §3.11)
18. **Physical therapy as first contact.** Is it acceptable for back, neck and joint conditions to name direct-access physical therapy beside the PCP, given that plans and Medicare may still require a referral for payment? (§1.8, §3.12, §3.13)

### Medicines and wording

19. **Cluster headache.**
    - Does the US label approve any triptan nasal spray for cluster headache?
    - Does home oxygen for cluster headache need a prescription? (§4.7)
20. **Pulmonary embolism treatment length.** Is "at least 3 months" of anticoagulant still the right patient-level statement for the US? (§4.11)
21. **Spelling and names.** The site uses British spellings and terms. Confirm the US display names:
    - "anemia", "hemorrhage", "disk", "paresthetica", "apnea"
    - "mono" instead of "glandular fever"
    - "diapers" instead of "nappies"
    - "oral rehydration solution" instead of "sachets" (§6, §7, §3.10)

---

Totals (helpers' tallies of cited fact lines, adjusted by the editor): about 444 sourced facts; 89 items marked **unverified**.
