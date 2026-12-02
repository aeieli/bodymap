# BodyMap French edition: France dossier

Prepared 2026-12-02 for the French edition of https://bodymap.safafish.com. Jurisdiction: **France** (metropolitan and overseas départements). Belgium, Switzerland and Canada are out of scope. Every fact below was checked on 2026-12-02 unless another date is given. MSD Manuals were not used.

**How to read the evidence marks**
- A source line gives URL, publisher and the page's own title. "Fetched" pages were loaded and read. **"Via search result"** means the page blocks automated fetching (ameli.fr returns HTTP 403 and a CAPTCHA; withings.com likewise) and the wording was read from the search engine's copy; open these in a browser before publishing.
- **unverified** means no official source was reached; the text says what was found instead.
- **clinician to confirm** marks a care-route detail that the official pages do not state; each is repeated in section 8.
- Helper research was used for medicines (section 4), screening (section 5), devices (in section 2) and patient pages (section 6). I re-checked the load-bearing items against the source pages (Natispray ANSM notice, Santé.fr asthma scheme, HAS cystitis risk factors, Apple feature availability for France, ANSM/Roche mg/dL notice, two Santé.fr pages). Their full working notes are beside this file: `fr-medicines-screening.md`, `fr-devices.md`, `fr-patient-pages.md`.
- Limits: the session's shared web-search quota ran out several times, so some items stayed unverified rather than being searched again.

## 1. How people get care in France

All facts in this section were checked on 2026-12-02.

### 1.1 First contact for a non-urgent problem

- **The médecin traitant is the first contact.** Every adult declares a *médecin traitant* (usually a general practitioner, *médecin généraliste*, but it can be a specialist). Service-Public calls it "votre premier interlocuteur pour votre santé". Its tasks include first-level care, coordinating follow-up, referring to specialists ("vous orienter dans le parcours de soins"), and prevention. Consulting a doctor outside this route, the *parcours de soins coordonnés*, is lawful but reimbursed less ("moins bien remboursé"). Source: Service-Public (DILA), "Médecin traitant et parcours de soins coordonnés", https://www.service-public.gouv.fr/particuliers/vosdroits/F163 (page verified 21 Aug 2026).
- **Exceptions to the reduced reimbursement:** the patient is under 16; the médecin traitant is absent (a replacement doctor counts); urgent care; being away from home; the médecin traitant retired or moved less than a year ago. Same source.
- The exact reimbursement rates inside and outside the route (commonly quoted as 70 % vs 30 %) are on ameli.fr, which blocks automated fetching. **Unverified** here; Service-Public F163 gives only "moins bien remboursé".
- **Soins non programmés** (care that is not life-threatening but needed within about 48 hours): the "premier réflexe" is to call the médecin traitant; if unavailable, another practice, a *centre de santé*, a *maison de santé pluriprofessionnelle (MSP)*, or a pharmacist; online booking and the Santé.fr directory help find one. Source: ARS Île-de-France, "Besoin de soins ou de consultation urgente : adoptez les bons réflexes en Île-de-France", https://www.iledefrance.ars.sante.fr/besoin-de-soins (dated 12 Nov 2026). This is a regional agency page; its general rules match the national services below, while its SOS Médecins number is Paris-only.

### 1.2 Going straight to a specialist (accès direct)

Service-Public F163 lists consultations that stay inside the coordinated route without a referral from the médecin traitant:

| Direct access | Conditions (Service-Public F163) |
|---|---|
| Gynécologue | Only if a médecin traitant has been declared. Scope listed by other sources: periodic gynaecological examinations and screening, contraception, pregnancy follow-up, IVG. |
| Ophtalmologue | Only if a médecin traitant has been declared. Scope commonly listed: prescription/renewal of glasses, glaucoma screening and follow-up (scope **unverified** on an official page; F163 gives the specialty only). |
| Stomatologue | Only if a médecin traitant has been declared. |
| Psychiatre | Under 26 only (16–25). |
| Chirurgien-dentiste | Direct. |
| Sage-femme | Direct. |
| IVG; organised breast cancer screening; appliance suppliers (e.g. opticien) | Direct. |

- **Masseur-kinésithérapeute (physiotherapist) without prescription:** allowed since 22 Aug 2023 when the physio works in a coordinated setting (équipe de soins primaires, centre de santé, MSP, health establishment), and in a CPTS only in 20 experimental départements until 31 Dec 2029. Limit: 8 sessions without a prior medical diagnosis; the physio sends an assessment to the médecin traitant and refers the patient to a doctor if there is no improvement. Source: Santé.fr (information from ARS PACA), "L'accès direct aux masseurs-kinésithérapeutes", https://www.sante.fr/lacces-direct-aux-masseurs-kinesitherapeutes (published 21 May 2026). The 20 départements are Aude, Deux-Sèvres, Côtes-d'Armor, Gers, Haute-Corse, Haut-Rhin, Isère, Loiret, Martinique, Mayotte, Meurthe-et-Moselle, Nord, La Réunion, Rhône, Seine-Maritime, Tarn, Var, Vendée, Yonne, Yvelines.
- **All other specialists** (cardiologue, pneumologue, rhumatologue, gastro-entérologue, neurologue, etc.): referral by the médecin traitant ("médecin correspondant, à la demande de votre médecin traitant") for full reimbursement. A reader may book directly but is reimbursed less. Source: F163.
- **Chronic pain clinics** (*structures spécialisées douleur chronique, SDC*: consultations and centres): no self-referral. "Vous ne pouvez pas les contacter directement." The médecin traitant or a specialist refers. They treat pain lasting beyond 3 months, not acute pain. Source: Santé.fr (content by Centre National de Ressources de lutte contre la Douleur), "Les structures de prise en charge de la douleur chronique (SDC)", https://www.sante.fr/node/6344601 (published 6 Sep 2022).

### 1.3 Same-day, out-of-hours and emergency options

| Number / service | Scope | Source |
|---|---|---|
| **15 (SAMU)** | Medical emergencies, 24/7, free. Also the entry point of the *Service d'accès aux soins (SAS)*: when the médecin traitant cannot be reached, a regulating doctor (*médecin régulateur*) decides the next step: urgent consultation within 24–48 h, *maison médicale de garde*, home visit, ambulance or emergency department. "Le 15 n'est pas réservé qu'aux urgences vitales." Call 15 when in doubt about severity. If someone is unconscious or not breathing, call 15. | Service-Public, "Quels sont les numéros en cas d'urgence (Samu, pompiers...) et les numéros d'écoute ?", https://www.service-public.gouv.fr/particuliers/vosdroits/F33954 (verified 25 Aug 2026); ARS Île-de-France page above |
| **112** | European emergency number, usable across the EU, 24/7, free, from any phone; callers are routed to the right service. | F33954 |
| **18** | Fire brigade (sapeurs-pompiers): fires, road accidents, people in danger. | F33954 |
| **114** | Emergency number for deaf, hard-of-hearing, deafblind and aphasic people, by app, website, SMS, video or chat, 24/7. | F33954 |
| **116 117** | On-call general practitioner (*médecin de garde*) during *permanence des soins*: evenings from 20:00, Saturday from noon, Sundays and public holidays. Not for emergencies (use 15). **Not available in every region**: launched 2017 in three pilot regions; each ARS chooses the local number, and where 116 117 is not active, 15 handles out-of-hours GP requests. The current national coverage is **unverified**: Service-Public F33954 cites only its legal creation; Santé.fr's 2019 page describes three regions. | Santé.fr (France Assos Santé), "Permanence des soins : comment accéder aux soins en dehors des horaires classiques ?", https://www.sante.fr/node/771729 (published 12 Aug 2019) |
| **Maison médicale de garde (MMG)** | GP clinic open evenings, weekends and public holidays. In Île-de-France it is not walk-in: call 15 first. | ARS Île-de-France page above |
| **Emergency department (*urgences*)** | For serious situations; Service-Public says a person who can travel may go to the nearest emergency department. Since 2022 a *Forfait Patient Urgences* (EUR 19.61) applies to a visit without hospital admission. ARS IdF advises not using it for problems general medicine can handle. | F33954; ARS Île-de-France page |
| **Pharmacie de garde** | Duty pharmacy at night, weekends and holidays. Santé.fr cites 3237 (paid number, also online). Service-Public suggests the town hall's list. | Santé.fr node/771729; F33954 |
| **Dental emergencies** | Dentists cover Sundays and public holidays, not nights. | Santé.fr node/771729 |
| **SOS Médecins** | A private doctors' association doing home visits in many towns; no national official page found. **Unverified** nationally; ARS IdF lists its Paris number. | ARS Île-de-France page |
| **Téléconsultation** | Suitable for minor problems (e.g. an urgent prescription renewal, a mild urinary infection), not for chest pain or breathing difficulty (call 15). | ARS Île-de-France page |

There is **no separate nurse or medical advice line** like the UK's 111. The 15 (with its SAS regulating doctor) is the advice route when the reader cannot reach their own doctor; 116 117 serves the same purpose out of hours where it exists. Since 1 Oct 2024 emergency services may call back from 0 800 112 112, which does not take incoming emergency calls (Service-Public, "Le 0 800 112 112 : un numéro qui vous rappelle en cas d'urgence", https://www.service-public.gouv.fr/particuliers/actualites/A17758, published 16 Oct 2024).

**What to change in the current French copy:** `ui/fr/finder.ts` and `ui/fr/site.ts` say "15 ou 112 en France". That is correct. Add 114 for deaf and hard-of-hearing readers, and add a non-emergency route ("votre médecin traitant ; s'il est injoignable, le 15 vous orientera ; le soir et le week-end, le 116 117 là où il est en service").

### 1.4 The pharmacist

- **Antibiotics without prescription after a rapid test (TROD)** since the decree of 17 June 2024: for a sore throat (*angine*) from age 10 when symptoms justify the test, and for simple cystitis in women aged 16 to 65. Excluded: pregnancy confirmed or not ruled out, immunodeficiency, insufficient medical information (e.g. language difficulty). A negative throat test does not give an antibiotic. The pharmacist must have completed training. Source: Service-Public, "Dans quels cas un pharmacien peut-il délivrer un antibiotique sans ordonnance ?", https://www.service-public.gouv.fr/particuliers/vosdroits/F37682 (verified 5 Feb 2026).
- **Vaccination:** trained pharmacists may prescribe and administer the vaccines of the official vaccination calendar from age 11 (COVID-19 from age 5), with parental consent for minors; not live vaccines for immunocompromised people. Source: Conseil national de l'Ordre des pharmaciens, "Se faire accompagner dans son suivi vaccinal", https://www.ordre.pharmacien.fr/je-suis/patient-grand-public/ma-sante/se-faire-accompagner-dans-son-suivi-vaccinal (updated 27 Jan 2026).
- **Advice and orientation** when the doctor is unavailable (ARS Île-de-France page above). Since 2020 paracetamol, ibuprofen and aspirin are kept behind the counter; see section 4.

### 1.5 BodyMap's 23 departments in France

Specialty names follow the official list of medical specialist diplomas (DES): Arrêté du 21 avril 2017 relatif aux connaissances, aux compétences et aux maquettes de formation des diplômes d'études spécialisées et fixant la liste de ces diplômes…, Annexe I, https://www.legifrance.gouv.fr/loda/id/JORFTEXT000034502881. The access column applies Service-Public F163 (above). "Via MT" means referral by the médecin traitant, required for full reimbursement but not for booking.

| id | French name for the page | DES / official name | Direct access? | Usual route |
|---|---|---|---|---|
| emergency | Urgences (service d'accueil des urgences) | médecine d'urgence | Yes | 15 or 112 first when life-threatening; self-presentation possible for serious problems if able to travel |
| fever-clinic | **No equivalent.** Use "médecin traitant" or "15 / 116 117 hors heures" | none | n/a | Remove from French records; the cold, tonsillitis and pneumonia routes go to the médecin traitant |
| general-practice | Médecin traitant / médecin généraliste | médecine générale | Yes (first contact) | Direct |
| cardiology | Cardiologue (cardiologie) | médecine cardiovasculaire | No | Via MT; via emergency department after 15 for acute events |
| respiratory | Pneumologue (pneumologie) | pneumologie | No | Via MT |
| gastroenterology | Gastro-entérologue (hépato-gastro-entérologie) | hépato-gastro-entérologie | No | Via MT |
| neurology | Neurologue (neurologie) | neurologie | No | Via MT; stroke via 15 to a hospital stroke unit |
| endocrinology | Endocrinologue (endocrinologie-diabétologie-nutrition) | endocrinologie-diabétologie-nutrition | No | Via MT; most type 2 diabetes is followed by the médecin traitant |
| nephrology | Néphrologue (néphrologie) | néphrologie | No | Via MT |
| hematology | Hématologue (hématologie) | hématologie | No | Via MT |
| rheumatology | Rhumatologue (rhumatologie) | rhumatologie | No | Via MT. In France the rhumatologue, not the orthopaedic surgeon, is the medical specialist for back pain, osteoarthritis, tendinopathy and gout (**clinician to confirm**, see section 8) |
| general-surgery | Chirurgien viscéral et digestif | chirurgie viscérale et digestive | No | Via MT, or via emergency department |
| hepatobiliary-surgery | Chirurgie viscérale et digestive (hépato-biliaire) | no separate DES: part of chirurgie viscérale et digestive | No | Via emergency department or MT |
| vascular-surgery | Chirurgien vasculaire; for DVT, the **médecin vasculaire** (angiologue) does the Doppler ultrasound | chirurgie vasculaire; médecine vasculaire | No | DVT: MT then médecin vasculaire the same day; aortic dissection: 15, then cardiac or vascular surgery (chirurgie thoracique et cardiovasculaire for type A) |
| urology | Urologue (urologie) | urologie | No | Via MT; emergency for torsion and complicated renal colic |
| orthopedics | Chirurgien orthopédiste (chirurgie orthopédique et traumatologique) | chirurgie orthopédique et traumatologique | No | Via MT, usually after medical treatment and physiotherapy fail |
| spine-surgery | Chirurgien du rachis (orthopédiste ou neurochirurgien) | no separate DES: chirurgie orthopédique et traumatologique or neurochirurgie | No | Via MT or rhumatologue |
| pain-management | Structure douleur chronique (consultation ou centre d'évaluation et de traitement de la douleur) | no DES: labelled structures | **No: referral required** ("Vous ne pouvez pas les contacter directement") | MT or specialist letter; pain over 3 months only |
| rehabilitation | Médecin MPR (médecine physique et de réadaptation) and **masseur-kinésithérapeute** | médecine physique et de réadaptation | MPR: no. Kiné: on prescription, or direct in coordinated settings (8 sessions) | MT prescribes kinésithérapie |
| dermatology | Dermatologue (dermatologie et vénéréologie) | dermatologie et vénéréologie | No | Via MT |
| gynecology | Gynécologue (gynécologie médicale / gynécologie obstétrique); **sage-femme** | gynécologie médicale; gynécologie obstétrique | Yes, for periodic exams, screening, contraception, pregnancy; sage-femme direct | Direct or MT |
| ophthalmology | Ophtalmologue (ophtalmologie) | ophtalmologie | Yes (glasses, glaucoma); otherwise via MT | Acute eye pain with vision loss: 15 / emergency |
| ent | ORL (oto-rhino-laryngologie et chirurgie cervico-faciale) | oto-rhino-laryngologie - chirurgie cervico-faciale | No | Via MT |

Department ids with **no local equivalent**: `fever-clinic` (none of the official pages on first contact, out-of-hours care or emergency numbers checked here names a fever clinic or any fever-specific entry point; the reader goes to the médecin traitant, the pharmacist or the 15). `hepatobiliary-surgery` and `spine-surgery` are subspecialties, not separate entry points; show them as "chirurgie viscérale et digestive" and "chirurgie du rachis (orthopédie ou neurochirurgie)". Professions missing from the registry that a French reader uses as first or second contact: **pharmacien**, **masseur-kinésithérapeute**, **sage-femme**, **chirurgien-dentiste**, **médecin vasculaire**.

## 2. Body readings

All facts checked 2026-12-02. "Via search result" means the official page blocks automated fetching (ameli.fr returns HTTP 403) and the text was read from the search engine's copy of that page; re-read these pages in a browser before publishing.

Device-availability facts in this section come from a helper's check, which I re-verified for the two load-bearing items (Apple's availability page lists France with no footnote for ECG, irregular rhythm, AFib History, Blood Oxygen, hypertension and sleep apnoea notifications; the ANSM/Roche notice confirms mg/dL meters). Full device notes: `fr-devices.md` beside this file.

### 2.1 Blood pressure (pression artérielle / tension)

**Guidelines that apply in France**
1. HAS with the Société Française d'Hypertension Artérielle (SFHTA), "Prise en charge de l'hypertension artérielle de l'adulte", recommandation de bonne pratique, fiche mémo validated 7 Sep 2016, online 27 Oct 2016. Page: https://www.has-sante.fr/jcms/c_2059286/fr/prise-en-charge-de-l-hypertension-arterielle-de-l-adulte ; fiche mémo PDF: https://www.has-sante.fr/upload/docs/application/pdf/2016-10/fiche_memo_hta__mel.pdf. This is the national guideline; it defines hypertension, home thresholds and severe hypertension but **does not define normal / high-normal / grade bands**.
2. European Society of Cardiology, "2024 ESC Guidelines for the management of elevated blood pressure and hypertension", Eur Heart J 2024;45(38):3912–4018, https://academic.oup.com/eurheartj/article/45/38/3912/7741010. Used by French cardiologists for the categories below 140/90. Whether the SFHTA has formally adopted the 2024 categories is **unverified** (section 8).

**Units:** mmHg on every home monitor and report. No secondary unit.

**Bands to use for France** (office or standardised measurement unless stated):

| Label (fr) | Rule | Source | What to do |
|---|---|---|---|
| Hypotension (no national threshold) | **unverified**: no HAS or ameli threshold for low BP was confirmed. The current "< 90 or < 60" comes from the AHA. Keep as symptom-led advice. | — | Symptoms (malaise, vertiges): see the MT |
| Pression artérielle non élevée | systolic < 120 **and** diastolic < 70 | ESC 2024 Table 5 | — |
| Pression artérielle élevée | systolic 120–139 **or** diastolic 70–89 (formally 120/70 to < 140/90), when not hypertension | ESC 2024 Table 5 | Lifestyle; recheck; discuss risk with MT |
| Hypertension artérielle (HTA) | systolic ≥ 140 **or** diastolic ≥ 90, persistent; HAS: "PA ≥ 140/90 mmHg mesurée en consultation et persistant dans le temps" | HAS 2016; ESC 2024 | Confirm by home measurement (automesure) or 24-h ambulatory measurement (MAPA) before treatment |
| HTA sévère | HAS: "PAS > 180 ou PAD > 110 mmHg" (treatment started without delay). ESC: at ≥ 180/110 "assessment for hypertensive emergency is recommended" | HAS fiche mémo p. 3 (as a reason for specialist advice) and p. 6; ESC 2024 §5.3.2 | See a doctor the same day; with symptoms, 15 |
| Urgence hypertensive | High BP **with** acute organ damage symptoms (chest pain, breathlessness, neurological signs, vision change). Excluded from the HAS fiche mémo scope; no French numeric definition confirmed (**unverified**) | HAS fiche mémo (scope statement) | **15** |

Note that ESC 2024 lowers the diastolic boundary of the lowest band to 70, not 80. The Chinese "high-normal 120–139/80–89" and Grades 1–3 should not be used in France. HAS gives no grades; ESC 2024 has no grades either.

**Classification rule to code (France):** inputs are one systolic and one diastolic value from a standardised seated measurement.
1. If systolic ≥ 140 **or** diastolic ≥ 90 → "Hypertension artérielle" (a single reading suggests it; it needs confirmation by repeated measurement or automesure). Within this, if systolic > 180 **or** diastolic > 110 → "HTA sévère" (HAS uses strict `>`; ESC uses `≥ 180/110` as the trigger for emergency assessment; recommend `≥` for the safety message and `>` for the HAS label, see section 8).
2. Else if systolic ≥ 120 **or** diastolic ≥ 70 → "Pression artérielle élevée".
3. Else → "Pression artérielle non élevée".
A mixed pair takes the **higher** category (ESC defines each category with "or"). The emergency band must never be inferred from numbers alone; it requires symptoms. Home average thresholds differ: hypertension at a home mean ≥ 135/85 (HAS: "PAS ≥ 135 mmHg ou PAD ≥ 85 mmHg"; ESC: home elevated 120/70 to < 135/85). If the site classifies home readings, use the home column: ≥ 135 or ≥ 85 → hypertension; ≥ 120 or ≥ 70 → élevée; else non élevée.

**Measurement technique that differs from the current text:**
- HAS home protocol, the **"règle des 3"**: 3 readings in the morning (before breakfast and medication) and 3 in the evening (before bed), a few minutes apart, on 3 consecutive days, seated, forearm on the table. The current text gives China's 2 readings and a 5–7 day series. ESC 2024 instead: 2 readings 1–2 min apart, morning and evening, 3 to 7 days. Prefer HAS for France.
- Rest 3–5 minutes before an office reading (HAS); measure both arms the first time and use the higher arm; > 20 mmHg arm difference needs investigation.
- Orthostatic hypotension (HAS): fall in systolic ≥ 20 mmHg and/or diastolic ≥ 10 mmHg within 3 minutes of standing, checked at 1 and 3 minutes.
- Treatment target (HAS): office systolic 130–139 and diastolic < 90 at 6 months, confirmed by home readings < 135/85; age 80+: systolic < 150 without orthostatic hypotension. ESC 2024 target: 120–129 systolic for most treated patients. Replace the Chinese target note.
- Device: "un appareil au bras, électronique et validé" (HAS). HAS points to the ANSM list of validated home monitors; that list is dated (helper found versions from 2012; **unverified** whether maintained). SFHTA (French translation of ESH 2021 measurement guideline, https://sfhta.eu/wp-content/uploads/2021/12/Guidelines-mesure-PA-traduites-Fr-23-11-2021-1.pdf) points to STRIDE BP and says wrist monitors "ne sont généralement pas recommandés".

**Devices in France**
| Current row | France | Source |
|---|---|---|
| Upper-arm electronic monitor | Yes; recommended by HAS | HAS fiche mémo |
| HUAWEI WATCH D2 | Sold in France (French product page), CE-certified as a medical device under Regulation (EU) 2017/745 for BP and 24-h ambulatory BP; 18+, wrist 13.0–21.0 cm; "ne sera disponible que sur certains marchés européens". Replace the Guangdong registration with the CE statement. Newer **WATCH D3** (CE class IIa) also sold. | Huawei France, "HUAWEI WATCH D2 - HUAWEI France", https://consumer.huawei.com/fr/wearables/watch-d2/ ; "HUAWEI WATCH D3 - HUAWEI France", https://consumer.huawei.com/fr/wearables/watch-d3/ |
| Samsung Galaxy Watch BP | Available in France; CE class IIa; needs a Samsung Galaxy phone on Android 12+, cuff calibration every 28 days; age 22+; not for arrhythmia, heart failure, diabetes or anticoagulants. | Samsung France, "Samsung Health Monitor", https://www.samsung.com/fr/apps/samsung-health-monitor/ |
| Apple Watch hypertension notifications ("Notifications d'hypertension") | **Available in France** (listed, no footnote). The current note "not available in mainland China" must be replaced. | Apple, "watchOS Feature Availability", https://www.apple.com/watchos/feature-availability/ ; Apple FR support, https://support.apple.com/fr-fr/117296 |
| Missing local device | Withings BPM Connect / BPM Core (upper-arm, French manufacturer; Core adds ECG) | Withings (via search result; withings.com blocks fetches) — **unverified** by fetch |

### 2.2 Heart rate (fréquence cardiaque)

- **Guideline:** no French national guideline defines resting heart-rate bands for the public. **Unverified**/none found. The 60–100 bpm range is general physiology; keep it with a neutral source and say no French authority sets public bands.
- **Unit:** bpm ("battements par minute", "bpm" on devices).
- **Devices:** Apple Watch high/low heart-rate notifications ("Fréquence cardiaque élevée / faible"): no country restriction on the FR support page, https://support.apple.com/fr-fr/120276 ("Notifications de santé cardiovasculaire sur votre Apple Watch"). Pulse oximeters: sold. No change.

### 2.3 Heart rhythm (rythme cardiaque, fibrillation atriale)

- **Guideline:** the bands are device result categories plus emergency advice; no French band guideline. French terms: "fibrillation atriale" (medical term used by HAS) and "fibrillation auriculaire" (Apple FR result label).
- **Devices in France:** Apple ECG app ("app ECG"), irregular rhythm notifications ("Notifications d'arythmie"), AFib History ("Historique de FA"): all **available in France** (Apple availability page). Apple FR result labels: "rythme sinusal", "fibrillation auriculaire", "fréquence cardiaque faible ou élevée", "résultat peu concluant", "mauvais enregistrement" (Apple FR, "Enregistrement d'un ECG à l'aide de l'app ECG sur l'Apple Watch", https://support.apple.com/fr-fr/120278). Replace "available in mainland China" notes with France.
- **Missing local devices:** Samsung ECG (France, CE class IIa, same Samsung page); Withings ScanWatch 2 (ECG, CE class IIa; helper via Withings press PDF); Withings BPM Core (ECG).
- **Action:** emergency symptoms → 15 (not "emergency services").

### 2.4 Blood oxygen (SpO2, saturation)

- **Sources:** Santé.fr, "Saturométrie", https://www.sante.fr/saturometrie (7 Nov 2019): "Sa valeur normale est de 96 % et ne doit pas descendre en dessous de 90 %." HAS, "Covid-19 : quel suivi pour les patients Covid+ en ambulatoire ?", https://www.has-sante.fr/jcms/p_3261052/fr/covid-19-quel-suivi-pour-les-patients-covid-en-ambulatoire (13 Apr 2021): normal at rest "supérieure à 96 %"; call 15 if "inférieure à 95 %" or breathlessness, sweating, malaise. This is Covid-specific.
- **No general French band guideline** exists for home oximetry. The current MedlinePlus bands (≤ 88 now, 89–92 contact doctor) are stricter than the HAS Covid rule (< 95 % → 15). Decision for section 8.
- **Unit:** % (SpO2).
- **Devices:** Apple Blood Oxygen app ("app Oxygène sanguin") available in France; the US part-number restriction (LW/A, LS/A) does not apply to French watches (Apple availability page). ANSM advice on oximeter accuracy on darker skin: **unverified**, none found.

### 2.5 Body temperature (température, fièvre)

- **Source:** ameli, "Comment bien prendre la température ?", https://www.ameli.fr/assure/sante/bons-gestes/soins/prendre-temperature (via search result). Fever is a rise of internal temperature above 38 °C at rest in a temperate environment, the reference being the rectal reading. Its table (search copy): rectal normal 36.6–38 °C, fever above 38 °C; oral 35.5–37.5 °C, fever above 37.5 °C; axillary least reliable. Route: rectal under 2 years; oral first choice from 5 years including adults; axillary last. The exact axillary and tympanic rows are **unverified** (search copy garbled).
- Santé.fr, "Fièvre de l'adulte", 12/08/2026, https://www.sante.fr/fievre-de-ladulte (fetched): "On parle en général de fièvre lorsque la température interne du corps dépasse 38°C"; urgent consultation with severe headache, stiff neck, vomiting, chest or abdominal pain, violent chills or behaviour change, or after a stay in a malaria area; consult if fever lasts beyond 48 hours without improvement.
- **Bands for France:** French official pages do not use the Chinese low-grade / moderate / high / hyperpyrexia grades. Use: normal; fièvre (> 38 °C rectal or tympanic, > 37.5 °C oral or axillary per the ameli table); hypothermia (ameli page "L'hypothermie, un refroidissement parfois dangereux", https://www.ameli.fr/assure/sante/themes/froid-pathologies-sante/hypothermie, threshold **unverified**; NHS < 35 °C is the current source).
- Paracetamol is preferred for an uncomfortable fever; ameli warns ibuprofen and ketoprofen can mask symptoms (via search result, ameli fever pages). See section 4.
- **Unit:** °C only.
- **Devices:** mercury medical thermometers are banned for sale in the EU since 3 April 2009 (Directive 2007/51/CE, EUR-Lex, https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:32007L0051); France banned them earlier (arrêté of 24 Dec 1998 per Wikipédia; **unverified** on Légifrance). Electronic, infrared forehead and ear thermometers are common (**unverified** from an official source). Apple wrist temperature and Vitals ("app Signes vitaux"): available worldwide.

### 2.6 Blood glucose (glycémie)

- **Units:** French doctors, ameli and Santé publique France write **g/L** with mmol/L in brackets (e.g. "1,26 g/l (7 mmol/l)"). Home meters and CGMs sold in France display **mg/dL** (ANSM/Roche safety notice, "Avis de sécurité – À l'attention des Patients", May 2024, https://ansm.sante.fr/uploads/2024/05/24/20240524-rlp-accucheck-roche-diabetes-care-courrier-patients-3.pdf: meters "configurés de manière incorrecte dont les résultats apparaissent en mmol/L alors que l'unité … indique une unité en mg/dl"). Show g/L primary, mg/dL for meter readings, mmol/L secondary. 1 g/L = 100 mg/dL = 5.55 mmol/L. Lab reports printing g/L with mmol/L: **unverified** from an official source. Decimal comma.
- **Diagnostic bands** (Santé publique France, "Diabète : la maladie", https://www.santepubliquefrance.fr/diabete/la-maladie, updated 12 Nov 2026; fasting venous plasma, ≥ 8 h fasting):
  | Label (fr) | Range |
  |---|---|
  | Glycémie à jeun normale | < 1,10 g/L (< 6,1 mmol/L) |
  | Prédiabète (hyperglycémie modérée à jeun) | "comprise entre 1,10 g/l (6,1 mmol/l) et 1,26 g/l (7,0 mmol/l)"; ameli: 1,10–1,25 g/L |
  | Diabète | fasting ≥ 1,26 g/L (7 mmol/L) on two occasions (SPF writes "supérieur à"; ameli writes "égale ou supérieure à 1,26 g/l (ou 7 mmol/l)", via search result, "Symptômes et diagnostic du diabète", https://www.ameli.fr/assure/sante/themes/diabete-adulte/diabete-symptomes-evolution/diagnostic-diabete); or one venous glucose > 2 g/L (11,1 mmol/L) with typical symptoms |
- **HbA1c:** "cette méthode n'est pas recommandée en France pour poser un diagnostic" (Santé publique France page above). **The current note "HbA1c ≥ 6.5 % can diagnose diabetes" conflicts with French advice.** The oral glucose tolerance test (2-hour value) is not part of the SPF/ameli adult definition; keep IGT only as a note if at all (**clinician to confirm**).
- **Hypoglycaemia (person with diabetes):** below 0,70 g/L → take 15 g of sugar (3 sugar lumps, a glass of fruit juice or half a can of non-diet soda), rest 15 min, recheck, repeat if still low. ameli, "Diabète : hypoglycémie, hyperglycémie et acidocétose", https://www.ameli.fr/assure/sante/themes/diabete-adulte/diabete-symptomes-evolution/acido-cetose-hypoglycemie-hyperglycemie (via search result). Levels 1/2/3 (< 0,70 and ≥ 0,54 g/L; < 0,54 g/L; severe needing help) follow the international classification; a French society source for the three levels is **unverified**.
- **Devices:** finger-prick meters (mg/dL); CGMs sold in France: FreeStyle Libre 2 Plus, 3 Plus, Select (Abbott FR, https://www.freestyle.abbott/fr-fr/) and Dexcom ONE+, G7 (Dexcom FR, https://www.dexcom.com/fr-fr). Reimbursement conditions: **unverified**. Smartwatch glucose: no ANSM warning found (**unverified**); the FDA 21 Feb 2024 warning stands as the cited source.

### 2.7 Respiratory rate (fréquence respiratoire)

- No French public guideline for adult resting bands found (**unverified**/none). Keep the physiology with a neutral source. Unit: "respirations par minute" (cycles/min). Apple Vitals respiratory rate available worldwide. Emergency action: 15.

### 2.8 Heart rate variability (variabilité de la fréquence cardiaque, VFC)

- No population cutoffs in any French source; keep "compare with your own baseline". Unit: ms. Apple Vitals HRV: worldwide (helper; Apple FR, "Suivez vos signes vitaux nocturnes et diurnes avec l'Apple Watch", https://support.apple.com/fr-fr/120142). Withings ScanWatch 2 also reports HRV (via search result).

### 2.9 Sleep breathing (apnées du sommeil, SAHOS)

- **Unit:** IAH (indice d'apnées-hypopnées), events per hour.
- **Bands:** the French severity grades (léger 5–15, modéré 15–30, sévère ≥ 30, combined with daytime sleepiness) are in the SPLF 2010 clinical practice recommendations; **unverified** here (search budget exhausted; the SPLF document was not reached). HAS, "Évaluation clinique et économique des dispositifs médicaux et prestations associées pour prise en charge du SAHOS" (validated July 2014), https://www.has-sante.fr/jcms/c_1761818/fr/... , states that severity rests on two components, daytime sleepiness and IAH, and that PPC (CPAP) is indicated above IAH 30; below 30, PPC if severe cardiovascular comorbidity, otherwise a mandibular advancement device first. The current MSD-based bands must be replaced by an SPLF/HAS source.
- **Tests:** HAS 2024 obesity guide: screening "le plus fréquemment par polygraphie ventilatoire" if BMI ≥ 30 with suggestive signs, or BMI ≥ 35 even without (HAS, Guide du parcours de soins surpoids et obésité de l'adulte, PDF https://www.has-sante.fr/upload/docs/application/pdf/2023-02/guide._parcours_surpoids-obesite_de_ladulte.pdf). Polysomnographie and polygraphie are ordered by a doctor; who orders and reimbursement thresholds for CPAP: **unverified**.
- **Devices:** Apple sleep apnoea notifications ("Notifications d'apnée du sommeil") available in France (Apple FR, https://support.apple.com/fr-fr/120031). Missing local device: Withings Sleep Analyzer (under-mattress, CE-medical sleep apnoea detection, EU only; Withings press release 28 Apr 2020, https://media.withings.com/press/press-releases/sleep-analyzer/sleep-analyzer_pr_fr.pdf).

### 2.10 Body weight and BMI (poids, IMC)

- **Guideline:** HAS, "Guide du parcours de soins : surpoids et obésité de l'adulte", validated 11 Jan 2023, updated Feb 2024 (page updated 27 Nov 2024), https://www.has-sante.fr/jcms/p_3408871/fr/guide-du-parcours-de-soins-surpoids-et-obesite-chez-l-adulte ; guide PDF above, Encadré 2.
- **Unit:** kg; IMC in kg/m²; tour de taille in cm.
- **Bands (Encadré 2, "seuils internationaux"):**
  | Label (fr) | Range |
  |---|---|
  | Maigreur | IMC < 18,5 |
  | Corpulence normale | 18,5–24,9 |
  | Surpoids | 25–29,9 |
  | Obésité classe I (modérée) | 30–34,9 |
  | Obésité classe II (sévère) | 35–39,9 |
  | Obésité classe III (massive) | ≥ 40 |
  Asian people: overweight at IMC 23–27,5 (guide; the synthesis says 23–27) and obesity from 28. **The Chinese bands (24 / 28) must be replaced.**
- **Waist:** "Un risque pour la santé est présent si la mesure du tour de taille est ≥ 94 cm chez l'homme et ≥ 80 cm chez la femme (en dehors d'une grossesse)." Weight-loss goal mentions ≤ 88 cm (women) and 102 cm (men). Measure "à mi-distance entre le bord inférieur de la dernière côte palpable et le sommet de la crête iliaque, avec un mètre ruban placé à l'horizontale, à la fin d'une expiration normale, bras le long du corps" (synthesis PDF, https://www.has-sante.fr/upload/docs/application/pdf/2023-02/synthese._parcours_surpoids-obesite_de_ladulte.pdf).
- **Older adults:** HAS gives no separate BMI band like China's WS/T 868 22.0–26.9; it notes a BMI ≥ 30 does not exclude undernutrition (dénutrition), especially in older people. Remove the Chinese 80+ note.
- BMI and waist should be measured at least yearly by the MT (HAS synthesis).
- **Devices:** scale and tape measure. No change.

## 3. Care route per disease

The urgency is the one the site already gives. Routes apply section 1. Abbreviations: **MT** = médecin traitant (or, if unreachable, another GP, a centre de santé or MSP); **15** = SAMU (the SAS regulating doctor when the MT cannot be reached; 116 117 out of hours where active). Sources for the route rules, all checked 2026-12-02: Service-Public F163 (parcours de soins and direct access), F33954 (emergency numbers), F37682 (pharmacist TROD), Santé.fr pages on kinésithérapie direct access and on chronic pain structures, and ARS Île-de-France "Besoin de soins…", all cited in section 1. Where this section names a hospital unit or a specialist sequence that those pages do not state, it is marked **clinician to confirm** and repeated in section 8.

### Group E1: emergency, call 15 (or 112), do not drive yourself

| Disease | After the emergency department | Current site departments → French |
|---|---|---|
| myocardial-infarction | Cardiologie (hospital, interventional cardiology). Then cardiologue follow-up by referral and cardiac rehabilitation (réadaptation cardiaque). | emergency, cardiology → Urgences / 15; Cardiologie |
| aortic-dissection | Cardiac surgery (chirurgie thoracique et cardiovasculaire) or chirurgie vasculaire, depending on type (**clinician to confirm**). | emergency, vascular-surgery → Urgences / 15; Chirurgie cardiaque ou vasculaire |
| stroke | Santé.fr: "il faut immédiatement appeler le Samu (15, 112) qui orientera vers la structure adaptée"; do not wait for your own doctor and do not go to the emergency department by yourself (Santé.fr, "Accident vasculaire cérébral (AVC)", 13/08/2026, https://www.sante.fr/accident-vasculaire-cerebral-avc-3). Then a hospital stroke unit (*unité neurovasculaire, UNV*; **clinician to confirm** the wording), neurologie. Call 15 even if symptoms have gone. | emergency, neurology |
| subarachnoid-haemorrhage | Neurochirurgie / neuroradiologie interventionnelle in a specialised centre (**clinician to confirm**). The site lists neurology only. | emergency, neurology → add Neurochirurgie |
| pulmonary-embolism | Pneumologie or médecine vasculaire / cardiologie follow-up (**clinician to confirm**). | emergency, respiratory |
| acute-angle-closure-glaucoma | Ophtalmologie (hospital eye emergency). 15 or the emergency department; the ophthalmologist's direct-access rule does not matter here. | emergency, ophthalmology |
| appendicitis | Chirurgie viscérale et digestive. | emergency, general-surgery |
| gallstones-cholecystitis | Chirurgie viscérale et digestive; hépato-gastro-entérologie. Uncomplicated biliary colic between attacks: MT, then surgeon by referral. | emergency, hepatobiliary-surgery, gastroenterology → merge the two surgery ids |
| acute-pancreatitis | Hépato-gastro-entérologie; chirurgie viscérale if complications. | emergency, gastroenterology, hepatobiliary-surgery |
| ruptured-spleen | Chirurgie viscérale et digestive. Usually after trauma: 15. | emergency, general-surgery |
| testicular-torsion | Urologie (or paediatric surgery for children). 15 or emergency department at once; ameli: "Une intervention chirurgicale dans les 6 heures suivant la torsion est indispensable" (ameli, "Torsion du testicule", https://www.ameli.fr/assure/sante/urgence/pathologies/torsion-testicule, via search result). | emergency, urology |

### Group S1: "soon", contact the MT the same day; 15 if red flags or the MT is unreachable

| Disease | First contact and timing | Specialist that may follow, and how |
|---|---|---|
| angina | MT promptly for new or changing exertional chest pain. Chest pain at rest, lasting, or not relieved by the prescribed trinitrine: **15** (see section 4 for the dose rule). | Cardiologue by MT referral (stress test, coronary assessment). |
| atrial-fibrillation | MT the same day or within days for a new irregular pulse; **15** with chest pain, breathlessness, fainting or stroke signs. | Cardiologue (rythmologue) by MT referral. |
| deep-vein-thrombosis | MT the same day; the Doppler ultrasound is usually done by a médecin vasculaire (**clinician to confirm**). Breathlessness or chest pain: **15** (possible pulmonary embolism). | Médecine vasculaire; chirurgie vasculaire rarely. The site's "vascular-surgery" is the wrong first specialist for DVT in France (**clinician to confirm**). |
| pneumonia | MT the same day; **15** for breathing difficulty, confusion or blue lips. | Pneumologue by referral if slow to resolve. Drop "fever-clinic". |
| kidney-stone | MT the same day for renal colic; emergency department or **15** for fever, uncontrolled pain, a single kidney, pregnancy or no urine. | Urologue by referral. |
| uti | Women 16–65 with simple cystitis and no fever: **pharmacist** (TROD urine dipstick, antibiotic without prescription; F37682) or MT. Fever, flank pain, pregnancy, man, or the risk factors in section 5: MT the same day. | Urologue or néphrologue by referral for recurrent or complicated infection. |
| gout | MT within days. | Rhumatologue by referral. The site's "endocrinology" second place does not match French practice (**clinician to confirm**). |
| costochondritis | MT. Any doubt about chest pain: **15**. | Rarely a specialist; rhumatologue by referral. The site's "cardiology, orthopedics" order should change. |
| herpes-zoster | MT within 72 hours of the rash (antiviral window, section 4). Rash around the eye: MT the same day, then ophthalmologist urgently. | Dermatologue by referral; ophtalmologue for eye involvement. |
| bells-palsy | MT the same day; **15** if any other stroke sign (arm or leg weakness, speech difficulty). | Neurologue or ORL by referral. |
| acute-otitis-media | MT within 1–2 days. | ORL by referral for recurrence or complications. |
| osteoporotic-vertebral-fracture | MT within days; **15** for leg weakness or loss of bladder control. | Rhumatologue by referral; spine surgeon rarely. |
| intercostal-neuralgia | MT; chest pain doubt: **15**. | Neurologue or SDC (pain > 3 months) by referral. |
| mastitis | MT or **sage-femme** (direct access) the same day; gynécologue (direct). | Breast abscess: surgery by referral. The site's "general-surgery" as first place does not fit France. |
| diverticulitis | MT the same day; emergency department for severe pain, fever with vomiting, rectal bleeding. | Hépato-gastro-entérologue; chirurgie viscérale by referral. |
| acute-hepatitis | MT within days (blood tests); jaundice with confusion or bleeding: **15**. | Hépato-gastro-entérologue by referral. |
| giant-cell-arteritis | MT the **same day** (steroids are started before confirmation); any visual loss or double vision: emergency department / **15**. | Interniste (médecine interne) or rhumatologue, plus ophtalmologue, by referral (**clinician to confirm** that médecine interne is the usual French route; the site has no internal-medicine id). |
| cellulitis | MT the same day; **15** for spreading redness with fever, confusion or purple patches. | Dermatologue by referral; hospital for severe cases. |

### Group R1: routine, MT first, specialist only by MT referral

| Diseases | Specialist that may follow (by MT referral) |
|---|---|
| hypertension | The MT diagnoses and follows it: the HAS 2016 fiche mémo targets "les médecins généralistes" and asks for confirmation by home measurement before treatment (section 2). Specialist advice ("avis spécialisé") only for: severe hypertension (> 180/110) at the outset, hypertension before age 30, low potassium or other signs of secondary hypertension, a cardiac abnormality (then a cardiologue), or resistant hypertension (fiche mémo pp. 1, 3, 4, 8: https://www.has-sante.fr/upload/docs/application/pdf/2016-10/fiche_memo_hta__mel.pdf). Pharmacists, occupational doctors and nurses also take readings. The site's single department "cardiology" misleads a French reader: put "médecin traitant" first. |
| type-2-diabetes | MT follows most patients. Endocrinologue-diabétologue by referral. |
| hyperthyroidism | Endocrinologue by referral. |
| iron-deficiency-anaemia | MT (blood test, cause search). Hépato-gastro-entérologue (endoscopy) or gynécologue by referral; hématologue rarely. The site's first place "hematology" does not fit France (**clinician to confirm**). |
| asthma, copd | Pneumologue by referral (spirometry). |
| obstructive-sleep-apnoea | Pneumologue or sleep specialist (*médecin du sommeil*) by referral; ORL for upper-airway assessment. |
| gastritis, peptic-ulcer, gerd, ibs, functional-dyspepsia, constipation, gastroenteritis | Hépato-gastro-entérologue by referral (for endoscopy or red flags). For gastroenteritis and constipation the pharmacist can advise first. |
| inguinal-hernia | Chirurgien viscéral et digestif by referral. Painful hernia that will not go back in, with vomiting: emergency (strangulation). |
| migraine, tension-headache, cluster-headache, trigeminal-neuralgia | Neurologue by referral. Trigeminal neuralgia: a dentist (direct access) first if a tooth cause is possible, as the site already says. Cluster headache often needs a neurologue for oxygen and triptan prescription (section 4). |
| bppv | MT; kinésithérapeute vestibulaire or ORL by referral. The site's order "ent, neurology" is acceptable after the MT. |
| carpal-tunnel-syndrome, meralgia-paraesthetica | MT; electromyography (EMG) by a neurologue or MPR; hand surgeon (chirurgien de la main, orthopédie or plastic surgery) for carpal tunnel release (**clinician to confirm**). |
| postherpetic-neuralgia | MT; SDC (chronic pain structure) by referral after 3 months; neurologue. |
| sinusitis | MT; ORL by referral. |
| tonsillitis | **Pharmacist** (TROD from age 10, F37682) or MT; ORL by referral for recurrence. Drop "fever-clinic". |
| common-cold | No consultation needed in most cases; pharmacist for advice; MT if it lasts or worsens. Drop "fever-clinic" and "respiratory". |
| conjunctivitis | Pharmacist or MT. Ophtalmologue: direct access covers glasses and glaucoma, not infection; go via MT, or urgently for pain, reduced vision or light sensitivity. |
| dysmenorrhea | MT, **sage-femme** or gynécologue (direct access). |
| breast-pain | MT, sage-femme or gynécologue (direct). Lump: MT for imaging. The site's "general-surgery" does not fit France. |
| knee-osteoarthritis, hip-osteoarthritis | MT; kinésithérapeute on prescription (or direct, section 1.2); rhumatologue by referral; chirurgien orthopédiste for joint replacement. |
| lumbar-disc-herniation, low-back-strain, back-muscle-strain, cervical-spondylosis, torticollis, coccydynia | MT; kinésithérapeute; rhumatologue or médecin MPR by referral; spine surgeon only for neurological deficit or failure of treatment; SDC after 3 months of pain. Sciatica with loss of bladder or bowel control or numbness in the saddle area: **15** / emergency. |
| frozen-shoulder, tennis-elbow, plantar-fasciitis, greater-trochanteric-pain, achilles-tendinopathy, hamstring-injury, shin-splints, repetitive-strain-injury, bakers-cyst | MT; kinésithérapeute; rhumatologue, médecin du sport or MPR by referral; orthopaedic surgeon rarely. Repetitive strain injury: also the *médecin du travail* (occupational health service; section 5). Baker's cyst with calf swelling: same-day MT to rule out DVT. |
| ankylosing-spondylitis | Rhumatologue by referral. |

The site's current order for the musculoskeletal group puts "orthopedics" first. In France the reader starts with the MT and is usually sent to a kinésithérapeute or a rhumatologue before any surgeon (**clinician to confirm**; no official page states this order in general terms).

## 4. Medicines named in the content

Found by searching `src/content/i18n/en/{diseases,symptoms,vitals,exams,pain-types}.json`. Prescription status is from the Base de données publique des médicaments (BDPM, ANSM / Ministère de la Santé), data file `CIS_CPD_bdpm.txt` downloaded 2026-12-02 from https://base-donnees-publique.medicaments.gouv.fr/telechargement ("liste I/II" = prescription only; no entry = available without prescription). Detailed notes and BDPM CIS numbers: `fr-medicines-screening.md` beside this file (helper work; I re-checked the Natispray, asthma and cystitis items against the source pages). All checked 2026-12-02.

| Medicine in the content (where) | What a reader in France sees | Status | Conflict with French advice | Source |
|---|---|---|---|---|
| Nitroglycerin under the tongue (angina redFlags; myocardial-infarction; crushing-pain) | **Trinitrine**: Natispray 0,15 mg/dose or 0,30 mg/dose, *solution pour pulvérisation buccale* | Liste II, prescription | **Yes.** Site: second dose 5 min after the first, call after 5 more min. French label: repeat the spray once or twice at 2–3 minute intervals (0,15 mg). ANSM: "Appelez le SAMU en cas de douleur thoracique persistante plus de 5 minutes malgré deux pulvérisations de Natispray espacées de 3 minutes ou en cas de douleur thoracique s'aggravant malgré l'utilisation du Natispray." Use "pulvérisation" and "15". | ANSM, "Rappel du lot 24005T de Natispray 0,15 mg/dose : les patients sont invités à rapporter leur flacon en pharmacie pour échange", 06/08/2025, https://ansm.sante.fr/actualites/impression/5440 ; BDPM "NATISPRAY 0,15 mg/dose, solution pour pulvérisation buccale", https://base-donnees-publique.medicaments.gouv.fr/medicament/60259242/extrait |
| Paracetamol / acetaminophen (cluster-headache; fever notes) | **Paracétamol**: Doliprane, Dafalgan, Efferalgan. Never "acétaminophène" (that is Canadian usage) | No prescription; **behind the counter since 15 Jan 2020** | Add: max **3 g/day without prescription**, 4 h between doses; max 3 days for fever, 5 days for pain without advice. ameli: paracetamol preferred for fever (via search result). | ANSM, "Dossier thématique - Le paracétamol", updated 25/06/2024, https://ansm.sante.fr/dossiers-thematiques/medicaments-de-la-douleur/le-paracetamol ; ANSM, "Bon usage du paracétamol et des anti-inflammatoires non stéroïdiens (AINS) : ces médicaments ne pourront plus être présentés en libre accès", 17/12/2019, https://ansm.sante.fr/actualites/bon-usage-du-paracetamol-et-des-anti-inflammatoires-non-steroidiens-ains-ces-medicaments-ne-pourront-plus-etre-presentes-en-libre-acces |
| Ibuprofen, aspirin "painkillers" (peptic-ulcer, gastritis, gerd, functional-dyspepsia, iron-deficiency-anaemia) | **Ibuprofène** (Advil, Nurofen); **aspirine** (Aspirine UPSA, Aspégic); class name **AINS** | No prescription at low dose; behind the counter | No conflict on ulcer/bleeding risk. Add French warnings: prefer paracetamol in common infections and chickenpox (NSAIDs can mask infection); all NSAIDs contraindicated from the start of the 6th month of pregnancy. | ANSM, "Les anti-inflammatoires non stéroïdiens (AINS) : ibuprofène, kétoprofène, acide acétylsalicylique…", 08/02/2024, https://ansm.sante.fr/dossiers-thematiques/les-anti-inflammatoires-non-steroidiens-ains-ibuprofene-ketoprofene-acide-acetylsalicylique |
| Antacids (peptic-ulcer, functional-dyspepsia, epigastric pain) | **Antiacides / pansements gastriques**: Gaviscon, Maalox, Rennie, Xolaam | No prescription | None. Whether on open shelves: **unverified**. | BDPM CIS_CPD file |
| Reliever inhaler, "blue inhaler 1 puff every 30–60 s up to 10 puffs" (asthma redFlags) | **Bronchodilatateur de courte durée d'action**: Ventoline, Airomir (salbutamol), Bricanyl (terbutaline). "Plan d'action personnalisé" | Liste I, prescription | **Yes.** Santé.fr: 2 puffs; after 10–15 min, 2 more; after another 10–15 min, 2–4 more; "Une crise simple doit s'arrêter après la prise de six à huit bouffées"; no improvement or suffocation: "SAMU (15) ou pompiers (18 ou 112)". The current French overlay already uses the action plan; keep it and add the 15 instruction. | Santé.fr, "Asthme", 13/08/2026, https://www.sante.fr/asthme ; BDPM "VENTOLINE 100 microgrammes/dose…", https://base-donnees-publique.medicaments.gouv.fr/medicament/64720167/extrait |
| Steroids started before diagnosis (giant-cell-arteritis); "long-term steroid tablets" (osteoporotic fracture, achilles) | **Corticoïdes / corticothérapie**: prednisone (Cortancyl), prednisolone (Solupred) | Liste I | No conflict. French PNDS: treatment "doit être débuté en urgence en cas de signe ophtalmologique ou rapidement lorsque la suspicion diagnostique est forte"; can be stopped if the diagnosis is not confirmed. HAS fracture risk: ≥ 7,5 mg/day prednisone equivalent. | HAS (PNDS by GEFA/FAI²R), "Protocole National de Diagnostic et de Soins – Artérite à Cellules Géantes (Horton)", Jan 2024, https://has-sante.fr/upload/docs/application/pdf/2024-03/pnds_acg_vf_1.pdf ; HAS, "Les médicaments de l'ostéoporose", https://has-sante.fr/jcms/c_1751307/fr/les-medicaments-de-l-osteoporose |
| Antibiotics (pneumonia, uti, cellulitis, urine culture) | **Antibiotiques** | Liste I; **pharmacist may dispense after a positive TROD** for angine (≥ 10 y) and simple cystitis (women 16–65) | Add the pharmacist route (section 1.4). | Service-Public F37682 (section 1) |
| Fluoroquinolone antibiotics (achilles-tendinopathy) | **Fluoroquinolones**: ciprofloxacine (Ciflox), lévofloxacine, ofloxacine | Liste I | None. ANSM: avoid combining with corticosteroids; contact the doctor at the first tendon pain. | ANSM, "Dossier thématique - Fluoroquinolones", updated 06/05/2026, https://ansm.sante.fr/dossiers-thematiques/fluoroquinolones |
| Antiviral for shingles within 3 days (herpes-zoster) | **Antiviral**: valaciclovir (Zelitrex), aciclovir (Zovirax) | Liste I | No conflict on 72 h. French practice targets selected patients (over 50, immunosuppressed, ophthalmic zoster); the doctor decides. | BDPM "ZELITREX 500 mg, comprimé pelliculé", https://base-donnees-publique.medicaments.gouv.fr/medicament/67396382/extrait ; ameli "Zona : la consultation, le traitement et la prévention par la vaccination" (via search result) |
| "Oxygen or a triptan injection or nasal spray" (cluster-headache) | **Sumatriptan injectable** (Imiject); **oxygène médical** | Liste I; oxygen on prescription | **Yes.** No nasal triptan is authorised for cluster headache in France (Imigrane nasal is migraine-only; no nasal zolmitriptan in BDPM). Say "injection de sumatriptan (Imiject) ou oxygène, sur prescription". Oxygen for cluster-headache attacks appears in the Assurance Maladie list of reimbursable products (LPP, update of 27-01-2026, https://www.ameli.fr/sites/default/files/Documents/LPP-27-01-26.pdf; via search result, conditions not read). | BDPM "IMIJECT 6 mg/0,5 ml…", https://base-donnees-publique.medicaments.gouv.fr/medicament/66276750/extrait ; BDPM "IMIGRANE 20 mg/0,1 ml, solution pour pulvérisation nasale", https://base-donnees-publique.medicaments.gouv.fr/medicament/67876328/extrait |
| Oral rehydration sachets (gastroenteritis) | **Solutés de réhydratation orale (SRO)**: Adiaril, Fanolyte | Without prescription (not medicines; foods for special medical purposes) | None. Santé.fr stresses SRO for children under 5. | Santé.fr, "Gastro-entérite : définition, diagnostic, traitement, prévention", 29/07/2025, https://www.sante.fr/gastro-enterite |
| Anticoagulants / blood thinners (atrial-fibrillation note; DVT "at least 3 months") | **Anticoagulants**: AOD (Eliquis, Xarelto, Pradaxa), AVK (Coumadine, Previscan) | Liste I | None for proximal DVT/PE: "une durée de traitement minimale de 3 mois" (Afssaps 2009). AF guidance not checked (**unverified**). | Afssaps, "Prévention et traitement de la maladie thromboembolique veineuse en médecine – Argumentaire", Dec 2009, https://ansm.sante.fr/uploads/2021/03/11/5e0d9dde31597a32d4f5c315a7690521.pdf |
| Insulin; "blood ketones above 3 mmol/L" (blood-glucose / diabetes) | **Insuline** | Liste II | Ketone threshold: **unverified** against a French source. | BDPM CIS_CPD |
| Opioid painkillers (constipation, respiratory rate, hyperalgesia) | **Opioïdes**: codéine (Codoliprane), tramadol | Liste I; **ordonnance sécurisée since 1 March 2025** | None. | ANSM, "Tramadol et codéine : les nouvelles règles de prescription et délivrance entrent en vigueur le 1er mars 2025", 26/02/2025, https://ansm.sante.fr/actualites/tramadol-et-codeine-les-nouvelles-regles-de-prescription-et-delivrance-entrent-en-vigueur-le-1er-mars-2025 |
| "Ask a pharmacist or doctor before taking painkillers" (acute-hepatitis) | — | — | None; matches ANSM (avoid paracetamol in severe liver failure; ask in chronic alcohol use). | ANSM paracetamol dossier above |
| Contraceptive pill, HRT, antidepressants (breast-pain, DVT risk) | "pilule contraceptive (œstroprogestative)", "traitement hormonal de la ménopause (THM)" | Prescription | Terminology only; French term "THM" **unverified** against an official page in this check. | — |
| "Tablets" for meralgia paraesthetica | unspecified | — | None. | — |

## 5. Screening, public-health and everyday advice in the content

| Site statement (record) | What France's official advice says | Source (checked 2026-12-02) |
|---|---|---|
| "If you are over 40 and have not had your blood pressure checked for more than 5 years, get it checked" (hypertension.signs[3], NHS rule) | **Conflict.** No such rule. HAS: the general practitioner should measure blood pressure regularly; ameli (via search result): at least once a year. Free *Mon bilan prévention* at 18–25, 45–50, 60–65 and 70–75 (since 1 Oct 2026 also by kinésithérapeutes). | HAS fiche mémo HTA (section 2); ameli "Symptômes et diagnostic de l'hypertension artérielle", https://www.ameli.fr/assure/sante/themes/hypertension-arterielle-hta/symptomes-diagnostic (via search result); Santé.fr "Mon bilan prévention", https://www.sante.fr/mon-bilan-prevention ; Service-Public "Les masseurs-kinésithérapeutes peuvent désormais réaliser votre bilan prévention", 05/10/2026, https://www.service-public.gouv.fr/particuliers/actualites/A17677 |
| "Your blood pressure counts as high if … 140/90 … or 135/85 at home" (hypertension.signs[2]) | Matches HAS. Say the diagnosis is confirmed by home readings using the "règle des 3". | HAS fiche mémo |
| Type 2 diabetes risk: "Chinese, South Asian or African descent over 25, white people over 40…" (type-2-diabetes.signs[4]) | **Conflict.** HAS: targeted screening from **age 45** with at least one more marker: "origine non caucasienne et/ou migrant", BMI > 28, hypertension, dyslipidaemia, first-degree family history, past gestational diabetes or baby > 4 kg, past induced diabetes. Fasting venous glucose, repeated every 3 years if normal. | HAS, "Principes de dépistage du diabète de type 2" (2003, updated 2006), https://www.has-sante.fr/jcms/c_464100/fr/principes-de-depistage-du-diabete-de-type-2 |
| Gastroenteritis: "stay off work or school until … no diarrhoea or vomiting for 2 days" (gastroenteritis.signs[5]) | **Conflict.** No 48-hour rule. HCSP: "Eviction/isolement : Non. Toutefois, la fréquentation de la collectivité à la phase aiguë de la maladie infectieuse, n'est pas souhaitable." Food handlers with diarrhoea must not handle food (EU Regulation 852/2004, Annex II, ch. VIII). Crèches may set their own rules. | HCSP, "Survenue de maladies infectieuses dans une collectivité. Conduites à tenir", 28/09/2012, https://www.hcsp.fr/explore.cgi/avisrapportsdomaine?clefr=306 ; EUR-Lex Règlement (CE) 852/2004, https://eur-lex.europa.eu/legal-content/FR/TXT/HTML/?uri=CELEX:02004R0852-20210324 |
| UTI "see a doctor soon if 65 or older, 15 or younger, male, pregnant, diabetes, catheter, weakened immunity" (uti.seeDoctorSoon[3]) | **Conflict.** HAS: complication risk = pregnancy, urinary tract abnormality (covers catheter), severe kidney failure, severe immunosuppression, "un âge supérieur à 75 ans, ou supérieur à 65 ans avec au moins 3 critères de Fried". "Le diabète, type 1 ou 2, n'est pas un facteur de risque de complication." Men: separate route. Pharmacist route for women 16–65. | HAS, "Choix et durées d'antibiothérapies : Cystite aiguë simple, à risque de complication ou récidivante, de la femme", updated 13/05/2025, https://www.has-sante.fr/jcms/c_2722827/fr/cystite-aigue-simple-a-risque-de-complication-ou-recidivante-de-la-femme |
| Shingles "see a doctor if pregnant, breastfeeding with rash on breast, immunosuppressed, 17 or under" (herpes-zoster.seeDoctorSoon[2]) | French "see a doctor if" list: **unverified**. Add: HCSP, no exclusion but cover lesions and avoid contact with immunosuppressed people, non-immune pregnant women and infants under 1. **Shingrix vaccination recommended at 65+ and for immunocompromised adults 18+** (2 doses ≥ 2 months apart). | HAS, "La HAS actualise la stratégie de vaccination contre le zona", 07/03/2024, https://has-sante.fr/jcms/p_3499761/fr/la-has-actualise-la-strategie-de-vaccination-contre-le-zona ; Santé publique France, "2026 Calendrier simplifié des vaccinations", https://www.santepubliquefrance.fr/sites/default/files/cadic_files/documents/spf00006840.pdf |
| Osteoporosis risk factors (osteoporotic-vertebral-fracture.signs[3]) | Consistent. HAS lists age > 60, corticosteroids ≥ 7,5 mg/day, BMI < 19, maternal hip fracture, menopause before 40, prior fragility fracture. Reimbursement conditions for bone densitometry: **unverified**. | HAS, "Les médicaments de l'ostéoporose" |
| RSI: "ask your employer about changing how or how long you work" (repetitive-strain-injury.signs[3]) | **Route differs.** Employees may consult the **médecin du travail** directly; the médecin du travail can propose workstation and working-time changes. TMS can be recognised as an occupational disease (**tableau 57** du régime général). | Service-Public, "Médecine du travail pour un salarié du secteur privé", https://www.service-public.gouv.fr/particuliers/vosdroits/F2211 ; INRS, "Troubles musculosquelettiques (TMS) : Ce qu'il faut retenir", https://www.inrs.fr/risques/tms-troubles-musculosquelettiques/ce-qu-il-faut-retenir.html ; INRS tableau RG 57, https://www.inrs.fr/publications/bdd/mp/tableau.html?refINRS=RG%2057 |
| DVT risk "travel … more than 4 hours" (deep-vein-thrombosis.signs[3]) | Consistent: ameli says a flight "surtout s'il dépasse 4 heures" can favour DVT in people at risk (via search result). | ameli "Prévenir la phlébite", https://www.ameli.fr/assure/sante/themes/phlebite/prevention |
| Acute hepatitis (no exclusion stated; "symptoms when over 60 / pregnant") | Add: hepatitis A exclusion from collectivités for **10 days from jaundice or first signs**; hepatitis B no exclusion (HCSP). Hepatitis B vaccination is compulsory for infants (2026 calendar). | HCSP guide 2012; SPF 2026 calendar |
| COPD "dust, fumes or chemicals at work" (copd.signs[3]) | No conflict; occupational route is the médecin du travail (as above). | Service-Public F2211 |
| Constipation "rarely … bowel cancer"; breast pain | Add one line: France's organised screening (breast 50–74 every 2 years; colorectal 50–74 every 2 years with a faecal immunological test) is for people **without** symptoms; symptoms need the MT. | INCa, "Dépistage des cancers du sein", https://www.cancer.fr/professionnels-de-sante/prevention-et-depistages/depistage-et-detection-precoce/depistage-du-cancer-du-sein ; INCa, "Dépistage du cancer colorectal", https://www.cancer.fr/professionnels-de-sante/prevention-et-depistages/depistage-et-detection-precoce/depistage-du-cancer-colorectal |
| Pneumonia (no vaccination statement today) | Optional addition: pneumococcal vaccine for everyone 65+ (single dose; HAS July 2026 prefers VPC21 Capvaxive) and at-risk adults; annual flu vaccine 65+. | HAS, "Pneumocoques : une stratégie vaccinale actualisée…", 30/07/2026, https://has-sante.fr/jcms/p_4259831/fr/pneumocoques-une-strategie-vaccinale-actualisee-pour-mieux-proteger-les-populations-a-risque ; Service-Public, "Calendrier vaccinal : quels changements pour 2026 ?", https://www.service-public.gouv.fr/particuliers/actualites/A15642 |
| Weight: waist cut-offs 90/85 cm and NHS Asian BMI note (vitals body-weight notes) | **Conflict.** HAS: waist risk ≥ 94 cm men, ≥ 80 cm women; BMI per international thresholds; Asian people overweight 23–27,5, obese ≥ 28 (section 2.10). | HAS surpoids-obésité guide |
| Glucose: "HbA1c ≥ 6.5 % can diagnose diabetes" (vitals blood-glucose notes) | **Conflict.** Santé publique France: HbA1c "n'est pas recommandée en France pour poser un diagnostic". | SPF "Diabète : la maladie" (section 2.6) |
| Fever: "The NHS calls 38 °C or higher a fever" | Replace with ameli: fever above 38 °C (rectal reference), above 37.5 °C oral (via search result). | ameli "Comment bien prendre la température ?" |
| Hypertension crisis source title mentions "call 911" (hypertension sources, English) | Replace with a French source and "15". | — |

## 6. Local patient-information sources

One official French page per disease and reading, checked 2026-12-02. Method: ameli.fr blocks automated fetching (HTTP 403 and a CAPTCHA in a browser), so ameli rows were confirmed from search-engine results restricted to ameli.fr (URL and title) and are marked **search**; re-open them in a browser before linking. Santé.fr, SNFGE and FFC rows were loaded and their title and date read (**fetched**). A helper did this lookup; I re-fetched Santé.fr "Fièvre de l'adulte" and "Accident vasculaire cérébral (AVC)" and found the titles, dates and publisher as listed. "Closest" means no page on the exact condition was found and a broader page is given; "glossary" means a one-line Santé.fr glossary entry (2019, author not verified), which is too thin to cite as patient information. SPIS = Service Public d'Information en Santé (Santé.fr).

| id | URL | Page title | Publisher, date | Status |
|---|---|---|---|---|
| hypertension | https://www.ameli.fr/assure/sante/themes/hypertension-arterielle-hta/definition-facteurs-favorisants | Définition et causes de l’hypertension artérielle | Assurance Maladie (ameli.fr) | search; fetched alternative: https://www.sante.fr/hypertension-arterielle-hta-0 |
| angina | https://www.ameli.fr/assure/sante/themes/angine-de-poitrine-angor/comprendre-angine-poitrine | Angine de poitrine : définition, causes et fréquence | Assurance Maladie | search; fetched alternative: https://www.sante.fr/angine-de-poitrine-angor-0 |
| myocardial-infarction | https://www.ameli.fr/assure/sante/themes/infarctus-myocarde/definition-survenue-facteurs-favorisants | Définition et facteurs favorisants de l’infarctus du myocarde | Assurance Maladie | search; fetched alternative: https://www.sante.fr/apres-un-infarctus-du-myocarde |
| atrial-fibrillation | https://www.ameli.fr/assure/sante/themes/fibrillation-auriculaire-atriale | Fibrillation auriculaire ou fibrillation atriale | Assurance Maladie | search; fetched alternative: https://www.sante.fr/troubles-du-rythme-cardiaque |
| aortic-dissection | https://www.sante.fr/dissection-aortique | Dissection aortique | Santé.fr (glossary), jeu 07/11/2019 | none; closest = glossary (fetched) |
| deep-vein-thrombosis | https://www.ameli.fr/assure/sante/themes/phlebite/definition-facteurs-favorisants | Phlébite : définition et facteurs favorisants | Assurance Maladie | search; fetched alternative: https://www.sante.fr/thrombose-veineuse-phlebite |
| common-cold | https://www.ameli.fr/assure/sante/themes/rhinopharyngite-adulte | Rhinopharyngite de l’adulte | Assurance Maladie | search |
| pneumonia | https://www.ameli.fr/assure/sante/themes/pneumonie | Pneumonie ou pneumopathie bactérienne | Assurance Maladie | search |
| asthma | https://www.ameli.fr/assure/sante/themes/asthme-adulte/asthme-comprendre | Comprendre l'asthme de l'adulte | Assurance Maladie | search; fetched alternative: https://www.sante.fr/asthme |
| copd | https://www.ameli.fr/assure/sante/themes/bpco-bronchite-chronique | BPCO (bronchopneumopathie chronique obstructive) | Assurance Maladie | search; fetched alternative: https://www.sante.fr/bpco-bronchopneumopathie-chronique-obstructive, |
| gastritis | https://www.ameli.fr/assure/sante/themes/douleurs-estomac-gastrite/douleurs-l-estomac-et-gastrite-manifestations-et-causes | Douleurs à l’estomac et gastrite : manifestations et causes | Assurance Maladie | search |
| peptic-ulcer | https://www.ameli.fr/assure/sante/themes/ulcere-estomac-duodenum/definition-causes | Ulcère de l'estomac ou du duodénum (ulcère gastroduodénal) : définition et causes | Assurance Maladie | search |
| appendicitis | https://www.ameli.fr/assure/sante/themes/appendicite-aigue/symptomes-diagnostic-evolution | L'appendicite aiguë : symptômes, diagnostic et évolution | Assurance Maladie | search |
| gallstones-cholecystitis | https://www.ameli.fr/assure/sante/themes/lithiase-vesiculaire | Lithiase vésiculaire ou calculs biliaires | Assurance Maladie | search |
| acute-pancreatitis | https://www.snfge.org/grand-public/maladies-digestives/pancreatite-aigue | Pancréatite aiguë | SNFGE (Société Nationale Française de Gastro-Entérologie), Janvier 2020 | fetched |
| gerd | https://www.ameli.fr/assure/sante/themes/rgo-adulte/definition-symptomes-causes | Reflux gastro-œsophagien (RGO) de l’adulte : définition, symptômes et causes | Assurance Maladie | search |
| ibs | https://www.ameli.fr/assure/sante/themes/syndrome-intestin-irritable | Syndrome de l'intestin irritable (colopathie fonctionnelle) | Assurance Maladie | search |
| kidney-stone | https://www.ameli.fr/assure/sante/urgence/pathologies/colique-nephretique-calcul-renal-urinaire | Colique néphrétique (calcul rénal ou urinaire) | Assurance Maladie | search; fetched alternative: https://www.sante.fr/coliques-nephretiques-calculs-renaux |
| uti | https://www.sante.fr/infection-urinaire-cystite | Infection urinaire (cystite) | Santé.fr (SPIS), Publié le 12/08/2026 | fetched |
| lumbar-disc-herniation | https://www.ameli.fr/assure/sante/themes/sciatique/reconnaitre-sciatique | Sciatique, comment la reconnaître ? | Assurance Maladie | search; fetched alternative: https://www.sante.fr/hernie-discale |
| cervical-spondylosis | https://www.ameli.fr/assure/sante/themes/cervicalgie/definition-symptomes-causes | Cervicalgie (douleur du cou) : causes et symptômes | Assurance Maladie | search; fetched alternative: https://www.sante.fr/torticolis-et-mal-de-nuque |
| frozen-shoulder | https://www.ameli.fr/assure/sante/themes/epaule-douloureuse/definition-causes-facteurs-favorisants | Épaule douloureuse chronique : définition, causes, facteurs favorisants | Assurance Maladie | none; closest broader page (search) |
| knee-osteoarthritis | https://www.ameli.fr/assure/sante/themes/arthrose-genou | Arthrose du genou (gonarthrose) | Assurance Maladie | search |
| gout | https://www.sante.fr/goutte-0 | Goutte | Santé.fr (SPIS), Publié le 13/08/2026 | fetched |
| plantar-fasciitis | https://www.ameli.fr/assure/sante/themes/talalgie-douleur-au-talon/definition-causes-possibles | Définition et causes des douleurs du talon | Assurance Maladie | search; broader page |
| tennis-elbow | https://www.ameli.fr/assure/sante/themes/epicondylite/definition-symptomes-facteurs-risque | Épicondylite (douleur du coude) : définition, symptômes et facteurs de risque | Assurance Maladie | search |
| low-back-strain | https://www.sante.fr/mal-de-dos-lombalgie | Mal de dos (lombalgie) | Santé.fr (SPIS), Publié le 12/08/2026 | fetched |
| costochondritis | https://www.ameli.fr/assure/sante/themes/douleur-thoracique/definition-causes | Définition et causes d'une douleur thoracique | Assurance Maladie | none; closest broader page (search) |
| migraine | https://www.sante.fr/maux-de-tete-et-migraine | Maux de tête et migraine | Santé.fr (SPIS), Publié le 12/08/2026 | fetched |
| tension-headache | https://www.sante.fr/maux-de-tete-et-migraine | Maux de tête et migraine | Santé.fr (SPIS), Publié le 12/08/2026 | none; closest broader page (fetched) |
| stroke | https://www.sante.fr/accident-vasculaire-cerebral-avc-3 | Accident vasculaire cérébral (AVC) | Santé.fr (SPIS), Publié le 13/08/2026 | fetched |
| trigeminal-neuralgia | https://www.sante.fr/nevralgie | Névralgie | Santé.fr (glossary), jeu 07/11/2019 | none; closest = glossary (fetched) |
| herpes-zoster | https://www.sante.fr/zona | Zona | Santé.fr (SPIS), Publié le 13/08/2026 | fetched |
| postherpetic-neuralgia | https://www.sante.fr/zona | Zona | Santé.fr (SPIS), Publié le 13/08/2026 | none; closest broader page (fetched) |
| carpal-tunnel-syndrome | https://www.ameli.fr/assure/sante/themes/syndrome-canal-carpien/comprendre-syndrome-canal-carpien | Syndrome du canal carpien : définition, fréquence et causes | Assurance Maladie | search |
| bppv | https://www.sante.fr/vertiges | Vertiges | Santé.fr (SPIS), Publié le 12/08/2026 | none; closest broader page (fetched) |
| bells-palsy | https://www.ameli.fr/assure/sante/themes/paralysie-faciale-peripherique/definition-causes | Paralysie faciale : définition et causes | Assurance Maladie | search |
| type-2-diabetes | https://www.sante.fr/quest-ce-que-le-diabete-de-type-2-causes-complications-traitements | Qu'est-ce que le diabète de type 2 ? Causes, complications, traitements | Santé.fr (SPIS), Publié le 13/08/2026 | fetched |
| hyperthyroidism | https://www.sante.fr/hyperthyroidie | Hyperthyroïdie | Santé.fr (SPIS), Publié le 13/08/2026 | fetched |
| iron-deficiency-anaemia | https://www.ameli.fr/assure/sante/themes/anemie-par-carence-en-fer/definition-causes-anemie-carence-fer | Qu'est-ce qu'une anémie par carence en fer et quelles sont les causes ? | Assurance Maladie | search |
| acute-otitis-media | https://www.sante.fr/otite-aigue-chez-lenfant | Otite aiguë chez l’enfant | Santé.fr (SPIS), Publié le 12/08/2026 | fetched |
| tonsillitis | https://www.ameli.fr/assure/sante/themes/angine/definition-symptomes-diagnostic | Définition, symptômes et diagnostic de l'angine | Assurance Maladie | search; fetched alternative: https://www.sante.fr/angine-et-mal-de-gorge-de-ladulte |
| sinusitis | https://www.sante.fr/sinusite-1 | Sinusite | Santé.fr (SPIS), Publié le 13/08/2026 | fetched |
| acute-angle-closure-glaucoma | https://www.sante.fr/tout-savoir-sur-le-glaucome | Tout savoir sur le glaucome | Santé.fr (SPIS), Publié le 13/08/2026 | none; closest broader page (fetched) |
| conjunctivitis | https://www.sante.fr/yeux-rouges-conjonctivite | Yeux rouges (conjonctivite) | Santé.fr (SPIS), Publié le 12/08/2026 | fetched |
| dysmenorrhea | https://www.sante.fr/regles-douloureuses-dysmenorrhees | Règles douloureuses (Dysménorrhées) | Santé.fr (SPIS), Publié le 12/08/2026 | fetched |
| obstructive-sleep-apnoea | https://www.sante.fr/quest-ce-quun-syndrome-dapnees-du-sommeil | Qu’est-ce qu’un syndrome d’apnées du sommeil | Réseau Morphée, on Santé.fr, Publié le 27/06/2019 | fetched |
| back-muscle-strain | https://www.sante.fr/mal-de-dos-lombalgie | Mal de dos (lombalgie) | Santé.fr (SPIS), Publié le 12/08/2026 | none; closest broader page (fetched) |
| ankylosing-spondylitis | https://www.ameli.fr/assure/sante/themes/spondylarthrite-ankylosante/symptomes-diagnostic-evolution | Symptômes, diagnostic et évolution de la spondylarthrite | Assurance Maladie | search; fetched alternative: https://www.sante.fr/spondylarthrite |
| osteoporotic-vertebral-fracture | https://www.sante.fr/osteoporose-1 | Ostéoporose | Santé.fr (SPIS), Publié le 12/08/2026 | fetched (broader page) |
| intercostal-neuralgia | https://www.ameli.fr/assure/sante/themes/douleur-thoracique/definition-causes | Définition et causes d'une douleur thoracique | Assurance Maladie | none; closest broader page (search) |
| torticollis | https://www.sante.fr/torticolis-et-mal-de-nuque | Torticolis et mal de nuque | Santé.fr (SPIS), Publié le 12/08/2026 | fetched |
| coccydynia | — | — | — | none found: No ameli page (searched; only forum posts). No Santé.fr page. No closest official page identified |
| pulmonary-embolism | https://www.ameli.fr/assure/sante/urgence/pathologies/embolie-pulmonaire | Embolie pulmonaire | Assurance Maladie | search; fetched alternative: https://www.sante.fr/embolie-pulmonaire-0 |
| mastitis | https://www.ameli.fr/assure/sante/themes/alimentation-0-3-ans/premiers-mois-lait-uniquement | Les 4 premiers mois de votre bébé : du lait uniquement | Assurance Maladie | none; closest broader page (search) |
| breast-pain | — | — | — | none found: Search budget ran out before ameli was searched. Santé.fr sitemap has no mastodynie or breast-pain page |
| subarachnoid-haemorrhage | https://www.sante.fr/anevrisme-0 | Anévrisme | Santé.fr (SPIS), Publié le 13/08/2026 | none; closest broader page (fetched) |
| gastroenteritis | https://www.ameli.fr/assure/sante/themes/gastro-enterite-adulte/reconnaitre-gastro-enterite | Symptômes, causes et évolution de la gastro-entérite chez un adulte | Assurance Maladie | search; fetched alternative: https://www.sante.fr/diarrhee-et-gastro-enterite-de-ladulte |
| constipation | https://www.ameli.fr/assure/sante/themes/constipation-adulte/definition-symptomes-facteurs-favorisants | Constipation de l'adulte : définition, symptômes, facteurs favorisants | Assurance Maladie | search; fetched alternative: https://www.sante.fr/constipation-de-ladulte |
| diverticulitis | https://www.sante.fr/diverticulose-et-diverticulite-du-colon | Diverticulose et diverticulite du côlon | Santé.fr (SPIS), Publié le 13/08/2026 | fetched |
| ruptured-spleen | — | — | — | none found: Not on Santé.fr. Search budget ran out before ameli was searched |
| functional-dyspepsia | https://www.ameli.fr/assure/sante/themes/dyspepsie-mauvaise-digestion/definition-causes-symptomes-dyspepsie | Qu’est-ce que la dyspepsie ou digestion difficile ? | Assurance Maladie | search |
| acute-hepatitis | https://www.sante.fr/hepatite-b | Hépatite B | Santé.fr (SPIS), Publié le 13/08/2026 | fetched |
| inguinal-hernia | https://www.ameli.fr/assure/sante/themes/hernie-inguinale-adulte | Hernie inguinale de l'adulte | Assurance Maladie | search (found by me) |
| testicular-torsion | https://www.ameli.fr/assure/sante/urgence/pathologies/torsion-testicule | Torsion du testicule | Assurance Maladie | search (found by me); states surgery within 6 hours |
| cluster-headache | https://www.ameli.fr/assure/sante/themes/mal-tete/examen-traitement | Céphalées : consultation médicale et traitement | Assurance Maladie | none; closest broader page (search, found by me): names subcutaneous sumatriptan and oxygen for algie vasculaire de la face. Santé.fr glossary entry also exists: https://www.sante.fr/algie-vasculaire-de-la-face |
| giant-cell-arteritis | https://www.ameli.fr/assure/sante/themes/mal-tete/definition-causes | Mal de tête (céphalée) : définition et causes | Assurance Maladie | none; closest broader page (search, found by me): describes maladie de Horton. Professional reference: HAS-hosted PNDS "Artérite à Cellules Géantes (Horton)", 2024 (section 4) |
| hip-osteoarthritis | https://www.ameli.fr/assure/sante/themes/arthrose-hanche | Arthrose de la hanche (coxarthrose) | Assurance Maladie | search (found by me) |
| greater-trochanteric-pain | https://www.sante.fr/tendinopathies-tendinites | Tendinopathies (tendinites) | Santé.fr (SPIS), Publié le 12/08/2026 | none; closest broader page (fetched) |
| achilles-tendinopathy | https://www.sante.fr/tendinopathies-tendinites | Tendinopathies (tendinites) | Santé.fr (SPIS), Publié le 12/08/2026 | none; closest broader page (fetched) |
| bakers-cyst | https://www.ameli.fr/assure/sante/themes/gonalgie/definition-symptomes-causes | Douleurs du genou : à quoi sont-elles dues | Assurance Maladie | none; closest broader page (search) |
| hamstring-injury | https://www.sante.fr/douleurs-musculaires-crampes-et-courbatures | Douleurs musculaires : crampes et courbatures | Santé.fr (SPIS), Publié le 12/08/2026 | none; closest broader page (fetched) |
| shin-splints | https://www.sante.fr/tendinopathies-tendinites | Tendinopathies (tendinites) | Santé.fr (SPIS), Publié le 12/08/2026 | none; closest broader page (fetched) |
| meralgia-paraesthetica | https://www.sante.fr/paresthesie | Paresthésie | Santé.fr (glossary), jeu 07/11/2019 | none; closest = glossary (fetched) |
| repetitive-strain-injury | https://www.ameli.fr/assure/sante/themes/tms/comprendre-troubles-musculosquelettiques | Comprendre les troubles musculo-squelettiques | Assurance Maladie | search; fetched alternative: https://www.sante.fr/les-troubles-musculo-squelettiques-tms |
| cellulitis | https://www.sante.fr/erysipele-0 | Érysipèle | Santé.fr (SPIS), Publié le 13/08/2026 | fetched |

**Body readings**

| Reading | URL | Page title | Publisher, date | Status |
|---|---|---|---|---|
| blood pressure (automesure) | https://www.fedecardio.org/je-m-informe/la-tension-arterielle/ | La tension artérielle | Fédération Française de Cardiologie, Publié 23/08/2016, modifié 25/05/2021 | fetched |
| heart rate / pouls | https://www.sante.fr/palpitations | Palpitations | Santé.fr (SPIS), Publié le 12/08/2026 | none; closest broader page (fetched) |
| heart rhythm (FA, palpitations) | https://www.ameli.fr/assure/sante/themes/palpitations-cardiaques/definition | Palpitations cardiaques : définition et causes | Assurance Maladie | search |
| SpO2 / oxymètre | https://www.sante.fr/saturometrie | Saturométrie | Santé.fr, 07/11/2019 | fetched (short entry: normal 96 %, not below 90 %). Covid-only alternative: HAS "Covid-19 : quel suivi pour les patients Covid+ en ambulatoire ?", https://www.has-sante.fr/jcms/p_3261052/fr/covid-19-quel-suivi-pour-les-patients-covid-en-ambulatoire |
| body temperature (fièvre) | https://www.sante.fr/fievre-de-ladulte | Fièvre de l’adulte | Santé.fr (SPIS), Publié le 12/08/2026 | fetched (re-checked by me: "On parle en général de fièvre lorsque la température interne du corps dépasse 38°C"). Measurement: ameli "Comment bien prendre la température ?", https://www.ameli.fr/assure/sante/bons-gestes/soins/prendre-temperature (search) |
| blood glucose (glycémie, hypoglycémie) | https://www.ameli.fr/assure/sante/themes/diabete-adulte/diabete-symptomes-evolution/acido-cetose-hypoglycemie-hyperglycemie | Diabète : hypoglycémie, hyperglycémie et acidocétose | Assurance Maladie | search (found by me). Diagnosis thresholds: Santé publique France, "Diabète : la maladie", https://www.santepubliquefrance.fr/diabete/la-maladie, updated 12/11/2026 (fetched); ameli "Symptômes et diagnostic du diabète", https://www.ameli.fr/assure/sante/themes/diabete-adulte/diabete-symptomes-evolution/diagnostic-diabete (search) |
| respiratory rate | https://www.sante.fr/dyspnee | Dyspnée | Santé.fr (glossary), jeu 07/11/2019 | none; closest = glossary (fetched) |
| heart rate variability | — | — | — | none found: No French official patient page found |
| sleep apnoea test (IAH, polygraphie/PSG) | https://www.sante.fr/comment-diagnostiquer-un-syndrome-dapnees-du-sommeil | Comment diagnostiquer un syndrome d’apnées du sommeil ? | Réseau Morphée, on Santé.fr, Publié le 01/12/2020 | fetched |
| body weight / IMC | https://www.ameli.fr/assure/sante/themes/surpoids-obesite-adulte/definition-causes-risques | Surpoids et obésité de l'adulte : définition, fréquence, causes et risques | Assurance Maladie | search; fetched alternative: https://www.sante.fr/sinformer/pathologie/surpoids-obesite |

## 7. Search words

**Method and limits.** No official French source publishes what people type into search engines, and no search-volume data (Google Trends or similar) was checked for this dossier. Every suggestion below is therefore **unverified** as search behaviour. They are everyday French expressions for the symptom, several of which appear in the titles of ameli.fr patient pages (e.g. "Le mal de gorge et ses causes", "Comment bien prendre la température ?"). Confirm with Google Trends (region France) or Search Console data before adding them.

"The 20 most common symptoms": the 7 homepage "popular" symptoms (`src/pages/[...lang]/index.astro` line 41) plus the 13 symptoms linked to the most diseases in `src/content/diseases.json`.

| Symptom id | Current French name | Current aliases worth keeping | Add (everyday French, unverified as search terms) | Remove or qualify |
|---|---|---|---|---|
| chest-pain | Douleur à la poitrine | douleur thoracique; mal à la poitrine | oppression thoracique; serrement dans la poitrine; poitrine qui serre; douleur au sternum; barre dans la poitrine | "douleur au cœur" is common; keep |
| headache | Mal de tête | maux de tête; mal à la tête; céphalée | migraine (French readers use "migraine" for any bad headache); tête qui va exploser; mal au crâne | — |
| rlq-pain | Douleur en bas du ventre à droite | mal au ventre en bas à droite | douleur au côté droit; appendicite; douleur fosse iliaque droite | "mal à l'appendice" is rare; keep low priority |
| low-back-pain | Douleur dans le bas du dos | lombalgie; lumbago; tour de reins; mal aux reins | mal aux lombaires; sciatique; bloqué du dos; dos coincé | — |
| dizziness | Étourdissements | tête qui tourne; vertiges | vertige (singular); malaise; voile noir; sensation d'ivresse | — |
| palpitations | Palpitations | cœur qui bat vite; cœur qui s'emballe | tachycardie; extrasystoles; cœur qui bat la chamade | — |
| joint-pain | Douleur aux articulations | douleurs articulaires | rhumatismes; arthrose; articulations qui craquent | "arthrose" names a disease; use as a search alias only |
| nausea-vomiting | Nausées et vomissements | envie de vomir; mal au cœur | avoir la nausée; vomir; écœurement; barbouillé | — |
| fever | Fièvre | faire de la température | avoir de la température; 38 de fièvre; frissons | — |
| stiffness | Raideur et difficulté à bouger | raideur au réveil | ankylosé; rouillé le matin; dérouillage matinal | — |
| fatigue | Fatigue | épuisement; grosse fatigue | coup de fatigue; crevé; fatigue chronique; à plat | — |
| shortness-of-breath | Essoufflement | souffle court; du mal à respirer | essoufflé; j'étouffe; manque de souffle; oppression respiratoire | — |
| blurred-vision | Vue trouble | vision floue; je vois flou | vue qui baisse; voile devant les yeux; mouches devant les yeux | "mouches" (floaters) is a different symptom; add only as a related search |
| upper-back-pain | Douleur dans le haut du dos | mal entre les omoplates | dorsalgie; mal aux dorsales | — |
| leg-pain | Douleur à la jambe | mal au mollet | jambes lourdes; crampe au mollet; douleur sciatique dans la jambe | "jambes lourdes" is a very common French complaint; consider linking to deep-vein-thrombosis warning |
| confusion | Confusion soudaine | désorientation soudaine | perte de repères; ne sait plus où il est; il délire; il dit n'importe quoi | — |
| bloating | Ballonnements | ventre gonflé; ventre ballonné | gaz; ventre qui gonfle; aérophagie | — |
| poor-sleep | Mauvais sommeil | insomnie; je dors mal | nuits blanches; réveil à 3 h du matin; sommeil agité | — |
| numbness | Engourdissements ou fourmillements des mains ou des pieds | fourmis dans les mains | mains qui s'endorment; perte de sensibilité; doigts engourdis la nuit | — |
| cough | Toux | toux sèche; toux grasse | toux qui traîne; je tousse beaucoup; toux la nuit | — |

## 8. Open questions for a clinician in France

**Readings**
1. Blood pressure categories: HAS 2016 defines only hypertension (≥ 140/90 office, ≥ 135/85 home) and severe hypertension (> 180/110). Should the site show the ESC 2024 categories below that ("non élevée" < 120/70, "élevée" 120/70 to < 140/90)? Has the SFHTA or SFC endorsed them for French primary care? Some French cardiologists have criticised the new "élevée" category.
2. Severe threshold operator: HAS writes "> 180 ou > 110"; ESC uses "≥ 180/110" as the trigger for emergency assessment. Which should the classifier use?
3. Is there a French-endorsed numeric low blood pressure threshold, or should the low band be symptom-only?
4. SpO2: the only French thresholds found are Covid-era (HAS 2021: normal > 96 %, call 15 below 95 %) and Santé.fr 2019 (normal 96 %, not below 90 %). What should a home reading of 93–94 % or 90–92 % prompt for a person without lung disease?
5. Fever: should the site present the ameli site-specific thresholds (rectal > 38 °C, oral > 37.5 °C) instead of the Chinese 4-grade oral scale? Is a "fièvre élevée" threshold (e.g. 39 or 40 °C) used in French patient advice for adults?
6. Glucose: confirm that the site should drop HbA1c ≥ 6.5 % and the 2-hour OGTT value from the diagnostic bands, as Santé publique France states HbA1c is not recommended for diagnosis in France. Which French source defines hypoglycaemia levels 1/2/3 (SFD position statement?)?
7. Sleep apnoea: confirm the SPLF 2010 severity grades (IAH 5–15 / 15–30 / ≥ 30) and current CPAP reimbursement criteria.
8. BMI in people of Asian origin: the HAS guide gives overweight at 23–27.5 and the synthesis 23–27; which upper boundary?

**Care routes**
9. Musculoskeletal conditions: confirm the order MT → kinésithérapeute → rhumatologue or MPR → orthopaedic/spine surgeon, replacing the site's "orthopedics first".
10. DVT: is the same-day route MT → médecin vasculaire (Doppler) standard, or the emergency department?
11. Giant cell arteritis: is médecine interne the usual referral, or rhumatologie? Should the site add an internal-medicine department id?
12. Gout: rhumatologue (not endocrinologue) as the follow-up specialist?
13. Iron-deficiency anaemia: gastro-entérologue or gynécologue before hématologue?
14. Subarachnoid haemorrhage and aortic dissection: name neurochirurgie / neuroradiologie interventionnelle and chirurgie cardiaque on French pages?
15. Stroke: confirm wording "unité neurovasculaire (UNV)" and the French public campaign acronym for stroke signs.
16. Angina: the site's trinitrine rule (repeat after 5 minutes, call after the second dose fails) versus French product information and French cardiology advice (see section 4).
17. Asthma: replace the UK "blue inhaler up to 10 puffs" with the French action-plan wording (see section 4).

**Public health**
18. Gastroenteritis exclusion from work/school: France has no 48-hour rule in national guidance found here; what should the site say for children in crèche and food handlers?
19. Type 2 diabetes risk: the UK ethnicity-based list should be replaced; confirm the French targeted screening criteria (age, BMI, family history, gestational diabetes).
