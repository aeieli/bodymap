# BodyMap German edition: research dossier for Germany

Scope: the German edition of https://bodymap.safafish.com, written for readers in **Germany** (not Austria or Switzerland). Everything was checked on **2026-12-02**. The repository `/Users/lijingjing/Developer/bodymap` was read but not changed.

How to read this dossier:
- Each fact carries a source label. The publisher, the page's own title and the URL are in the source list at the end of its section. Labels: `[C#]` care system (sections 1 and 3), `[VA#]` and `[VB#]` readings (section 2), `[M#]` medicines (section 4), `[P#]` public health (section 5). Section 6 gives URLs inline.
- **unverified** marks a claim that could not be confirmed from an official page, with what was found instead.
- "Editorial" marks a routing or wording judgment that applies the general rules in section 1 and that no official page states for that disease.
- MSD Manuals were not used as a source. Several current site statements rely on MSD, and the dossier marks them for replacement.
- Research limits: the session's shared web-search quota ran out partway through. After that, only known official URLs could be fetched. These sites blocked or failed automated access: rki.de (timeout), the AWMF register's HTML pages (bot check), herzstiftung.de (HTTP 402), Springer, and withings.com. Claims that depend on them are marked **unverified**.

## The five differences that matter most to a reader in Germany

1. **There is no number for urgent problems that are not life-threatening.** The German UI names only 112 and the Notaufnahme. Germany's ärztlicher Bereitschaftsdienst **116117** (24/7, free, SmED triage, Bereitschaftspraxen and home visits) is missing everywhere. 112 is for danger to life or lasting harm [C20][C8]. Every "see a doctor soon" and out-of-hours instruction needs 116117. Germany has no NHS-111-style advice line. The Notfallreform (Akutleitstellen on 116117, Integrierte Notfallzentren) passed the Bundesrat on 20.11.2026 but is not yet running [C2][C3].
2. **The blood-pressure classifier uses China's grades.** In Germany the national guideline is NVL Hypertonie 2023, and the Deutsche Hochdruckliga shows patients the ESH bands. Under those bands "hochnormal" is 130–139/85–89, not 120–139/80–89, and a sixth band is needed (systolic floors 120/130/140/160/180, diastolic 80/85/90/100/110, the higher category wins, office readings only). The crisis threshold is > 180/110 with a repeat after about 30 minutes, not > 180/120 after 1 minute. No German guideline sets a number for low BP [VA1][VA3].
3. **Readers are sent to the wrong first door.** Germany's usual first contact is the Hausarztpraxis. GKV patients may go straight to most specialists, but radiology, nuclear medicine and lab practices take patients only with an Überweisung [C16]. The site sends hypertension and angina to cardiology, mastitis and breast pain to general surgery, and DVT to vascular surgery. Its "Fieberambulanz", "Leber- und Gallenchirurgie", "Wirbelsäulenchirurgie" and "Rehabilitation" have no outpatient equivalent a reader can walk into (section 1.6).
4. **The thresholds for glucose, BMI and temperature are Chinese.** German labs and meters show glucose in mg/dl as well as mmol/l. The DDG and NVL put abnorme Nüchternglukose at 100 mg/dl (5,6 mmol/l), not 6,1, and require two different abnormal measures for a diagnosis [VA13][VA14]. BMI classes are the WHO 25/30 with waist ≥ 102/≥ 88 cm, not 24/28 and 90/85 [VA19]. IQWiG defines fever by core temperature: erhöhte Temperatur 37,5–38, Fieber ≥ 38, hohes Fieber ≥ 39,5 °C. Oral readings are not the German reference [VA20][VA22].
5. **Two medicine instructions conflict with German advice.** For angina, the German NVL patient sheet says to call 112 when pain persists despite the Nitro-Spray, and to take the emergency medicine while waiting. It has no "second dose after 5 minutes" wait [M3]. The English asthma text keeps the UK "blue inhaler, 10 puffs" regimen, whereas the NVL tells patients to follow their personal Asthma-Aktionsplan [M4]. The German overlay already fixes the asthma text but not the nitroglycerin escalation.

Other changes with a direct effect on readers: the gastroenteritis exclusion rule (IfSG § 34 applies only to children under 6 in Kitas, and § 42 to food workers) [P3][P4][P5]; the screening advice "over 40, every 5 years" should become the Gesundheits-Check-up (once at 18–34, every 3 years from 35) [P1]; the diabetes risk groups by ancestry have no German basis [P2]; the device notes saying a feature is "available in mainland China" should become "available in Germany" (all Apple health features checked are available in Germany) [VB13].

## Counts

- Facts with an official source: about 430 in total. By section: care system and routes 114; readings 188 (92 for BP, glucose, weight and temperature; 96 for the other readings and devices); medicines 31; public health 21; patient-information pages 72 (each URL fetched, with HTTP status and title recorded).
- Marked **unverified**: about 90 in total. By section: care system and routes 18; readings 35 (17 and 18); medicines 3; public health 6; patient-information pages 6 secondary links not fetched separately; search words 22 (every row is editorial, with no official search data).
- My own checks of helper findings: I re-fetched seven of their key claims and all seven matched. They are the NVL Hypertonie Tab. 2 Grad 3 and "RR > 180/110" Entgleisung; the DHL 2026 poster bands and its office-only note; Apple feature availability for Germany (all eight features, hypertension notifications listed for Germany but not mainland China); the Bundesrat approval of the Notfallreform on 20.11.2026; gesund.bund.de "Nummern für den Notfall"; and § 73b SGB V on Augen- and Frauenärzte.

## 1. How people get care in Germany

### 1.1 First contact for a non-urgent problem

| Point | What applies | Source |
|---|---|---|
| Usual first contact | The Hausarztpraxis. gesund.bund.de: "In gesundheitlichen Fragen ist die Hausarztpraxis oft die erste Anlaufstelle." Hausärzte coordinate further care (Physiotherapie, fachärztliche Untersuchung, Krankenhaus) and make home or care-home visits when needed. | [C19] |
| Who counts as Hausarzt | § 73 Abs. 1a SGB V: Allgemeinärzte, Kinder- und Jugendärzte, Internisten ohne Schwerpunktbezeichnung who chose hausärztliche Versorgung, plus some grandfathered doctors. All other Fachärzte take part in the fachärztliche Versorgung. On signs the reader sees "Facharzt/Fachärztin für Allgemeinmedizin" or "Innere Medizin" (hausärztlich). | [C15], [C34] |
| Hausarzt tasks in law | § 73 Abs. 1 SGB V: ongoing general care, coordination of diagnostic and therapeutic measures "einschließlich der Vermittlung dringend nötiger Facharzttermine", documentation, prevention and rehabilitation. | [C15] |
| Choosing a Hausarzt | § 76 Abs. 3 SGB V: "Der Versicherte wählt einen Hausarzt." Insured people should change doctor within a calendar quarter only for a wichtiger Grund. | [C13] |
| GKV: which doctors | GKV-insured people may choose freely among Vertragsärzte ("Ärzte mit Kassenzulassung"), MVZ and authorised institutions; other doctors "nur in Notfällen". | [C13], [C16 § 13 Abs. 3], [C18] |
| PKV | "Privat Versicherte müssen die Rechnung für den Arztbesuch zunächst selbst begleichen" and claim reimbursement. GKV-insured people may use purely private practices only in emergencies. Whether a PKV tariff requires a Hausarzt first (Primärarzttarif) depends on the individual contract: **unverified**, no official page fetched. The Terminservicestellen serve GKV patients (the booking site is titled "Arzttermine für gesetzlich Versicherte"). | [C18], [C13], [C45] |

### 1.2 Going straight to a specialist; Überweisung; hausarztzentrierte Versorgung

| Point | What applies | Source |
|---|---|---|
| Direct access is the rule (GKV) | Free choice of Vertragsarzt applies to Fachärzte too (§ 76 Abs. 1 SGB V; § 13 Abs. 3 BMV-Ä). gesund.bund.de: certain Fachärzte need an Überweisung, "in der Regel" written by the Hausarztpraxis. | [C13], [C16], [C17], [C18] |
| Specialties reachable only with Überweisung | § 13 Abs. 4 BMV-Ä (version of 1 November 2026): "Ärzte für Laboratoriumsmedizin, Mikrobiologie und Infektionsepidemiologie, Nuklearmedizin, Pathologie, Radiologische Diagnostik bzw. Radiologie, Strahlentherapie und Transfusionsmedizin können nur auf Überweisung in Anspruch genommen werden." Exceptions: Mammographie-Screening and some Lungenkrebs-Früherkennung follow-up. Practical effect for BodyMap: MRI/CT (Radiologie), thyroid scintigraphy (Nuklearmedizin) and lab-only practices need a referral. | [C16], [C18] |
| What an Überweisung is for | § 24 Abs. 3 BMV-Ä: "Auftragsleistung", "Konsiliaruntersuchung", "Mitbehandlung" or "Weiterbehandlung". It is made out to a Fachgebiet, not a named doctor, "zur Gewährleistung der freien Arztwahl" (§ 24 Abs. 5). | [C16] |
| When an Überweisung helps: Terminservicestelle | § 75 Abs. 1a SGB V: the Terminservicestelle (TSS) must offer an appointment within one week, and the wait "darf vier Wochen nicht überschreiten" (three weeks for radiology). For a Facharzt appointment "eine Überweisung" is needed, except for Augenarzt and Frauenarzt appointments and Akutfälle. If no appointment is found, the TSS must offer an outpatient appointment in a hospital. | [C12], [C18] |
| Dringlichkeitscode | gesund.bund.de: in urgent cases the Hausarztpraxis can write "einen sogenannten Dringlichkeitscode ... (auch Vermittlungs- oder Überweisungscode genannt)" on the Überweisung; the TSS is reached at 116117 or online (116117-termine.de / 116117 app). KBV: Hausarzt, Augenarzt, Frauenarzt, Kinder- und Jugendarzt and the psychotherapeutische Sprechstunde need no code; other Fachgruppen need one. | [C17], [C9] |
| Walk-in hours at specialists | § 17 Abs. 1a/1c BMV-Ä and § 19a Ärzte-ZV: Vertragsärzte offer at least 25 Sprechstunden-hours a week; listed grundversorgende/wohnortnahe Facharzt groups must offer at least five hours a week "als offene Sprechstunden ohne vorherige Terminvereinbarung". BMV-Ä names these groups by EBM chapter (6, 7, 8, 9, 10, 14, 16, 18, 21, 26). Reading these as Augenheilkunde, Chirurgie, Frauenheilkunde, HNO, Haut, Kinder- und Jugendpsychiatrie, Neurologie/Nervenheilkunde, Orthopädie, Psychiatrie, Urologie is from the EBM chapter structure: **unverified** (EBM not fetched). Hausärzte (EBM chapter 3) are not on the list. gesund.bund.de says these specialists are "mindestens fünf offene Sprechstunden in der Woche anzubieten" (as worded on the page). | [C16], [C43], [C18] |
| Hausarztzentrierte Versorgung (HzV, "Hausarzttarif") | § 73b Abs. 3 SGB V: participation "ist freiwillig". Participants commit to use only their chosen Hausarzt and to see Fachärzte only on its Überweisung, "mit Ausnahme der Leistungen der Augenärzte und Frauenärzte"; direct use of a Kinder- und Jugendarzt is unaffected. Withdrawal within two weeks; then bound "mindestens ein Jahr". gesund.bund.de: participants must "immer zuerst die Hausärztin oder den Hausarzt aufsuchen". | [C14], [C18] |
| Primärarztsystem (coalition plan 2025) | **Planned only; no bill.** AOK G+G (6 Nov 2026): the Referentenentwurf has not been published; it was announced for summer, then end of November, and an SPD rapporteur now names "noch vor Weihnachten". No cabinet or Bundestag decision. The BMG list of laws and drafts (newest entry 26.11.2026) shows no primary-care bill. AOK's background page: planned Primärversorgungspraxen would steer access to specialists; dentists, gynecologists and eye doctors would stay directly accessible (as described by AOK, not quoted from the coalition agreement). Status as of 2026-12-02: not law, no published draft. The coalition agreement text itself was not fetched: **unverified** wording. | [C5], [C6], [C7] |

### 1.3 Same-day and out-of-hours care

| Option | What applies | Source |
|---|---|---|
| Hausarzt same day | Hausarztpraxen handle acute problems during opening hours. Many run an "Akutsprechstunde", but there is no legal duty for Hausärzte to offer open walk-in hours (they are not in the § 17 Abs. 1c BMV-Ä list). The term "Akutsprechstunde" as practice custom: **unverified** (no official page fetched). | [C16], [C19] |
| Ärztlicher Bereitschaftsdienst 116117 | For problems that arise while practices are closed, would normally go to a practice, and cannot wait until the next day. 116117 is staffed 24/7, free, no area code; subtitle "Medizinische Hilfe in der Nacht, am Wochenende und an Feiertagen". Examples on 116117.de: cold with fever above 39 °C, persistent vomiting or diarrhoea with poor fluid intake, severe throat or ear pain, acute urinary tract infection, acute back pain, acute abdominal pain. | [C8], [C20], [C22] |
| Bereitschaftspraxen | Walk-in out-of-hours practices (also "ärztlicher Notdienst" or "Notfallpraxen"), often on hospital grounds, open nights, weekends and holidays; finder at bereitschaftspraxen.116117.de and in the 116117 app. | [C8], [C9], [C22] |
| Home visits | A Bereitschaftsdienst doctor comes "bei Bedarf". | [C8], [C9], [C22] |
| Phone triage (SmED) | 116117 staff use the Strukturierte medizinische Ersteinschätzung in Deutschland (SmED) to judge urgency and the right place of care; it "does not make a diagnosis". The online version is the Patienten-Navi: "Es werden keine Diagnosen gestellt." Callers "erhalten eine Beratung, was nun zu tun ist". So 116117 gives routing advice, not medical diagnosis or treatment advice. Video consultations: some KVs offer them through their own services (e.g. KV Baden-Württemberg via docdirekt); nationwide video care via 116117 starts only with the Notfallreform (below). | [C9], [C10], [C11] |
| Terminservicestelle via 116117 | Same number, plus 116117-termine.de and the 116117 app, for appointments within the § 75 deadlines (1.2 above). | [C9], [C12] |
| Specialist out-of-hours services | Regional augenärztliche, HNO- or kinderärztliche Notdienste exist in some KV regions: **unverified** (no official page fetched that confirms this). Advise readers to ask 116117. | – |
| Notfallreform (status 2026-12-02) | **Passed, entering into force; new structures not yet running.** Bundestag passed the "Gesetz zur Reform der Notfallversorgung" on 15.10.2026; the Bundesrat approved it on 20.11.2026 ("Ein Antrag, den Vermittlungsausschuss anzurufen, fand keine Mehrheit"). It applies "grundsätzlich ab dem Tag nach der Verkündung", with many provisions taking effect later; the Bundesrat page gives no dates. Promulgation in the Bundesgesetzblatt was not confirmed: **unverified**. Content: Integrierte Notfallzentren (INZ) and KINZ at selected hospitals, with an Ersteinschätzungsstelle routing patients to a Kooperationspraxis or the KV-Notdienstpraxis; 116117 split into Terminservice and an "Akutleitstelle" with 24/7 phone or video care and arranged home visits ("aufsuchende Versorgung"); Akutleitstellen and 112 Rettungsleitstellen digitally linked; Notfallrettung becomes a GKV benefit in SGB V. BMG FAQ (future tense, no dates): INZ "24 Stunden am Tag geöffnet"; the INZ Notdienstpraxis opens weekends 9–21, Wed and Fri 14–21, Mon/Tue/Thu 18–21; target reachability for the Akutleitstelle 75 % of calls within 3 minutes, 90 % within 10. For content: write that INZ and Akutleitstellen are coming, and tell readers to use 116117, Bereitschaftspraxen and Notaufnahmen as they work now. | [C1], [C2], [C3], [C4] |

### 1.4 Emergency and helper numbers

| Number / service | Scope | Source |
|---|---|---|
| 112 | Notruf for Rettungsdienst and Feuerwehr; free, 24/7, also by fax and the NORA-Notruf-App. "Den Notruf sollten Sie nur wählen, wenn Lebensgefahr besteht oder bleibende Schäden nicht ausgeschlossen werden können." Examples on gesund.bund.de: shortness of breath, unconsciousness, heart attack signs (severe chest pain, breathlessness, cold sweat), sudden paralysis or speech disturbance, allergic shock, severe pain; also serious injuries and poisonings. In serious cases call 112 "oder ein Krankenhaus aufsuchen". | [C20], [C21], [C8] |
| 110 | Polizei. **Unverified**: no official page fetched (not listed on gesund.bund.de "Nummern für den Notfall"). | – |
| 116117 | Ärztlicher Bereitschaftsdienst and Terminservice, "bei dringenden medizinischen Problemen außerhalb der Sprechzeiten Ihrer Arztpraxis"; fax 0800 58 95 210; from abroad 0049 116 117. | [C20], [C8] |
| Giftnotruf | For life-threatening poisoning call 112. Regional 24-hour Giftinformationszentren (BVL list): Berlin, Giftnotruf der Charité 030 19240; Bonn, Informationszentrale gegen Vergiftungen 0228 19240; Erfurt (Mecklenburg-Vorpommern, Sachsen, Sachsen-Anhalt, Thüringen) 0361 730730; Freiburg, Vergiftungs-Informations-Zentrale 0761 19240; Göttingen, GIZ-Nord (Bremen, Hamburg, Niedersachsen, Schleswig-Holstein) 0551 19240; Mainz (Rheinland-Pfalz, Hessen, Saarland) 06131 19240; München, Giftnotruf München 089 19240. The BVL page names Länder only for the three joint centres. Which centre serves Berlin/Brandenburg, NRW, Baden-Württemberg and Bayern is not stated there: **unverified**. | [C23], [C20] |
| Zahnärztlicher Notdienst | Severe toothache or other dental emergencies outside hours: zahnärztlicher Notdienst, found through the KZBV overview of regional dental emergency services (gesund.bund.de). No single national number. | [C20], [C22] |
| Apothekennotdienst | About 1,100 of a little over 16,000 pharmacies are on duty each night by rota (ABDA). Find them with the "Apothekenfinder 22833" on aponet.de (official portal of German pharmacists); the online search is free and covers up to two weeks ahead. Pharmacies may charge "eine Notdienstgebühr von 2,50 Euro". Phone access: the 22833 number from mobiles and 0800 00 22833 from landlines are **unverified** (not on the pages fetched). | [C25], [C24], [C20] |
| Telefonseelsorge 116 123 and others | 24/7 crisis line, German only; MuTeS 030 44 35 09 821 (Turkish, Arabic, Urdu); Russian line 030 440 308 454; Nummer gegen Kummer 116 111. | [C20] |
| Unabhängige Patientenberatung (UPD) | Active in 2026, run by the Stiftung Unabhängige Patientenberatung Deutschland, a foundation set up by law. Free phone 0800 011 77 22, Mon–Fri daytime hours (no weekends); phone service since May 2024; 17 local offices plus online written advice. Topics: health insurance, patients' rights, treatment errors, medicines, orientation in the health system, explaining findings. Not an urgent medical advice line. Whether it gives individual medical recommendations is not stated: **unverified**. | [C33] |
| Official medical advice line | Germany has no national nurse or doctor advice line like NHS 111. 116117 gives triage and routing (SmED), not diagnoses. A 24/7 phone/video "Akutleitstelle" is legislated but not yet running (1.3). | [C9], [C10], [C4] |

### 1.5 Pharmacies (Apotheken)

| Point | What applies | Source |
|---|---|---|
| Apothekenpflicht | § 43 AMG: medicines not released for sale outside pharmacies may be dispensed to consumers "nur in Apotheken". | [C29] |
| Verschreibungspflicht | § 48 AMG: prescription medicines only "bei Vorliegen einer ärztlichen oder zahnärztlichen Verschreibung". | [C30] |
| What pharmacies do | Dispense verschreibungspflichtige, apothekenpflichtige and freiverkäufliche products; advise on use, side effects, interactions, storage and disposal; run Nacht- und Notdienste; some offer "eine erweiterte Medikationsberatung, Impfungen, Botendienste". Buy online only from registered providers with the EU safety logo. | [C32] |
| Pharmazeutische Dienstleistungen (pDL) | GKV entitlement (§ 129 Abs. 5e SGB V via VOASG). Five services: "Standardisierte Risikoerfassung hoher Blutdruck"; "Erweiterte Einweisung in die korrekte Arzneimittelanwendung mit Üben der Inhalationstechnik" (age 6+, on a new inhaler or device change); "Erweiterte Medikationsberatung bei Polymedikation" (at least 5 systemic long-term drugs); "Pharmazeutische Betreuung bei oraler Antitumortherapie"; "Pharmazeutische Betreuung von Organtransplantierten". That they are free for the patient is **unverified** (not stated on the ABDA pages). | [C26], [C27] |
| Vaccination in pharmacies | § 20c IfSG (current text): trained pharmacists may vaccinate adults ("das 18. Lebensjahr vollendet") with "Impfstoffen, die keine Lebendimpfstoffe sind". Those trained under the old rules may give flu and COVID-19 vaccines; other non-live vaccines need extra training. The text cites deadlines in 2026 (old training rules until 1 July 2026). The date this wider rule took effect is not shown: **unverified**. | [C28] |
| E-Rezept | Mandatory for prescription medicines "seit dem 1. Januar 2024". Redeem by inserting the eGK at the pharmacy, through the gematik E-Rezept app (NFC eGK + PIN), CardLink in a pharmacy app, or a paper printout of the access code. PKV handling is not covered on the page: **unverified**. | [C31] |

### 1.6 BodyMap department ids → German equivalents

Names follow the (Muster-)Weiterbildungsordnung 2018, version of 03.07.2026 [C34]. The 116117 Arztsuche category list could not be read (the page loads its search form by script) [C35], so category labels are **unverified**; the reader-facing labels below are those common on practice signs. "Direct?" is for GKV patients outside HzV. In HzV every Facharzt except Augen- and Frauenarzt needs the Hausarzt's Überweisung [C14]. An Überweisung with a code is needed for a TSS appointment except at Augen-, Frauen-, Kinder- und Hausarzt [C9], [C12].

| id | German name a reader sees (MWBO term in brackets) | Direct? | Usual route | Patient-facing place? |
|---|---|---|---|---|
| emergency | "Notaufnahme" / "Zentrale Notaufnahme (ZNA)" in a Krankenhaus; future "Integriertes Notfallzentrum (INZ)" | Yes, in emergencies | 112, or go yourself in serious cases [C21]; out of hours, non-life-threatening: 116117 first [C8] | Yes (hospital) |
| fever-clinic | No equivalent. "Fieberambulanz" was a COVID-19-era term; that none run now is **unverified** | – | Hausarzt by phone first; 116117 out of hours | **No local equivalent.** Replace with Hausarzt / 116117 |
| general-practice | "Hausarztpraxis", "Allgemeinmedizin" (Facharzt für Allgemeinmedizin), also "Innere Medizin – hausärztliche Versorgung" | Yes | First contact | Yes |
| cardiology | "Kardiologie", "Kardiologische Praxis" (Facharzt für Innere Medizin und Kardiologie) | Allowed | Hausarzt → Überweisung (NVL KHK: Hausarzt assesses chest pain, then refers [C39]) | Yes |
| respiratory | "Lungenfacharzt", "Pneumologie" (Innere Medizin und Pneumologie) | Allowed | Hausarzt → Überweisung (NVL Asthma/COPD [C40], [C41]) | Yes |
| gastroenterology | "Gastroenterologie", "Magen-Darm-Praxis" (Innere Medizin und Gastroenterologie) | Allowed | Hausarzt → Überweisung for endoscopy (editorial) | Yes |
| neurology | "Neurologie", older signs "Nervenarzt" (Facharzt für Neurologie) | Allowed | Hausarzt → Überweisung, or direct | Yes |
| endocrinology | "Endokrinologie und Diabetologie" (Innere Medizin und Endokrinologie und Diabetologie); for diabetes often "Diabetologische Schwerpunktpraxis" (Zusatz-Weiterbildung Diabetologie) | Allowed | Hausarzt → Überweisung | Yes, scarce |
| nephrology | "Nephrologie", often with a "Dialysezentrum" (Innere Medizin und Nephrologie) | Allowed | Hausarzt → Überweisung | Yes, rarely a first stop |
| hematology | "Hämatologie und Onkologie" (Innere Medizin und Hämatologie und Onkologie) | Allowed | Hausarzt → Überweisung | Yes, rarely a first stop |
| rheumatology | "Rheumatologie" (Innere Medizin und Rheumatologie); also "Orthopädie und Unfallchirurgie, Schwerpunkt Orthopädische Rheumatologie" | Allowed | Hausarzt/Orthopäde → Überweisung; long waits | Yes, scarce |
| general-surgery | "Chirurgie", "Chirurgische Praxis" (Allgemeinchirurgie; Viszeralchirurgie for hernias and the abdomen) | Allowed | Hausarzt → Überweisung, or direct | Yes |
| hepatobiliary-surgery | No outpatient specialty. Hospital "Klinik für Allgemein- und Viszeralchirurgie" (Viszeralchirurgie, Schwerpunkt Spezielle Viszeralchirurgie) | No (hospital) | Notaufnahme, or Krankenhauseinweisung from Hausarzt/Gastroenterologe | **No outpatient first stop** |
| vascular-surgery | "Gefäßchirurgie" (Facharzt für Gefäßchirurgie). Vein problems also "Angiologie" (Innere Medizin und Angiologie) or "Phlebologie" (Zusatz-Weiterbildung) | Allowed | Hausarzt → Überweisung; for DVT Angiologie/Phlebologie first, not Gefäßchirurgie (editorial) | Yes, but rarely the first stop |
| urology | "Urologie" (Facharzt für Urologie) | Yes, common | Direct or Hausarzt | Yes |
| orthopedics | "Orthopädie und Unfallchirurgie" (Facharzt für Orthopädie und Unfallchirurgie) | Yes, common | Direct or Hausarzt | Yes |
| spine-surgery | No Facharzt title. Spine surgery is done by Orthopädie und Unfallchirurgie (e.g. Schwerpunkt Spezielle Orthopädische Chirurgie) and Neurochirurgie; hospitals run "Wirbelsäulenzentrum" units | Via referral | Hausarzt/Orthopäde → Überweisung to Neurochirurgie or a hospital Wirbelsäulenzentrum (editorial) | **Not an outpatient first stop** |
| pain-management | Zusatz-Weiterbildung "Spezielle Schmerztherapie" (the MWBO has no "Schmerzmedizin" title); places: "Schmerzpraxis", "Schmerzambulanz" (hospital), "schmerztherapeutische Einrichtung" | Usually with Überweisung (whether that is mandatory is **unverified**) | Hausarzt/Facharzt → Überweisung for chronic pain | Yes, second-line |
| rehabilitation | "Physikalische und Rehabilitative Medizin" (Facharzt), Zusatz-Weiterbildungen "Rehabilitationswesen", "Physikalische Therapie". For patients: Physiotherapie on a doctor's Verordnung (GKV pays only if a doctor prescribes) [C37]; medical "Reha" is applied for from a Kostenträger (Krankenkasse or Rentenversicherung) with a doctor's Befundbericht; Anschlussheilbehandlung (AHB) after hospital; Zuzahlung up to €10/day [C36] | Physio: needs Verordnung (GKV). Reha: Antrag | Hausarzt/Facharzt → Heilmittelverordnung; Reha-Antrag | **Not a first-stop clinic.** Map to "Physiotherapie (auf Verordnung)" / "Reha (auf Antrag)" |
| dermatology | "Hautarzt", "Dermatologie" (Haut- und Geschlechtskrankheiten) | Yes, common | Direct or Hausarzt | Yes |
| gynecology | "Frauenarzt/Frauenärztin", "Gynäkologie" (Frauenheilkunde und Geburtshilfe) | Yes, also in HzV and without TSS code | Direct | Yes |
| ophthalmology | "Augenarzt", "Augenheilkunde" (Facharzt für Augenheilkunde) | Yes, also in HzV and without TSS code | Direct; out of hours: Augenklinik / Notaufnahme (editorial) | Yes |
| ent | "HNO-Arzt", "Hals-Nasen-Ohrenheilkunde" (Facharzt für Hals-Nasen-Ohrenheilkunde) | Yes, common | Direct or Hausarzt | Yes |

Ids with no German patient-facing equivalent: **fever-clinic** (none), **hepatobiliary-surgery** (hospital only), **spine-surgery** (hospital or Neurochirurgie/Orthopädie, by referral), **rehabilitation** (Physiotherapie on Verordnung or a Reha on Antrag, not a clinic you walk into). **pain-management** exists but is second-line by referral. Current German labels to fix: "Fieberambulanz" (does not exist), "Schmerzambulanz" (hospital-only; a practice is "Schmerzpraxis"), "Wirbelsäulenchirurgie" and "Leber- und Gallenchirurgie" (not outpatient specialties), "Orthopädie" (correct title is "Orthopädie und Unfallchirurgie"), "Gynäkologie" (fine, but readers say "Frauenarzt").

Radiology note: imaging exams the site lists (MRI, CT, scintigraphy) are done by Radiologie/Nuklearmedizin only on Überweisung [C16]. Readers cannot book an MRI themselves under GKV.

### Sources for sections 1 and 3 (checked 2026-12-02)

- [C1] BMG, "Bundestag beschließt Notfallreform" (press release, 15.10.2026). https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/bundestag-beschliesst-notfallreform
- [C2] BMG, "Gesetz zur Reform der Notfallversorgung \| BMG" (Chronik, Stand 20.11.2026). https://www.bundesgesundheitsministerium.de/service/gesetze-und-verordnungen/detail/notfallreform
- [C3] Bundesrat, "Rückblick auf die Plenarsitzung am 20. November 2026", section "Bundesrat billigt Notfallreform". https://www.bundesrat.de/DE/plenum/bundesrat-kompakt/26/1070/1070-pk.html
- [C4] BMG, "Fragen und Antworten zur Reform der Notfallversorgung \| BMG". https://www.bundesgesundheitsministerium.de/service/gesetze-und-verordnungen/guv-21-lp/notfallreform/faq-notfallreform
- [C5] AOK-Bundesverband, G+G Update, "Primärversorgung: Ärzte warnen vor „Riesenbauchlandung“" (06.11.2026). https://www.aok.de/pp/gg/update/primaerversorgung-virchowbund/ (a statutory insurer's news service, not a government source)
- [C6] AOK, "Gesetz für Primärarztversorgung in Planung" (undated, © 2026). https://www.aok.de/pp/selbsthilfe/inkontakt/gesetz-primaerarztversorgung/
- [C7] BMG, "Gesetze und Verordnungen" list (newest entry 26.11.2026). https://www.bundesgesundheitsministerium.de/service/gesetze-und-verordnungen
- [C8] KBV / 116117.de, page on the ärztlicher Bereitschaftsdienst, subtitle "Medizinische Hilfe in der Nacht, am Wochenende und an Feiertagen". https://www.116117.de/de/aerztlicher-bereitschaftsdienst.php
- [C9] KBV, "Der Patientenservice 116117". https://www.kbv.de/positionen/dossiers/notfallversorgung/patientenservice-116117
- [C10] KBV, "116117.de - Patienten-Navi". https://www.116117.de/de/patienten-navi.php
- [C11] KV Baden-Württemberg, "Akute medizinische Hilfe". https://www.kvbawue.de/patienten/patientenservice-116117/akute-medizinische-hilfe
- [C12] § 75 SGB V (Abs. 1a, 1b). https://www.gesetze-im-internet.de/sgb_5/__75.html
- [C13] § 76 SGB V "Freie Arztwahl". https://www.gesetze-im-internet.de/sgb_5/__76.html
- [C14] § 73b SGB V "Hausarztzentrierte Versorgung". https://www.gesetze-im-internet.de/sgb_5/__73b.html
- [C15] § 73 SGB V "Kassenärztliche Versorgung". https://www.gesetze-im-internet.de/sgb_5/__73.html
- [C16] KBV / GKV-Spitzenverband, "Bundesmantelvertrag – Ärzte vom 1. November 2026" (§ 13 Abs. 3–4, § 17 Abs. 1a–1c, § 24). https://www.kbv.de/documents/infothek/rechtsquellen/bundesmantelvertrag/bmv-aerzte.pdf
- [C17] gesund.bund.de (BMG), "Andere fachärztliche Betreuung". https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/aerztliche-betreuung/andere-fachaerztliche-betreuung
- [C18] gesund.bund.de (BMG), "Arztwahl und Terminsuche". https://gesund.bund.de/arztwahl-und-terminsuche
- [C19] gesund.bund.de (BMG), "Hausärztliche Versorgung". https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/aerztliche-betreuung/hausaerztliche-versorgung
- [C20] gesund.bund.de (BMG), "Nummern für den Notfall". https://gesund.bund.de/notfallnummern
- [C21] gesund.bund.de (BMG), "Notruf und Notaufnahme" (title from site navigation). https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/notfaelle/notruf-und-notaufnahme
- [C22] gesund.bund.de (BMG), "Ärztlicher Bereitschaftsdienst" (title from site navigation). https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/notfaelle/aerztlicher-bereitschaftsdienst
- [C23] BVL, "Liste der Giftnotrufzentralen und Giftinformationszentren in Deutschland und Österreich". https://www.bvl.bund.de/giftnotruf
- [C24] aponet.de (Avoxa / German pharmacists' portal), "Apotheken-Notdienst in der Nähe - jetzt finden \| aponet.de". https://www.aponet.de/apotheke/notdienstsuche
- [C25] ABDA, "Nacht- und Notdienst \| ABDA". https://www.abda.de/apotheke-in-deutschland/was-apotheken-leisten/immer-erreichbar-sein/nacht-und-notdienst/
- [C26] ABDA, Pharmazeutische Dienstleistungen topic page. https://www.abda.de/pharmazeutische-dienstleistungen/
- [C27] ABDA, Pharmazeutische Dienstleistungen, "Fragen und Antworten". https://www.abda.de/pharmazeutische-dienstleistungen/fragen-und-antworten/
- [C28] § 20c IfSG "Durchführung von Schutzimpfungen durch Apotheker". https://www.gesetze-im-internet.de/ifsg/__20c.html
- [C29] § 43 AMG "Apothekenpflicht". https://www.gesetze-im-internet.de/amg_1976/__43.html
- [C30] § 48 AMG "Verschreibungspflicht". https://www.gesetze-im-internet.de/amg_1976/__48.html
- [C31] BMG, E-Rezept page (page title not captured). https://www.bundesgesundheitsministerium.de/e-rezept
- [C32] gesund.bund.de (BMG), "Apotheken" (title from site navigation). https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/arzneimittel/apotheken
- [C33] Stiftung Unabhängige Patientenberatung Deutschland, homepage. https://www.patientenberatung.de/
- [C34] Bundesärztekammer, "MWBO 2018 - Bundesärztekammer" and PDF "(Muster-)Weiterbildungsordnung 2018 in der Fassung vom 03.07.2026". https://www.bundesaerztekammer.de/themen/aerzte/aus-fort-und-weiterbildung/aerztliche-weiterbildung/muster-weiterbildungsordnung ; https://www.bundesaerztekammer.de/fileadmin/user_upload/BAEK/Themen/Aus-Fort-Weiterbildung/Weiterbildung/20260703_Muster-Weiterbildungsordnung_MWBO_.pdf
- [C35] KBV, "Arzt- und Psychotherapeutensuche" (category list not readable without script). https://arztsuche.116117.de/
- [C36] gesund.bund.de (BMG), "Medizinische Rehabilitation". https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/reha-und-kur/medizinische-rehabilitation
- [C37] gesund.bund.de (BMG), "Physiotherapie". https://gesund.bund.de/wege-im-gesundheitswesen/erwachsenenleben/physiotherapie-und-co/physiotherapie
- [C38] NVL-Programm (BÄK, KBV, AWMF), "Patientenleitlinie zur Nationalen VersorgungsLeitlinie Bluthochdruck, Version 1.0, 2024" (pp. 87–88, 93). https://www.leitlinien.de/themen/hypertonie/patientenleitlinie/patientenleitlinie-bluthochdruck
- [C39] NVL-Programm, "Patientenleitlinie zur Nationalen VersorgungsLeitlinie Chronische Koronare Herzkrankheit: KHK, Version 4.0, 2023" (pp. 21–22, 89–90). https://www.leitlinien.de/themen/khk/patientenleitlinie/patientenleitlinie-chronische-koronare-herzkrankheit-khk
- [C40] NVL-Programm, "Patientenleitlinie zur Nationalen VersorgungsLeitlinie Asthma, 3. Auflage, 2021" (chapter 9 Langzeitbetreuung). https://www.leitlinien.de/themen/asthma/patientenleitlinie/patientenleitlinie
- [C41] NVL-Programm, "Patientenleitlinie zur Nationalen VersorgungsLeitlinie COPD, 2. Auflage, 2022" (Hausärztliche Versorgung). https://www.leitlinien.de/themen/copd/patientenleitlinie/patientenleitlinie-copd
- [C42] NVL-Programm, "PatientenLeitlinie zur Nationalen VersorgungsLeitlinie Nicht-spezifischer Kreuzschmerz, 2. Auflage, November 2017" (p. 30). https://www.leitlinien.de/themen/kreuzschmerz/patientenleitlinie/patientenleitlinie-kreuzschmerz
- [C43] § 19a Ärzte-ZV. https://www.gesetze-im-internet.de/zo-_rzte/__19a.html
- [C44] NVL-Programm, "Hypertonie — Leitlinien.de". https://www.leitlinien.de/themen/hypertonie
- [C45] KBV, "116117 Terminservice: Arzttermine für gesetzlich Versicherte online buchen" (only the title was readable). https://www.116117-termine.de/

Research limits: the session's web-search quota ran out partway through. Later checks used only direct fetches of known official URLs, and a few points stayed **unverified** (110; specialist out-of-hours services; phone access to 22833; which Länder the Berlin, Bonn, Freiburg and München Giftnotrufe serve; PKV referral rules; Notfallreform promulgation date; 116117 Arztsuche category labels; Schmerztherapie referral requirement; Hebamme role; EBM chapter-to-specialty mapping; date of the § 20c IfSG change; pDL cost; UPD medical-advice scope; "Akutsprechstunde"; Fieberambulanzen no longer existing; coalition-agreement wording).


## 2. Body readings

### 2.00 Overview of the ten readings

| Reading | Guideline or source that applies in Germany | Units (primary; secondary) | Bands for Germany, in short | Detail |
|---|---|---|---|---|
| blood-pressure | NVL Hypertonie, Version 1.0, 2023, AWMF nvl-009 (BÄK/KBV/AWMF), valid to 2028 [VA1][VA2]. Deutsche Hochdruckliga patient material (ESH 2023 categories) [VA3]. ESC 2024 / DGK Pocket-Leitlinie in a note only [VA7] | mmHg | Optimal < 120 und < 80; Normal 120–129 und/oder 80–84; Hochnormal 130–139 und/oder 85–89; Grad 1 140–159/90–99; Grad 2 160–179/100–109; Grad 3 ≥ 180/≥ 110. Higher category wins. Office readings only. Home ≥ 135/85 and ABPM 24 h ≥ 130/80 are diagnostic thresholds, not grades. Entgleisung > 180/110; Notfall = high BP plus acute symptoms. Low BP: no German number | 2.1 |
| heart-rate | gesund.bund.de "Herzrhythmusstörung" (60–80/min) [VB1]; IQWiG "Vorhofflimmern" (60–90/min) [VB2] | /min ("Schläge pro Minute") | Normal resting pulse 60–80 or 60–90 (the two sources differ). < 60 and > 100 are convention only: no German official number found | 2.6.1 |
| heart-rhythm | S3-Leitlinie Vorhofflimmern, AWMF 019-014, Version 1.1, Stand 14.04.2025 [VB4]; ESC/DGK Pocket-Leitlinie Vorhofflimmern 2024 [VB3] | Category | Sinusrhythmus / Vorhofflimmern / Vorhofflimmern mit Notfallzeichen. Diagnosis only by a doctor reading an ECG of ≥ 30 s. A watch pulse (PPG) alert always needs an ECG. No general smartwatch screening | 2.6.2 |
| spo2 | No home reference. The S3 "Sauerstoff in der Akuttherapie beim Erwachsenen" (AWMF 020-021, 2021) is expired (valid to 30.06.2024) and under revision [VB5] | % | In-hospital targets: 92–96 %; 88–92 % with hypercapnia risk (COPD). The 95/92/88 home levels are MedlinePlus, with no German counterpart | 2.6.3 |
| body-temperature | IQWiG "Wie wird die Körpertemperatur geregelt und was ist Fieber?" [VA20]; "Fieber messen bei Kindern" [VA22] | °C, decimal comma | Erhöhte Temperatur 37,5–< 38; Fieber ≥ 38; hohes Fieber ≥ 39,5; sehr hohes Fieber ≥ 41 (core temperature). Rectal is the most accurate site, ear is reliable from age 1, armpit reads about 0,7 °C low. Hypothermia < 35 °C: no German source found | 2.4 |
| blood-glucose | DDG-Praxisempfehlung "Definition, Klassifikation, Diagnostik …: Update 2025" [VA13]; NVL Typ-2-Diabetes, Version 3.0, 2023 [VA14] | mg/dl and mmol/l both in official use (DDG lists mmol/l first, NVL mg/dl first); HbA1c in mmol/mol and % | Normal fasting < 100 mg/dl (< 5,6); abnorme Nüchternglukose 100–125 (5,6–6,9); diabetes ≥ 126 (≥ 7,0), oGTT 2 h ≥ 200 (≥ 11,1), HbA1c ≥ 48 mmol/mol (≥ 6,5 %). Two different measures needed. Venous blood only. DEGAM dissent: 110 mg/dl. Hypo: IQWiG < 60 mg/dl (3,3); DDG levels unverified | 2.2 |
| respiratory-rate | No German official adult range. S3 ambulant erworbene Pneumonie (AWMF 020-020, 2021) gives disease thresholds only [VB6] | /min | Keep 12–20 as an international reference. With pneumonia, > 24/min means unstable and ≥ 30/min is a CRB-65 point | 2.6.4 |
| hrv | None found | ms | No population band. Compare with your own baseline. Apple's German label is "HFV" | 2.6.5 |
| sleep-breathing | DGSM S3 AWMF 063-001 (could not be read); G-BA MVV-RL Anlage I Nr. 3 sets the diagnostic route [VB11] | AHI, events per hour | AHI 5/15/30 grades **unverified** in German text. Home Polygraphie is the mandated first test (Stufe 3); Polysomnographie comes only if that leaves the decision open (Stufe 4) | 2.6.6 |
| body-weight | Deutsche Adipositas-Gesellschaft "Definition von Adipositas" (WHO 2000 classes) [VA19]; S3 Adipositas AWMF 050-001, Version 2024 (text not read) [VA18] | kg, cm, kg/m² | Untergewicht < 18,5; Normalgewicht 18,5–< 25; Präadipositas 25–< 30; Adipositas Grad I 30–< 35, II 35–< 40, III ≥ 40. Abdominale Adipositas: waist ≥ 102 cm (men) / ≥ 88 cm (women) | 2.3 |

Sections 2.0–2.5 give the detail for blood pressure, glucose, weight and temperature. Section 2.6 covers the other six readings and 2.7 covers devices for all ten. The sources for 2.0–2.5 (`[VA#]`) and for 2.6–2.7 (`[VB#]`) are listed at the end of section 2.

### 2.0 BP, glucose, weight, temperature: what the site says now

| id | Current standard (EN and DE overlay) | Current bands | China-specific or foreign items to replace |
|---|---|---|---|
| blood-pressure | China 2024 hypertension guideline (office grades); AHA for low BP; China + AHA for emergency | Low (<90 or <60) · Normal (<120 and <80) · High-normal (120–139 / 80–89) · Grade 1–3 (140/90, 160/100, ≥180/≥110) · Hypertensive emergency (>180 and/or >120 + symptoms) | "Hochnormal" here starts at 120/80. In the German usage (ESH/DHL), "hochnormal" means 130–139/85–89, so the same label would mean a different range. The China 3-day office rule needs replacing. The AHA ">180/120" emergency threshold needs replacing. The orthostatic rule says "more than 20/10", but German sources use "≥ 20/≥ 10". The mercury device statement comes from the Chinese guideline. MSD sources must go (rule 4). The China treatment target "<140/90, further <130/80" needs replacing. |
| blood-glucose | Chinese Diabetes Society 2024 (WHO 1999) | Hypo level 3/2/1 (3.0/3.9) · Normal fasting 3.9–<6.1 · IFG 6.1–<7.0 · Diabetes (≥7.0; 2-h ≥11.1; random ≥11.1 with symptoms) · Crisis (HHS ≥33.3; DKA) | The IFG lower limit is **6.1** on the site but **5.55/5.6 mmol/l (100 mg/dl)** in DDG/NVL. The unit is mmol/L only, but German readers see mg/dl at least as often. The rule that one result plus a repeat test confirms is Chinese/WHO; DDG/NVL require two different pathological measures. HbA1c is given only in %. |
| body-weight | China WS/T 428-2013 | Underweight <18.5 · Normal 18.5–<24.0 · Overweight 24.0–<28.0 · Obesity ≥28.0 | **The BMI cutoffs 24/28 must become 25/30** (WHO), and obesity grades I–III must be added. **The waist cutoffs 90/85 (central obesity) and 85/80 (pre-central) must become ≥102/≥88 cm.** The waist-measuring landmark (mid-axillary line, midpoint rib–iliac crest) comes from the Chinese standard. The 80+ BMI 22.0–26.9 rule (WS/T 868-2025) is Chinese. The NHS Asian cutoffs note is UK-specific. The DE label "Starkes Übergewicht (Adipositas)" is non-standard. |
| body-temperature | Chinese textbook *Diagnostics*: oral fever grades; NHS for hypothermia | Hypothermia <35.0 · Normal (oral) 36.3–37.2 · Low-grade 37.3–38.0 · Moderate 38.1–39.0 · High 39.1–41.0 · Hyperpyrexia >41.0 | **The Chinese oral grades (37.3 / 38.1 / 39.1) do not match German patient information.** IQWiG uses erhöhte Temperatur 37,5–38, Fieber ≥ 38, hohes Fieber ≥ 39,5 and sehr hohes Fieber 41 °C, all referring to body-core temperature. "Oral" as the reference site is uncommon in Germany: IQWiG names rectal as the most accurate site, with ear from age 1. The NHS fever note is UK-specific. |

`src/lib/blood-pressure.ts` hard-codes systolic floors 120/140/160/180, diastolic floors 80/90/100/110, a higher-of-two rule, and a low exception (<90 or <60) applied only when the higher-of-two band is "normal".

---

### 2.1 Blood pressure

#### 2.1.1 Applicable guidelines in Germany

| Document | Issuer | Edition | Status | Defines categories? |
|---|---|---|---|---|
| **Nationale VersorgungsLeitlinie Hypertonie**, Langfassung Version 1.0, AWMF-Register-Nr. nvl-009 [VA1][VA2] | BÄK, KBV, AWMF (NVL-Programm); DHL and DGK took part | Published 29.06.2023, valid to 29.06.2028; no update 2024–2026 listed [VA2] | In force; the German national care guideline | Yes. **Grade 1–3 plus isolierte systolische Hypertonie** only. It defines no optimal/normal/hochnormal rows and says it follows the 2018 ESC/ESH guideline [VA1, Tab. 2] |
| **ESH 2023 Guidelines** (Mancia et al., J Hypertens 2023, PMID 37345492) | European Society of Hypertension | 2023 | DHL "begrüßt" it and bases its patient advice on it [VA5][VA6] | Yes: optimal / normal / hochnormal / Grad 1–3. The full text could not be fetched (paywall); the thresholds below come from the DHL 2026 poster [VA3] and the 2018 ESC/ESH table reproduced in a Landesärztekammer CME [VA9] |
| **2024 ESC Guidelines for the management of elevated blood pressure and hypertension**, German as DGK **Pocket-Leitlinie "Erhöhter Blutdruck und Hypertonie (Version 2024)"** [VA7] and **DGK-Kommentar** (Kardiologie 2025;19:206–214) [VA8] | ESC; DGK translation and commentary | 2024 (DGK pocket 2025) | Adopted by the DGK for cardiology practice | Yes: **Nicht-erhöhter Blutdruck < 120/70, Erhöhter Blutdruck 120/70–< 140/90, Hypertonie ≥ 140/90**. The pocket says the 2018 "optimal/normal" and "Grade I–III" categories "sind aufgegeben worden" [VA7] |

**What German bodies use for patients (as of 2026-12-02):**
- The **DHL 2026 patient poster** still uses the ESH scheme: Optimal < 120 und < 80; Normal 120–129 und/oder 80–84; Hochnormal 130–139 und/oder 85–89; Bluthochdruck ab 140 und/oder ab 90. It adds: "Die Zahlen beziehen sich auf die in der Arztpraxis oder Klinik gemessenen Blutdruckwerte." [VA3]. The DHL has not adopted the ESC 2024 three-category scheme in its patient material.
- The **NVL Hypertonie** (2023) has not adopted it either. The NVL is the national guideline and predates ESC 2024. Its target corridor is < 140/90 as "ideal", min. 120/70 and max. 160/90 [VA1, Abb. 3].
- The **DGK** publishes the ESC scheme in German. Its own footnote criticises the new category: it "kann zur Steigerung der sog. ‚Awareness' … beitragen", but "wird … eine neue diagnostische Kategorie etabliert, die … einer dringend notwendigen Vereinfachung des klinischen Managements … entgegenwirken könnte" [VA7, footnote 2].
- **gesund.bund.de** (BMG portal, with IQWiG, Stand 05.03.2026) tells patients "Ein normaler Blutdruck liegt bei Erwachsenen unter 140 zu 90" and diagnoses Bluthochdruck at "140 mmHg oder darüber" systolic or "90 mmHg oder darüber" diastolic. Another sentence on the same page says "über 140 … über 90", so the page is internally inconsistent about the operator [VA10].

**Recommendation for a German patient-facing classifier:** use the **NVL Hypertonie 2023 grades** for ≥ 140/90, because the NVL is the national guideline and the DHL and gesund.bund.de also use 140/90. Below 140/90, use the **ESH/DHL sub-bands** (optimal / normal / hochnormal), because the DHL shows them to patients and the NVL text uses the word "hochnormal" by reference to ESC/ESH 2018 [VA1, ch. 3]. Mention the ESC 2024 three-category scheme in a note only, as the DGK/ESC view, and do not use it for banding. Reasons:
1. The NVL, the DHL and the BMG portal agree on 140/90.
2. The ESC "erhöht" band (120–139 / 70–89) disagrees with the DHL "normal/hochnormal" bands, and German patient material does not use it.
3. The NVL is valid until 2028.

Re-check if an NVL update or a DHL statement adopting ESC 2024 appears.

#### 2.1.2 Classification rule to code (office, seated, adults)

Setting: **office (Praxis) measurement only**, seated after ≥ 5 min rest [VA1, Tab. 2 footnote 1, Tab. 4]. ESC/ESH 2018 footnote, reproduced in [VA9]: "Die BP-Kategorie ist definiert gemäß klinischem BP im Sitzen und durch den **jeweils höchsten Blutdruckwert, sei er systolisch oder diastolisch**." The same table says the same classification applies "für alle Altersstufen ab 16 Jahren" [VA9].

| Band id (proposed) | German label | Systolic (mmHg) | | Diastolic (mmHg) | Source |
|---|---|---|---|---|---|
| optimal | Optimal | < 120 | **und** | < 80 | DHL [VA3]; ESC/ESH 2018 [VA9] |
| normal | Normal | 120–129 | und/oder | 80–84 | [VA3][VA9] |
| high-normal | Hochnormal | 130–139 | und/oder | 85–89 | [VA3][VA9] |
| grade-1 | Hypertonie Grad 1 | 140–159 | und/oder | 90–99 | NVL Tab. 2 [VA1] |
| grade-2 | Hypertonie Grad 2 | 160–179 | und/oder | 100–109 | [VA1] |
| grade-3 | Hypertonie Grad 3 | ≥ 180 | und/oder | ≥ 110 | [VA1] |
| (flag) | Isolierte systolische Hypertonie | ≥ 140 | **und** | < 90 | [VA1]. "wird entsprechend der Messwerte des systolischen Blutdruckes ebenfalls in Schweregrade 1, 2 und 3 unterteilt" |

Code form (integers, office):
- `sysLevel = 0 if s<120; 1 if s<130; 2 if s<140; 3 if s<160; 4 if s<180; else 5`
- `diaLevel = 0 if d<80; 1 if d<85; 2 if d<90; 3 if d<100; 4 if d<110; else 5`
- `band = max(sysLevel, diaLevel)`. This is the higher-category rule [VA9].
- `isolatedSystolic = s >= 140 && d < 90`. The grade still comes from the systolic value, so the band stays `max(...)` and ISH is a label shown next to the band, not a separate index. ESH 2023 also lists "isolierte diastolische Hypertonie" (< 140 and ≥ 90) as a label. That is **unverified**, because the ESH 2023 full text was not fetched.
- Changes from the current code: the floors become systolic **120/130/140/160/180** and diastolic **80/85/90/100/110**, which adds one band. The band currently labelled "High-normal" at 120–139/80–89 must not keep the label "Hochnormal".

**Out-of-office thresholds (diagnosis of hypertension, not grading)**. The grades apply to office values only. Out of office, there is one threshold per method [VA1, Tab. 4; VA7, Tab. 3]:

| Method | German name | Protocol | Hypertension if |
|---|---|---|---|
| Home | Heimblutdruckmessung / Blutdruckselbstmessung (HBPM) | ≥ 5 min rest, seated; 2 readings 1–2 min apart, upper arm, morning + evening; mean of all readings over **7 days** [VA1] | mean **≥ 135/85** [VA1][VA7] |
| 24-h ambulatory | Langzeitblutdruckmessung (ABPM) | daytime every 15–30 min, night every 30–60 min, ≥ 70 % valid [VA7] | 24-h mean **≥ 130/80**; daytime **≥ 135/85**; night **≥ 120/70** [VA1][VA7] |
| Office (NVL variant 1) | Praxisblutdruckmessung | 3 readings 2 min apart; mean of 2nd and 3rd | **≥ 140/90** [VA1] |
| Office (NVL variant 2) | – | upper arm; if abnormal, repeat after 5 min seated rest; last value counts | **≥ 140/90** [VA1] |

Diagnostic pathway in the NVL: an office reading first. If hypertension is still suspected, confirm with ABPM. If ABPM is not possible, use home measurement, and if that is not possible either, repeat the office measurement after 3–4 weeks. This summary is taken from the NVL-based CME [VA9], which matches NVL Empfehlung 3-x. The current site's Chinese rule "3 different days" has no NVL equivalent.

Targets (office) [VA1, Abb. 3]: "ideal" **< 140/90**, individual corridor min. 120/70 to max. 160/90. For home measurement and the ABPM daytime mean, subtract 5 mmHg; for the ABPM 24-h mean, subtract 10 mmHg. The DHL patient advice follows ESH 2023: < 130/80 for ages 18–64 and < 140/80 from 65; at home "von beiden Werten … jeweils 5 mm Hg abziehen" [VA6]. ESC/DGK: systolic 120–129 for most treated adults [VA7]. The current site's China target text must be replaced.

#### 2.1.3 Hypertensive Entgleisung / Notfall (German definitions)

NVL Hypertonie 2023, Abb. 6 and Empfehlungen 7-11 to 7-14 [VA1]:

| German term | Definition | Action |
|---|---|---|
| **Hypertensive Entgleisung** (ohne akute Begleitsymptome) | "RR **> 180/110** mmHg ohne akute Begleitsymptome" | "Kontrollmessung nach etwa 30 min Abwarten in einer Ruhesituation" (7-11). If it persists after 30 min rest, lower BP moderately by adjusting the oral medication (7-12). Avoid short-acting or sublingual drugs (7-13). This is not an emergency for a patient-facing page: see the doctor the same day or soon. |
| **Hypertensiver Notfall** | "akuter starker Blutdruckanstieg, **oft** mit RR > 180/110 mmHg **und akuten Begleitsymptomen** (z. B. Ruhedyspnoe, V. a. Schlaganfall, ACS, Aortendissektion, Lungenödem, rasch progrediente oder neu aufgetretene Nierenkrankheit, akute schwere Blutung o. ä.)" | "soll eine umgehende Krankenhauseinweisung erfolgen" (7-14). For a patient page this means calling 112. |

- The NVL uses a strict "> 180 / > 110", while its own Grad 3 starts at "≥ 180 / ≥ 110". The figure writes "> 180 mmHg systolisch / > 110 mmHg diastolisch". Treat the "/" as "or", because that matches the grade "und/oder" logic.
- **The current site's "> 180 and/or > 120" (AHA) is not the German threshold. Use > 180/110.** The ≥ 180/120 figure appears in MSD-derived German pages only. Do not use it.
- The NVL definition says "oft", so the number is not required. Organ-damage symptoms are what define the emergency. The classifier must never infer "Notfall" from numbers alone. This matches the current code comment.
- ESC/DGK: fundoscopy "bei einem Blutdruck von > 180/110 mmHg zur Abklärung von hypertensiven Notfällen" [VA7]. In pregnancy, "≥ 160 mmHg oder … ≥ 110 mmHg … kann auf einen Notfall hinweisen" [VA7].
- gesund.bund.de defines no crisis threshold and only mentions dizziness and visual disturbances at extremely high values [VA10].

#### 2.1.4 Low blood pressure (Hypotonie)

- **No German guideline defines a numeric adult cutoff.** The NVL, the DGK pocket and gesund.bund.de give none [VA1][VA7][VA10][VA11].
- Deutsche Herzstiftung (press release 31.08.2020): hypotension "wenn der systolische (obere) Blutdruckwert unter **110 mmHg** liegt", regardless of the diastolic value. It is mostly harmless; see a doctor if symptoms are distressing [VA12].
- Claims of "< 100/60 (Frauen) / < 110/70 (Männer)" come only from insurer and pharmacy pages seen as search snippets (TK, aponet, Beurer): **unverified**. "< 100 systolic" is Austrian (gesundheit.gv.at) and not applicable.
- The current site's "< 90 or < 60" (AHA) has **no German source**.
- **Recommendation:** keep the low band as information, linked to symptoms, and say there is no fixed German threshold. If a number is needed, cite the Herzstiftung's < 110 systolic as an orientation value, and do not call the band a diagnosis. Do not let the low exception override a raised diastolic. The current code already applies it only when the max band is "normal".

#### 2.1.5 Orthostatic hypotension

ESC 2024 / DGK pocket [VA7]: "Abfall des systolischen Blutdrucks um **≥ 20 mmHg** und/oder des diastolischen Blutdrucks um **≥ 10 mmHg** eine und/oder 3 Minuten nach dem Aufstehen", tested after 5 min lying or sitting. It should be checked at first diagnosis and when symptoms suggest it. The site says "more than 20 / more than 10" and must change to "≥". gesund.bund.de describes it without numbers: "kurz nach dem Aufstehen", symptoms "bis zu 30 Minuten nach dem Aufstehen" [VA11]. The NVL says that in orthostatic hypotension monitoring is done standing [VA1, Tab. 4 footnote].

#### 2.1.6 Measurement technique notes that differ from the current text

| Topic | German source says | Current site |
|---|---|---|
| Device type | DHL: "Für die Blutdruckmessung zu Hause werden vor allem **Oberarmmessgeräte** empfohlen". Wrist devices are possible but depend strongly on arm position [VA4]. DHL device list: "Da die Gefäßquerschnitte am Handgelenk kleiner als am Oberarm sind" errors arise more easily; for children "Geräte am Handgelenk sind nicht empfehlenswert" [VA4b]. DHL poster: "Handgelenkgeräte auf der Brust ablegen" (wrist at heart level) [VA3]. | Upper arm; mentions Chinese guideline. Keep upper arm, drop China. |
| Validation | DHL **Prüfsiegel**: the DHL tests accuracy on behalf of manufacturers and lists approved devices (www.hochdruckliga.de/betroffene/blutdruckmessgeraete) [VA1, ch. 3.1.2][VA4b]. The list has 56 devices (51 Oberarm, 5 Handgelenk), with entries up to 2026 [VA4b]. ESC/DGK also names stridebp.org and validatebp.org [VA7]. The NVL recommends advice on validated devices, e.g. in the pharmacy (Apotheke) [VA1]. | "validated" without a German reference. |
| Home protocol | DHL poster: twice daily, morning and evening, before tablets; 30 min after exertion; cuff at heart level; **2 readings ≥ 1 min apart**; diary for **7 days (2 morning + 2 evening)** [VA3]. DHL page: for monitoring "Jeden Monat eine Woche lang zweimal täglich messen – morgens und abends" [VA4]. DHL press release: discard day-1 readings and compare the mean with the target [VA6]. NVL: mean of all readings over 7 days [VA1]. ESC/DGK: at least 3, ideally 7 days; morning readings before breakfast and medicines, not immediately after waking [VA7]. | Site has 2 readings 30–60 s apart (China). Change to 1–2 min. |
| Office protocol | NVL: 3 readings 2 min apart, mean of 2nd + 3rd (variant 1) [VA1]. Both arms at first visit, higher arm counts [VA10]. | Similar; source change. |
| Atrial fibrillation | Most oscillometric devices are not validated in AF; consider auscultatory measurement [VA7]. | Not mentioned. |
| Cuff size | DHL: fit cuff to arm circumference (klein/normal/groß) [VA3]; conical cuff for very muscular arms [VA4]. | China cutoffs 24/32 cm: **unverified** for Germany; replace with "passende Manschette laut Gerät". |
| Mercury devices | The NVL and the DHL do not discuss them. The EU banned mercury blood pressure devices for consumers (Directive 2007/51/EC, from 3 April 2009) [VA23]. | "Guideline does not recommend mercury monitors" (China). |

#### 2.1.7 Units

- Home devices and medical reports: **mmHg** only, written "mmHg" or "mm Hg" [VA1][VA3][VA7]. Pulse in "/min" or "Schläge pro Minute".
- Write values as "135/85 mmHg"; German readers say "135 zu 85" [VA10]. There is no decimal issue.

---

### 2.2 Blood glucose

#### 2.2.1 Applicable guidelines

| Document | Issuer | Edition | Notes |
|---|---|---|---|
| **DDG-Praxisempfehlung "Definition, Klassifikation, Diagnostik und Differenzialdiagnostik des Diabetes mellitus: Update 2025"**, Landgraf R, Heinemann L, Schwarz T et al., *Diabetol Stoffwechs* 2025; 20 (Suppl 2): S127–S143, DOI 10.1055/a-2566-7533 [VA13][VA13b] | Deutsche Diabetes Gesellschaft | Dezember 2025 supplement, "Aktualisierte Version 2025"; replaces Update 2024 (DOI 10.1055/a-2312-0252) [VA13] | Latest found. A 2026 update was **not found**: **unverified** whether a December 2026 supplement exists. |
| **NVL Typ-2-Diabetes**, Langfassung Version 3.0, AWMF nvl-001 [VA14][VA15] | BÄK, KBV, AWMF | 15.05.2023, valid to 15.05.2028; "modular überarbeitet", no 2024–2026 changes listed [VA15] | Records a **dissent** on the fasting limit (see 2.3). |
| IQWiG gesundheitsinformation.de patient pages [VA16] | IQWiG | 2021 | Patient hypoglycaemia threshold. |

#### 2.2.2 Units on German devices and lab reports

- DDG diagnostic criteria give **mmol/l first** with mg/dl in brackets: "≥ 11,1 mmol/l (≥ 200 mg/dl; **mmol/l ist die Ausgangseinheit, die mg/dl-Angaben wurden auf ganze Zahlen gerundet**)" [VA13].
- NVL Typ-2-Diabetes gives **mg/dl first**: "100–125 mg/dl bzw. 5,6–6,9 mmol/l" [VA14].
- IQWiG patient pages use both, in either order ("unter 3,3 mmol/l (60 mg/dl)"; "zwischen etwa 60 und 140 Milligramm Zucker pro Deziliter (mg/dl)") [VA16].
- gesund.bund.de gives no glucose reference ranges, because "Die normalen Bereiche für einen Blutwert können sich von Labor zu Labor unterscheiden" [VA17].
- **Primary unit for the German edition: mg/dl, with mmol/l as secondary** (or both side by side). Both are in official use. That mg/dl dominates in western German practice and labs, that mmol/l is more common in the east, and that meters are sold in either unit variant are **unverified** (no official source fetched).
- **HbA1c**: DDG gives **mmol/mol first, % second** ("HbA1c ≥ 48 mmol/mol Hb (≥ 6,5 %)") [VA13]. The NVL gives **% first** ("≥ 6,5% (≥ 48 mmol/mol)") [VA14]. Show both.
- **Conversion**: glucose molar mass 180,16 g/mol, so 1 mmol/l = 18,016 mg/dl (≈ 18,0). This is consistent with DDG 100 mg/dl = 5,55 mmol/l and NVL 100 mg/dl = 5,6 mmol/l [VA13][VA14]. HbA1c: IFCC (mmol/mol) = (NGSP % − 2,15) × 10,929. The formula is **unverified** in this session but reproduces the DDG pairs 5,7 % ↔ 39 and 6,5 % ↔ 48 [VA13].
- **Decimal comma** throughout ("5,55 mmol/l", "6,5 %"). The unit is spelled "mg/dl" (lower-case dl) in DDG/NVL [VA13][VA14].
- **Recommendation:** keep the guideline-published value pairs (100 ↔ 5,6, 126 ↔ 7,0, 140 ↔ 7,8, 200 ↔ 11,1) rather than computing them. DDG writes 5,55 and the NVL writes 5,6. Use **5,6** in patient text and note that the DDG writes 5,55.

#### 2.2.3 Bands (venous plasma, adults, non-pregnant)

Specimen rule: "Grundsätzlich soll zur Diagnose eines Diabetes **venöses und nicht kapilläres Blut** verwendet werden." Self-measurement systems are not approved for diagnosis ("Dazu zählen nicht Systeme für die Selbstmessung") [VA13]. Fasting means "Fastenzeit **8 bis 12 Stunden**" [VA13].

| Band (DE label) | Fasting plasma glucose (NPG, Nüchternplasmaglukose) | 2-h oGTT (75 g) | HbA1c | Source |
|---|---|---|---|---|
| **Kein Diabetes / normal** | < 100 mg/dl (< 5,6 mmol/l; DDG < 5,55) | < 140 mg/dl (< 7,8) | < 39 mmol/mol (< 5,7 %) | [VA13 Abb. 1][VA14 Tab. 10/11] |
| **Abnorme Nüchternglukose (IFG)**, "erhöhtes Risiko für Diabetes" / DDG "Graubereich" / "Prädiabetes" | **100–125 mg/dl (5,6–6,9 mmol/l)**, i.e. ≥ 100 and < 126 | – | 39 bis < 48 mmol/mol (5,7 bis < 6,5 %) | [VA13][VA14 Tab. 8] |
| **Gestörte Glukosetoleranz (IGT)** | < 126 mg/dl (< 7,0) | 140–199 mg/dl (7,8 bis < 11,1 mmol/l) | – | [VA13][VA14 Tab. 11] |
| **Diabetes mellitus** | ≥ 126 mg/dl (≥ 7,0 mmol/l) | ≥ 200 mg/dl (≥ 11,1) | ≥ 48 mmol/mol (≥ 6,5 %) | [VA13][VA14] |
| Gelegenheitsplasmaglukose (GPG, random) | **≥ 200 mg/dl (≥ 11,1 mmol/l)** counts. DDG/NVL: "nur zur Bestätigung … verwendbar, wenn das Ergebnis im sicher pathologischen Bereich liegt" | | | [VA13][VA14] |

**Two-measure rule (differs from the current site):** "Im Gegensatz zu vielen internationalen Fachgesellschaften … fordert die DDG und die Nationale VersorgungsLeitlinie zwei unabhängige Messgrößen (z. B. HbA1c oder Nüchtern-Plasmaglukose)". If the results contradict each other or fall in the raised-risk range, a third value (e.g. oGTT 2-h) should be measured [VA13]. A repeat measurement should be done "zeitnah …, d. h. innerhalb von 1 bis 2 Wochen" [VA13 Abb. 1]. A normal NPG does not rule out diabetes [VA13].

**German dissent on the IFG limit (NVL):** "DEGAM, AkdÄ, DGfW und DGP schließen sich den WHO-Grenzwerten für die NPG an: kein Diabetes < 110 mg/dl (< 6,1 mmol/l), erhöhtes Risiko für Diabetes 110–125 mg/dl (6,1–6,9 mmol/l)". DEGAM/AkdÄ/DGP also see "keinen Stellenwert" for the oGTT in general practice [VA14]. **Recommendation:** use the DDG/NVL main table (100 mg/dl). Add a note that German GP societies use 110 mg/dl (6,1), which is the value the current site uses. This is the one place where the Chinese/WHO number also has German support.

HbA1c caveats: not usable with haemoglobin variants, advanced CKD (G4–G5)/dialysis, haemolysis etc. HbA1c rises with age [VA13 Tab. 5].

Pregnancy (do not apply the adult bands): DDG gestational diabetes thresholds are nüchtern ≥ 5,1 mmol/l (≥ 92 mg/dl), 1 h ≥ 10,0 (≥ 180), 2 h ≥ 8,5 (≥ 153) [VA13, GDM table].

#### 2.2.4 Hypoglycaemia and crises

| Item | German source | Value |
|---|---|---|
| Patient definition (IQWiG, type 1) | "liegt der Blutzuckerspiegel unter **3,3 mmol/l (60 mg/dl)**" [VA16] | < 60 mg/dl / < 3,3 mmol/l |
| Normal range (IQWiG) | "zwischen etwa 60 und 140 … mg/dl" [VA16] | 60–140 mg/dl |
| Emergency (IQWiG) | "Bei Bewusstseinsstörungen, Verwirrtheit oder Bewusstlosigkeit unter der Nummer **112** den Rettungsdienst rufen!" If nobody can give glucagon, call 112 immediately [VA16] | – |
| DDG/international hypo levels | Level 1 < 70 mg/dl (< 3,9 mmol/l); Level 2 < 54 mg/dl (< 3,0 mmol/l); Level 3 = severe, needs help from another person (Fremdhilfe), no number | **unverified**: no DDG document with these levels could be fetched (DDG/Thieme/AWMF were not reachable and the search quota ran out). The NVL Typ-2-Diabetes defines no hypo levels (checked). |
| Ketoacidosis marker | DDG: "Werte von > 3 mmol/l β-Hydroxybutyrat im Plasma oder Vollblut (POCT) [sind] als sicher pathologisch anzusehen". Ketoacidosis can occur with normal glucose under SGLT2 inhibitors [VA13] | > 3 mmol/l β-HB |
| HHS ≥ 33,3 mmol/l (600 mg/dl) | Not found in a German source this session | **unverified** |

Recommendation: keep the three hypo levels if a DDG source confirms them (fetch the DDG 2025 supplement chapter "Glukosemessung und -kontrolle" or S3 Typ-1 AWMF 057-013 manually). Otherwise use IQWiG's < 3,3 mmol/l (60 mg/dl) for patient text. Show mg/dl first.

---

### 2.3 Body weight

#### 2.3.1 Guideline

- **S3-Leitlinie "Prävention und Therapie der Adipositas"**, AWMF 050-001, **Version 2024**, Deutsche Adipositas-Gesellschaft (DAG) lead [VA18]. The DAG page lists "S3, Version 2024", links only to the AWMF register entry, and gives no validity date. The AWMF register serves a bot-check page, so **the 2024 guideline text was not read**. Whether it keeps the WHO classes and the waist cutoffs below is **unverified** for the 2024 version. The 2019 patient guideline (050-001p) is also behind the AWMF block.
- The **DAG "Definition von Adipositas"** page gives the classification it uses [VA19].

#### 2.3.2 Bands (adults)

"Gewichtsklassifikation bei Erwachsenen anhand des BMI (nach WHO, 2000)" [VA19]:

| DE label | BMI (kg/m²) | Risiko für Begleiterkrankungen [VA19] |
|---|---|---|
| Untergewicht | < 18,5 | niedrig |
| Normalgewicht | 18,5–24,9 (code: ≥ 18,5 and < 25) | durchschnittlich |
| Übergewicht | ≥ 25 | – |
| Präadipositas | 25–29,9 (≥ 25 and < 30) | gering erhöht |
| Adipositas Grad I | 30–34,9 | erhöht |
| Adipositas Grad II | 35–39,9 | hoch |
| Adipositas Grad III | ≥ 40 | sehr hoch |

- The DAG overview page: "Übergewicht (BMI ≥ 25 kg/m²) und Adipositas (BMI ≥ 30)" [VA19b].
- **Waist (Taillenumfang)**: "abdominale Adipositas" at **≥ 88 cm bei Frauen** and **≥ 102 cm bei Männern**. The waist should be measured in everyone with BMI ≥ 25 [VA19]. A lower "increased risk" level (≥ 80 cm women / ≥ 94 cm men), as in the 2014 S3 guideline and WHO, is **unverified** for current German use.
- Waist measuring point: the DAG page gives no adult instruction [VA19]. The midpoint between the lowest rib and the iliac crest is the usual WHO method; it is **unverified** from a German source. The current Chinese text describes the same midpoint, so it can stay if a German source is found.
- Children and adolescents use age-dependent percentiles (S3 AWMF 050-002) [VA18][VA19]. Do not apply the adult bands.
- 80+: no German equivalent of the Chinese WS/T 868-2025 (22,0–26,9) was found. Remove it or mark it **unverified**.
- **What must change:** 24/28 becomes 25/30; add Präadipositas and Grad I–III; waist 90/85 (and pre-central 85/80) becomes ≥ 102/≥ 88; drop the NHS Asian cutoffs note or recast it as an international note.

#### 2.3.3 Units

Germany: weight in **kg** (decimal comma, e.g. 72,4 kg), height in **cm** or m, waist in **cm**, BMI "kg/m²" [VA19]. No secondary units are needed. That German scales display only kg is **unverified** but expected under the EU metric rule.

---

### 2.4 Body temperature

#### 2.4.1 Source

No German clinical guideline grades adult fever. The official patient definitions come from **IQWiG (gesundheitsinformation.de)**. gesund.bund.de has no fever page at the URLs tried (404). RKI does not publish a general fever scale. That RKI page was not fetched, so this is **unverified**.

**IQWiG, "Wie wird die Körpertemperatur geregelt und was ist Fieber?" (updated 02.11.2022)** [VA20]:
- Normal: "etwa 37 °C", individually somewhat higher or lower, varies with time of day and activity.
- "Eine Körpertemperatur **zwischen 37,5 und 38° C** wird als ‚erhöhte Temperatur' bezeichnet."
- "Man spricht bei Erwachsenen von **Fieber**, wenn die Temperatur im Körperinneren auf **38° C oder mehr** ansteigt."
- "Als **hohes Fieber** gilt eine Temperatur **ab 39,5° C**, als **sehr hohes** eine Temperatur von **41° C**."
- Children: fever "ab einer Körpertemperatur von 38,5 Grad Celsius (°C)", infants < 3 months from 38,0 °C [VA20][VA21].
- Site assumed: **Körperinneres (core)**. Measurements at accessible sites "sind aber immer etwas ungenau" [VA20].

#### 2.4.2 Proposed bands (adults; core temperature, i.e. rectal or correctly measured ear)

| DE label | °C | Operator note | Source |
|---|---|---|---|
| Unterkühlung (Hypothermie) | < 35,0 | | **unverified** for a German official source (not found). The NHS value is kept on the current site. |
| Normal | ca. 36,5–37,4 | IQWiG adult: "etwa 37 °C". The child page gives 36,5–37,5 [VA21] | [VA20][VA21] |
| Erhöhte Temperatur | 37,5 bis < 38,0 | IQWiG "zwischen 37,5 und 38" | [VA20] |
| Fieber | ≥ 38,0 to < 39,5 | "38 °C oder mehr" | [VA20] |
| Hohes Fieber | ≥ 39,5 | "ab 39,5" | [VA20] |
| Sehr hohes Fieber | ≥ 41,0 | "von 41 °C". The operator is implied; use ≥ | [VA20] |

Children: separate thresholds apply. Erhöhte Temperatur 37,5–38,5, Fieber from 38,5, and from 38,0 under 3 months. For a baby under 3 months at ≥ 38 °C, go to a doctor's practice or the Notfallambulanz [VA21].

#### 2.4.3 Measurement technique (differs from the current oral-based text)

IQWiG "Fieber messen bei Kindern" (26.11.2025) [VA22]:
- **Rectal (im Po)**: "Die genauesten Ergebnisse liefern Messungen im Po mit einem Digitalthermometer." This is the site to use for babies.
- **Ear (Infrarot)**: reliable from age 1 if done correctly.
- **Mouth**: in older children and adolescents "zwar ungenauer, aber möglich". Hot or cold drinks distort the reading.
- **Armpit**: "in jedem Alter ungenau und wird daher nicht empfohlen". It reads about **0,7 °C lower** on average, and movement can cause up to 2 °C deviation.
- **Forehead/temple**: less accurate; not recommended when precision matters.

Implications: the German edition should not use "oral" as the reference site. State the core-temperature thresholds and add a site note: rectal ≈ core; ear is close; oral is a little lower; axillary is about 0,7 °C lower. The oral offset is not quantified by IQWiG, so give no number for it.

**Mercury thermometers:** Directive 2007/51/EC: mercury "darf nicht in Verkehr gebracht werden: … in Fieberthermometern", applying "ab dem 3. April 2009", with no antique exemption for fever thermometers [VA23]. The directive itself ended on 31.05.2009 because the restriction moved into REACH Annex XVII (entry 18a). That continuation is **unverified**, since the REACH text was not fetched. Patient text: "Quecksilberthermometer dürfen in der EU seit 2009 nicht mehr verkauft werden; digitale Thermometer verwenden."

#### 2.4.4 Units

**°C only**, with a decimal comma (e.g. "38,5 °C"). Thermometers sold in Germany display °C. That they show °C only is **unverified**; no source was fetched.

---

### 2.5 Summary of changes for blood pressure, glucose, weight and temperature

1. **BP classifier:** floors become systolic 120/130/140/160/180 and diastolic 80/85/90/100/110 (optimal, normal, hochnormal, Grad 1–3); higher category wins; ISH as a label. Office-only. Home ≥ 135/85 and ABPM ≥ 130/80 (24 h) are diagnosis thresholds, not grades. Low band: no German numeric standard; the Herzstiftung uses < 110 systolic. Entgleisung/Notfall uses > 180/110, not > 180/120, and Notfall needs symptoms.
2. **Glucose:** unit becomes mg/dl first with mmol/l; IFG starts at 100 mg/dl (5,6), not 6,1, with the DEGAM dissent noted; HbA1c in mmol/mol and %; two-measure rule; venous only; hypo levels need a DDG source (IQWiG uses < 60 mg/dl).
3. **Weight:** WHO 25/30 with Präadipositas and Adipositas Grad I–III; waist ≥ 102/≥ 88.
4. **Temperature:** IQWiG core-temperature scale (37,5 / 38 / 39,5 / 41); rectal/ear as reference sites; axillary −0,7 °C; mercury ban.
5. Remove the MSD sources and the China-specific sources.

### 2.6 Heart rate, heart rhythm, SpO₂, breathing rate, HRV, sleep breathing

#### 2.6.1 Heart rate (`heart-rate`)

**Current site text.** It uses US sources: MedlinePlus gives 60–100 bpm and 40–60 for athletes, and the AHA gives the fast and slow cutoffs.

**German official sources**

| Source | What it says (German wording) |
|---|---|
| gesund.bund.de, "Herzrhythmusstörung" (BMG with IQWiG), Stand 03.02.2023 [VB1] | Normally the heart beats "in Ruhe etwa 60- bis 80-mal pro Minute". It defines Bradykardie as a heart that beats "zu langsam" and Tachykardie as one that beats "zu schnell". It gives **no numeric cutoffs** for either. |
| gesundheitsinformation.de (IQWiG), "Vorhofflimmern", Aktualisiert 04.10.2022 [VB2] | "Ein gesunder Ruhepuls liegt meist zwischen 60 und 90 Herzschlägen pro Minute." In Vorhofflimmern the heart beats "120- bis 160-mal pro Minute, bei manchen sogar bis 200-mal". |
| Deutsche Herzstiftung | **Unverified.** Fetches returned HTTP 402. Search snippets attribute "60 bis 80" (via Pharmazeutische Zeitung) and "60 bis 90" to the Herzstiftung, and say it advises people aged 65 and over and people with Bluthochdruck to check their pulse regularly. None of this was read on the page itself. |

**Findings**
- The two German federal patient portals do not agree on the upper end of normal: gesund.bund.de says 60–80 and IQWiG says 60–90. Neither says 100.
- I did not find a German official page in this session that states "< 60 = Bradykardie" or "> 100 = Tachykardie" as numbers. These remain the conventional clinical definitions, but **no German official source was confirmed**.
- The only numeric heart-rate thresholds read in German guideline text are clinical, not population norms:
  - The S3 Pneumonie guideline counts "Herzfrequenz ≤ 100/min" as a sign of clinical stability [VB6].
  - The AF guidelines use a rate-control target of "Ruheherzfrequenz < 110" [VB3].

**Proposed German bands.** These are editorial suggestions. Mark the boundaries as convention unless a German source is added.

| Label (de) | Range | Basis |
|---|---|---|
| Langsamer Ruhepuls | unter 60 / min in Ruhe | Convention. Not confirmed in a German official source. |
| Normaler Ruhepuls (Erwachsene) | 60–80 (gesund.bund.de) or 60–90 (IQWiG) / min | [VB1][VB2]. The two sources differ, so pick one and cite it. |
| Schneller Ruhepuls | über 100 / min in Ruhe | Convention. Not confirmed in a German official source. |
| Ausdauertrainierte | often under 60 | Herzstiftung via snippet only: "Leistungssportler … unter 50, manche unter 40". **Unverified.** |

- **Setting and population:** adults at rest. Population cutoff: none of the German official pages gives a numeric abnormal threshold.
- **Technique:** a Herzstiftung method of counting 30 s at the wrist and doubling was found only in a secondary report and is **unverified**. The current text's method (rest 10 min, count 60 s or 30 s × 2) is not contradicted by anything read.
- **Emergency contacts:** gesund.bund.de lists "Rettungsdienst 112" and "Ärztlicher Bereitschaftsdienst 116117" [VB1]. The current notes should use 112.

#### 2.6.2 Heart rhythm / Vorhofflimmern (`heart-rhythm`)

**Current site text.** It uses the Apple ECG categories, the NHS page on symptoms, and NHS emergency advice.

**Applicable German guidelines**
1. **AWMF S3-Leitlinie Vorhofflimmern**, Registernr. 019-014, Version 1.1, "Stand 14.04.2025", published by DGK with AkdÄ, AMK, BAG Selbsthilfe, DEGAM and others [VB4]. This is the first German S3 guideline on AF. Validity to 2030 comes from an AkdÄ snippet only and is **unverified**.
2. **ESC/DGK Pocket-Leitlinie "Vorhofflimmern", Version 2024**: the DGK's adaptation of the 2024 ESC guideline (doi:10.1093/eurheartj/ehae176), published by Börm Bruckmeier [VB3].

**Statements to use on the site**

| Topic | German text (source) |
|---|---|
| Diagnosis needs an ECG of ≥ 30 s | "Es ist entweder eine Dokumentation im 12-Kanal-EKG oder im Ein- oder Mehrkanal-EKG für 30 Sekunden erforderlich." Chapter 2 says "über eine Dauer von >30 Sekunden". [VB4] |
| A doctor must read the ECG | Empfehlung 2.1 (⇑⇑, Neu 2024): "Die Diagnosestellung soll bei Vorhofflimmern durch ärztliche Interpretation eines EKGs von ausreichender Qualität erfolgen." The final diagnosis should not rest on device algorithms alone. [VB4] |
| The ESC equivalent | "die Diagnose eines klinischen Vorhofflimmerns durch ein Elektrokardiogramm (12 Ableitungen, Mehrfach- oder Einzelableitungen) zu bestätigen" (Klasse I, A) [VB3] |
| A pulse-wave (PPG) alert is not a diagnosis | "bei PPG-basiertem Verdacht auf AF immer eine zusätzliche EKG-Dokumentation … gefordert". PPG devices are accepted "als wertvolles Screening-Tool", but "Eine definitive Diagnose muss allerdings weiterhin durch ein EKG bestätigt werden". [VB4]. The ESC classifies PPG, pulse palpation and similar methods as "Nicht diagnostisch (kann ein Hinweis auf Vorhofflimmern sein)" [VB3]. |
| Wearable screening | Statement 3.2 (EK): "Ein generelles Screening auf Vorhofflimmern mit Geräten, die ein kontinuierliches Monitoring ermöglichen (z. B. Smartwatches, Wearables), wird zum jetzigen Zeitpunkt nicht empfohlen, weil die therapeutischen Konsequenzen unklar sind." [VB4] |
| Opportunistic screening (S3) | Empfehlung 3.1 (⇑): people "im Alter ≥75 Jahren und/oder mit erhöhtem Schlaganfallrisiko" should be offered "ein mindestens einmaliges EKG". [VB4] |
| Opportunistic screening (ESC/DGK) | Routine rhythm check at healthcare contacts for everyone aged ≥ 65 (I, C). Population-based ECG screening should be considered at ≥ 75, or ≥ 65 with additional CHA2DS2-VA risk factors (IIa, B). [VB3] |
| Device-detected AF | "subklinisch"/"device-detected AF (DDAF)" means AF found by wearables or implants without ECG documentation. Treatment is decided individually and ECG confirmation comes before anticoagulation. [VB4] |

**Findings**
- The S3 guideline is stricter than the ESC text. ESC recommends a routine rhythm check at ≥ 65; S3 recommends an ECG at ≥ 75 or with raised stroke risk, and explicitly does not recommend general smartwatch screening.
- **Bands:** there is no numeric population band. The current categories (Sinusrhythmus / Vorhofflimmern / Notfallzeichen) can stay, with a German basis: "Vorhofflimmern ist erst gesichert, wenn ein Arzt ein EKG (≥ 30 s Ein-/Mehrkanal oder 12-Kanal) beurteilt hat."
- **Symptoms:** IQWiG says more than half of those affected notice nothing at first, and that the condition is reliably detected by EKG, Langzeit-EKG or Belastungs-EKG [VB2]. IQWiG gives no 112 advice on that page.
- **Technique note to add:** a watch ECG strip that a doctor has reviewed can be enough for the diagnosis. A watch pulse alert (PPG) always needs an ECG.

#### 2.6.3 Blood oxygen (`spo2`)

**Current site text.** It uses MedlinePlus: 95–100 % normal, ≤ 92 % contact a doctor, ≤ 88 % urgent.

**Applicable German guideline.** S3-Leitlinie "Sauerstoff in der Akuttherapie beim Erwachsenen", AWMF-Registernummer 020-021, lead society DGP, Kurzversion 1.0 – Juni 2021 [VB5].
- **Status on 2026-12-02:** the AWMF PDF carries the banner "Seit > 5 Jahren nicht aktualisiert, Leitlinie wird aktuell überarbeitet". The text says it "ist bis zum 30.06.2024 gültig".
- It is therefore expired and under revision. No successor was found; this is **unverified** because the AWMF register pages could not be opened.

**Scope.** Acutely ill adults in hospital and prehospital care. It excludes home long-term oxygen, diving and altitude medicine [VB5]. It is **not** a population reference range for healthy people at home.

| German rule | Value | Source |
|---|---|---|
| Target, non-ventilated, no risk of Hyperkapnie | "pulsoximetrischen Sättigung zwischen 92 % und 96 %" (Empf. 4.1, A) | [VB5] |
| Target with risk of Hyperkapnie (e.g. COPD) | "Ziel-Sättigung von 88 % - 92 %". Oxygen is "erst bei unter 88 % begonnen" and not given or reduced above 92 % (Empf. 4.3, A) | [VB5] |
| Hypoxaemia definition used during sedation | "SpO2 < 92 % bzw. 88 % bei Risiko eines hyperkapnischen Atemversagens" (Empf. 4.13) | [VB5] |
| Oximeter agreement | Pulse oximetry used for control when agreement is acceptable, "Abweichung bis 2 %" (Empf. 4.2) | [VB5] |
| Patients with breathlessness | Assess "neben der Sauerstoffsättigung auch Atemfrequenz, Pulsfrequenz, Blutdruck, Temperatur und Bewusstseinslage" (Empf. 2.2) | [VB5] |
| Pneumonia: sign of instability | Hypoxämie "pO2 < 60 mmHg bzw. SaO2 < 90 %" (room air) | [VB6] |

**Findings**
- **No German official population cutoff for SpO2 at home was found.** No gesund.bund.de or IQWiG page on Pulsoximeter was found: gesund.bund.de/pulsoxymetrie returns 404. The 95–100 % "normal" range and the 92 %/88 % action levels are MedlinePlus constructs with no German counterpart.
- A German-based rewrite could say:
  - "Bei akut kranken Erwachsenen ohne Lungenerkrankung gilt in der Klinik ein Zielbereich von 92–96 %; bei COPD/Hyperkapnierisiko 88–92 %."
  - "Werte unter 92 % (bzw. unter 88 % bei COPD) bei akuter Erkrankung ärztlich abklären lassen; bei Atemnot 112."
  - The second sentence is an editorial inference from the clinical targets, not a stated German home rule.
- **Technique:** no German statement on skin pigmentation or nail polish was found. A BfArM notice on oximeters and skin pigmentation was not found and is **unverified**. Keep this as general physiology.

#### 2.6.4 Breathing rate (`respiratory-rate`)

**Current site text.** It uses MedlinePlus (12–20/min) and Cleveland Clinic.

**German sources found**

| Source | Value |
|---|---|
| S3-Leitlinie "Behandlung von erwachsenen Patienten mit ambulant erworbener Pneumonie und Prävention – Update 2021", AWMF 020-020, DGP lead, Version 30.04.2021 [VB6] | The CRB-65 criterion is "Atemfrequenz ≥ 30/min". A sign of clinical stability is "Atemfrequenz ≤ 24/min". Instability is "Tachypnoe (Atemfrequenz > 24 /min)". |
| Validity of 020-020 | Guideline report: valid "höchstens jedoch bis 23.04.2025" [VB7]. Long version: "Nächste Überprüfung geplant: 01/2025" [VB6]. Whether a newer version exists in December 2026 is **unverified**. |
| S3 Sauerstoff (020-021) | Says to measure Atemfrequenz together with other vital signs in breathlessness, but gives no normal value [VB5]. |
| gesund.bund.de "Lungenentzündung", Stand 05.02.2026 [VB8] | Mentions "Atemnot und schnelle Atmung" only, with no number. |

**Findings**
- **No German official population reference range for adult resting breathing rate was found.** The 12–20 range is from US sources. German search snippets (DocCheck, Spektrum) give 12–18 or about 15; these are not official and were not fetched.
- The German thresholds that do exist apply to people with pneumonia: > 24/min means clinically unstable, and ≥ 30/min scores a CRB-65 point. They are not cutoffs for healthy people.
- **Proposed wording:** keep 12–20 as a general reference and cite it as international. Optionally add: "Bei Lungenentzündung werten Ärztinnen und Ärzte in Deutschland eine Atemfrequenz über 24/min als Zeichen der Instabilität und ab 30/min als Risikozeichen (CRB-65)."

#### 2.6.5 HRV (`hrv`)

- **German official norms: none found.** No HRV page or numbers appeared on gesund.bund.de or gesundheitsinformation.de. The AF S3 and ESC pocket texts do not give HRV norms.
- **Caveat:** the targeted search for HRV norms could not run because the search budget was exhausted, so this "none" is based on the portals' topic lists and the guideline texts read here.
- The current "compare with your own baseline, no population cutoff" approach stays valid. Replace the Cleveland Clinic citation only if a German source is found; otherwise cite it as international background.
- Apple's German term in the Vitals app is "HFV" (Herzfrequenzvariabilität) [VB14].

#### 2.6.6 Sleep breathing / Schlafapnoe (`sleep-breathing`)

**Current site text.** It uses MSD Manual grades (AHI < 5 / 5–< 15 / 15–30 / > 30). The helper rules forbid MSD as a source, so these grades must be re-sourced.

**German guideline.** "Nicht erholsamer Schlaf/Schlafstörungen – Schlafbezogene Atmungsstörungen", AWMF 063-001, DGSM as lead society [VB12].
- The current version, its date and its AHI wording could **not** be read. The AWMF PDF (063-001l_S3_SBAS_2017-08_2_verlaengert_und_Hinweis_Teilaktualisierung_2020-07.pdf) returned HTTP 500 and Springer/Somnologie was blocked.
- The **AHI grades leichtgradig 5–< 15, mittelgradig 15–< 30, schwergradig ≥ 30 /h are unverified in German text.** They are the international (AASM/ICSD-3) grades. Confirm them in 063-001 before publishing.
- Neither gesund.bund.de [VB9] nor IQWiG [VB10] gives AHI grades. Both define Apnoe as an Atemaussetzer "länger als 10 Sekunden".

**German care route.** This is verified and legally binding for GKV care. The G-BA "Richtlinie Methoden vertragsärztliche Versorgung" (MVV-RL) was last changed 18.06.2026 and has been in force since 09.09.2026 [VB11]. Its Anlage I Nr. 3 is titled **"Polygraphie und Polysomnographie im Rahmen der Differentialdiagnostik und Therapie der schlafbezogenen Atmungsstörungen"**. The brief's wording, "Diagnostik und Therapie der Schlafapnoe", is not the actual title.

| Stage | Content (MVV-RL Anlage I Nr. 3 § 3) |
|---|---|
| Stufe 1 | Anamnese and Fremdanamnese, including standardised sleepiness questionnaires "(z. B. Epworth Sleepiness Scale)" |
| Stufe 2 | Clinical examination (endocrine, metabolic, cardiovascular, ventilation, neurological and psychiatric) |
| Stufe 3 | If findings are typical: "kardiorespiratorische Polygraphie … während einer mindestens 6-stündigen Schlafphase". A qualified doctor must always review the raw data visually. |
| Stufe 4 | Polysomnographie only "wenn … keine Entscheidung möglich ist, ob eine Therapie mittels CPAP … notwendig ist". It is done over "zwei aufeinanderfolgende Nächte". |
| CPAP start | Under polysomnographic monitoring, usually on two consecutive nights (§ 4). A control Polygraphie follows 6 months after starting CPAP (§ 5). |
| Who may do it | Polygraphie and Polysomnographie need a "Genehmigung durch die Kassenärztliche Vereinigung" under the QS-Vereinbarung § 135 Abs. 2 SGB V (§ 2). The specialist groups allowed to perform it are **unverified**: the KBV QS-Vereinbarung PDF could not be fetched. |
| Polygraphy channels | Breathing (airflow, snoring sounds), oximetry, heart rate, body position, abdominal and thoracic effort (§ 7) |
| Unterkieferprotrusionsschiene | Covered by GKV for adults with OSA that needs treatment, confirmed by the stepwise diagnosis, when "eine Überdrucktherapie nicht erfolgreich durchgeführt werden kann" (Anlage I Nr. 36) |

**Findings**
- The current text says home testing is a cheaper option and that hospital PSG is best. In Germany, home Polygraphie is the **mandated first test**, and Polysomnographie in a Schlaflabor is the **second step**, used only when Polygraphie leaves the treatment decision open.
- The current "diagnosis needs AHI ≥ 5 with symptoms or ≥ 15 without" comes from MSD and is **unverified** for Germany.
- IQWiG [VB10] (Aktualisiert 08.07.2026) and gesund.bund.de [VB9] (Stand 04.04.2025) describe the same patient-level route: questions and examination, then a portable device at home, then the sleep lab if results are abnormal. gesund.bund.de says "Am wirksamsten lässt sich eine schwere Schlafapnoe mit der CPAP-Therapie behandeln."

---

### 2.7 Devices for all ten readings

**Apple, all features.** Apple's watchOS Feature Availability page lists **Germany** for all of the following [VB13]:
- "Health: ECG"
- "Health: Irregular Rhythm Notification"
- "Health: AFib History"
- "Health: Blood Oxygen App"
- "Health: Hypertension Notifications"
- "Health: Sleep Apnea Notifications"
- "Health: Retrospective Ovulation Estimates" (this uses wrist temperature)
- "Health: Vitals" ("Available worldwide")

High/low heart-rate notifications are not on that page. They do appear on the German compare page [VB14].

**Apple, models sold.** apple.com/de/watch/compare sells **Series 12, Ultra 4 and SE 3** [VB14]. The compare text is flattened, so the per-model mapping below was inferred.
- Series 12 and Ultra 4: "EKG App", "Blutsauerstoff App", "Bluthochdruck Mitteilungen", "Schlafapnoe Mitteilungen", "Temperaturerkennung am Handgelenk", "Vitalzeichen App" with Blutsauerstoff and HFV, "Mitteilungen bei unregelmäßigem Herzrhythmus", and "Mitteilungen bei hoher und niedriger Herzfrequenz".
- SE 3: no EKG, Blutsauerstoff or Bluthochdruck.

**Apple, Blood Oxygen.** The US-only LW/A/LS/A change is irrelevant in Germany. The German support page still mentions it, but it concerns only watches bought in the US [VB18].

| Reading | Current row | Germany status (2026-12-02) | German name and notes |
|---|---|---|---|
| blood-pressure | Upper-arm electronic monitor | Sold. **Change the basis:** cite the Deutsche Hochdruckliga seal instead of China's guideline. | The Hochdruckliga lists 56 devices with its seal: 51 Oberarm, 5 Handgelenk. It recommends Oberarm in general and for children; wrist devices risk being held off heart level [VB24]. |
| blood-pressure | HUAWEI WATCH D2 | On the German Huawei site with "Kaufen". The footnote says "nur in ausgewählten europäischen Märkten erhältlich", so sale in Germany is not explicit [VB20]. | "Gemäß MDR als Medizinprodukt CE-zertifiziert". BP and ABPM functions are certified under (EU) 2017/745 [VB20]. The MDR class (IIa) is not stated and is **unverified**. Replace the Guangdong registration text. The newer **HUAWEI WATCH D3** is on huawei.com/de ("Gemäß CE-MDR als Medizinprodukt zertifiziert", 24h-ABPM) [VB21] and **holds the Hochdruckliga seal (2026, Handgelenk)** [VB24]. Consider replacing D2 with D3. |
| blood-pressure | Samsung Galaxy Watch (Samsung Health Monitor BP) | **Available in Germany.** The country list includes Deutschland, "Stand 28. Juli 2025" [VB22]. | Watch3/Active2 or later plus a Galaxy phone with Android 12+. Calibrate "alle 28 Tage" with 3 cuff readings within 30 min. Not for users under 22 [VB22]. The app is described as "ein Medizinprodukt". The current text omits two requirements: a Galaxy phone and age 22+. |
| blood-pressure | Apple hypertension notifications | **Available in Germany** [VB13]. Series 12 and Ultra 4 on the compare page; SE 3 not [VB14]. | German name "Bluthochdruck Mitteilungen". Not for users under 22, people already diagnosed, or pregnant people. It works over a 30-day window [VB19]. Delete the mainland-China availability sentence. |
| heart-rate | Finger pulse | No change | — |
| heart-rate | Apple HR app and high/low notifications | Available [VB14] | "Mitteilungen bei hoher und niedriger Herzfrequenz". The age 13 and Low Power Mode details were not rechecked on the German page. |
| heart-rate | Fingertip pulse oximeter | Sold in Germany as a general product type; no official source was needed | — |
| heart-rhythm | Apple ECG app | Available [VB13] | "Mit der EKG-App auf der Apple Watch ein EKG aufzeichnen". Results: Sinusrhythmus, Vorhofflimmern, Niedrige oder hohe Herzfrequenz, Uneindeutig, Schlechte Aufzeichnung (v2). Version 2 covers 50–150 bpm. Series 4 or later and all Ultra; not SE. Age 22+ [VB17]. Replace the mainland-China sentence. |
| heart-rhythm | Apple irregular rhythm notifications | Available [VB13] | "Mitteilungen bei unregelmäßigem Herzrhythmus". Per S3, a PPG alert needs ECG confirmation [VB4]. |
| heart-rhythm | Apple AFib History | Available [VB13] | German name **"Vorhofflimmern-Protokoll"**, not "-Verlauf". Requires a doctor's AF diagnosis, age 22+, and wear of ≥ 12 h/day on 5 days/week [VB15]. |
| spo2 | Fingertip pulse oximeter | Sold | See 2.6.3. Most models are sold without medical claims, but no official source was checked. |
| spo2 | Apple Blood Oxygen app | Available [VB13] | "Die Blutsauerstoff-App". Series 6 or later and all Ultra; not SE. Age 18+. "nicht für die medizinische Verwendung vorgesehen" [VB18]. Drop the US LW/A sentence or label it US-only. |
| body-temperature | Thermometer | Sold | See the missing types below. |
| body-temperature | Apple wrist temperature | Available: "Temperaturerkennung am Handgelenk" on Series 8 or later, SE 3 and all Ultra; "nicht für medizinische Zwecke bestimmt" [VB19] | — |
| body-temperature | Apple Vitals app | "Available worldwide" [VB13]. "Vitalzeichen App … nicht für medizinische Zwecke bestimmt" [VB19] | — |
| blood-glucose | Finger-prick meter | Sold. **Change the basis:** drop "China's guideline". | IQWiG describes self-testing [VB27]. |
| blood-glucose | CGM | Sold and GKV-covered under conditions | See the rtCGM row below. |
| blood-glucose | Smartwatches cannot measure glucose | Still true; no German device claims this | **No BfArM counterpart to the FDA warning of 21.02.2024 was found.** This is not exhaustively checked because search was unavailable. If kept, cite the FDA notice as US. |
| respiratory-rate | Apple sleep breathing rate | Available (general Health feature) | — |
| respiratory-rate | Apple Vitals | "Available worldwide" [VB13] | — |
| hrv | Apple HRV in Vitals | Series 12 and Ultra 4 show "HFV" in Vitals [VB14] | — |
| sleep-breathing | PSG | In Germany this is Stufe 4 only [VB11] | Rename to "Polysomnographie im Schlaflabor". |
| sleep-breathing | Home sleep apnoea test | In Germany this is the mandated Stufe 3 "kardiorespiratorische Polygraphie", ≥ 6 h [VB11] | Rename it. Remove "cheaper option". |
| sleep-breathing | Apple sleep apnoea notifications | Available [VB13][VB16] | "Mitteilungen über Schlafapnoe". Series 9 or later, Ultra 2 or later, or SE 3. Age 18+, undiagnosed. ≥ 10 nights per 30 days. Signals "mittelschwere bis schwere Schlafapnoe" [VB16]. Replace the mainland-China sentence. |
| body-weight | Scale, tape measure | Sold | — |

#### 2.7.1 Missing local device types to consider adding

| Reading | Device type (German name) | Evidence |
|---|---|---|
| blood-pressure | **Oberarm-Blutdruckmessgerät mit Prüfsiegel der Deutschen Hochdruckliga**, e.g. Braun ExactFit 2 (2026), OMRON M2 Comfort (2025), Beurer BM 27 (2023) | [VB24] |
| blood-pressure | **Handgelenk-Blutdruckmessgerät**: 5 seal holders, e.g. WEPA aponorm Mobil Slim (2026) and Huawei Watch D3 (2026). Keep the arm at heart level; not for children. | [VB24] |
| blood-pressure | Samsung Health Monitor is also a Medizinprodukt for **EKG** (Deutschland listed). It reports Vorhofflimmern or Sinusrhythmus. Not for users with a pacemaker or ICD, or under 22. Watch3/Active2 or later plus a Galaxy phone. | [VB22] |
| heart-rhythm | **Samsung EKG** (as above). For IHRN (irregular rhythm notification), Germany is not explicitly listed and status is **unverified**. | [VB22] |
| heart-rhythm | **KardiaMobile / KardiaMobile 6L** (AliveCor): sold through the German shop at alivecor.de. Advertised as a "6-Kanal-EKG in medizinischer Qualität"; analysing "sechs der häufigsten Arrhythmien" requires KardiaCare. CE/medical-device status is not stated on the page and is **unverified**. | [VB23] |
| heart-rhythm | **Withings ScanWatch 2 / BPM Core** (EKG): **unverified**, because withings.com returned 403 | — |
| heart-rhythm / sleep-breathing | Huawei Watch D2/D3 EKG: a 30-s side electrode. The D2 footnote says results are only for personal reference and not for diagnosis. | [VB20][VB21] |
| sleep-breathing | **Samsung Schlafapnoe-Funktion**: available in Germany. Watch4 or later with Wear OS 5+. Detects possible moderate–severe OSA from blood-oxygen drops. Needs 2 nights within 10 days of about 4 h sleep each. Not for people diagnosed with OSA, heart failure or COPD. | [VB22] |
| body-temperature | **Digitales Fieberthermometer** (Po, Mund, Achsel), **Infrarot-Ohrthermometer**, **Stirn-/Schläfenthermometer** (Infrarot, Flüssigkristall). IQWiG: rectal digital is the most accurate; ear infrared is reliable from age 1; armpit underestimates by about 0.7 °C and can be off by up to 2 °C; forehead/temple are less accurate and not recommended for young children. | [VB26] |
| body-temperature | German fever thresholds in children: normal 36.5–37.5 °C, "erhöht" 37.5–38.5 °C, fever from 38.5 °C (from 38.0 °C under 3 months). For body temperature (2.4). | [VB25] |
| blood-glucose | **Blutzuckermessgerät in mg/dl or mmol/l**. FreeStyle Libre readers and apps come "sowohl in mg/dl als auch mmol/l" [VB28]. IQWiG gives normal as "3,3 bis 7,8 mmol/l … etwa 60 bis 140 mg/dl" [VB27]. That mg/dl is the dominant unit on German meters and lab reports is **unverified** here; another helper should confirm it with DDG/NVL. | [VB27][VB28] |
| blood-glucose | **rtCGM (GKV)**: G-BA decision of 16.06.2016, in force 07.09.2016 [VB30]. MVV-RL Anlage I Nr. 20 covers insulin-requiring diabetes on intensified insulin therapy that the patient has been trained in and already uses, especially when individual targets are not reached. It must be prescribed by an Endokrinologe/Diabetologe, a doctor with the "Diabetologe DDG" qualification or equivalent, or a pediatric diabetologist. The device must be an approved Medizinprodukt with adjustable high/low alarms, and patient training is required. | [VB11][VB30] |
| blood-glucose | **FreeStyle Libre 3 / 3 Plus, Libre Select** (Abbott). "Für Menschen mit intensivierter Insulintherapie (ICT) übernehmen alle gesetzlichen Krankenkassen die Kosten"; a footnote says case by case. Available on Rezept. | [VB28] |
| blood-glucose | **Dexcom G7, Dexcom Flex**: listed on dexcom.com/de-DE; "unter bestimmten Bedingungen" covered by Krankenkassen | [VB29] |
| body-weight | **Körperfettwaage / Bioimpedanzwaage**: common in German retail, but no official German source on its accuracy was read. Mention only as "schätzt Körperfett, nicht für Diagnose". **Unverified.** | — |

### Sources for section 2.0–2.5 (checked 2026-12-02)

- [VA1] BÄK, KBV, AWMF (NVL-Programm). *Nationale VersorgungsLeitlinie Hypertonie – Langfassung, Version 1.0*, AWMF-Register-Nr. nvl-009, 2023. https://www.leitlinien.de/themen/hypertonie/langfassung/hypertonie-vers1-0.pdf
- [VA2] leitlinien.de. *NVL Hypertonie* (topic page; Version 1, published 29.06.2023, valid to 29.06.2028). https://www.leitlinien.de/themen/hypertonie
- [VA3] Deutsche Hochdruckliga e. V. DHL. *Aktiv gegen Bluthochdruck – Messen – aber richtig!* (Ausstellung 2026, Poster 3). https://www.hochdruckliga.de/fileadmin/downloads/patienten/ausstellung/poster-2026/DHL-2026-Ausstellung-Poster-3.pdf
- [VA4] Deutsche Hochdruckliga. *Blutdruck richtig messen* (page title "Richtig Blutdruck messen"). https://www.hochdruckliga.de/betroffene/blutdruckmessung
- [VA4b] Deutsche Hochdruckliga. *Zuverlässige Blutdruckmessgeräte finden*. https://www.hochdruckliga.de/betroffene/blutdruckmessgeraete
- [VA5] Deutsche Hochdruckliga (Pressestelle) via idw, 26.06.2023 (corrected 27.06.2023), press release on the ESH 2023 guideline. https://idw-online.de/de/news816656
- [VA6] Deutsche Hochdruckliga via idw, 30.11.2023. *Regelmäßig Blutdruck messen bedeutet effiziente Prävention und optimale Therapieüberwachung*. https://idw-online.de/de/news825200
- [VA7] Deutsche Gesellschaft für Kardiologie (DGK). *Pocket-Leitlinie: Erhöhter Blutdruck und Hypertonie (Version 2024)*, Börm Bruckmeier 2025 (German short version of the 2024 ESC Guidelines, Eur Heart J 2024, doi:10.1093/eurheartj/ehae178). PDF: https://herzmedizin.de/asset/2764/28_2024_pocket_leitlinien_erhoehter_blutdruck_hypertonie.pdf ; landing page: https://herzmedizin.de/fuer-aerzte-und-fachpersonal/dgk/leitlinien/leitlinien-katalog/pocket-leitlinie-erhoehter-blutdruck-und-hypertonie-version-2024
- [VA8] DGK. *DGK-Kommentar zu den Leitlinien der ESC (2024) für die Behandlung von erhöhtem Blutdruck und Hypertonie*, Kintscher U et al., Kardiologie 2025;19:206–214, DOI 10.1007/s12181-025-00748-6 (landing page only read). https://herzmedizin.de/fuer-aerzte-und-fachpersonal/dgk/leitlinien/leitlinien-katalog/DGK-Kommentar-zu-den-Leitlinien-der-ESC--2024--f-r-die-Behandlung-von-erh-htem-Blutdruck-und-Hypertonie
- [VA9] Landesärztekammer Hessen, Hessisches Ärzteblatt 10/2023. Zieschang M. *Arterielle Hypertonie richtig behandeln – Die Nationale Versorgungsleitlinie Hypertonie* (CME; Tab. 1 reproduces the ESC/ESH 2018 classification). https://www.laekh.de/fileadmin/user_upload/Heftarchiv/Einzelartikel/2023/10_2023/CME_Arterielle_Hypertonie_richtig_behandeln.pdf
- [VA10] gesund.bund.de (BMG) with IQWiG. *Bluthochdruck: Ursachen und Behandlung*, Stand 05.03.2026. https://gesund.bund.de/bluthochdruck
- [VA11] gesund.bund.de with IQWiG. *Blutdruckabfall beim Aufstehen (Orthostatische Hypotonie)*, Stand 06.05.2022. https://gesund.bund.de/orthostatische-hypotonie
- [VA12] Deutsche Herzstiftung via idw, 31.08.2020. *Niedriger Blutdruck: Harmlos oder bedenklich für das Herz?* https://idw-online.de/de/news753270
- [VA13] Landgraf R, Heinemann L, Schwarz T et al. *Definition, Klassifikation, Diagnostik und Differenzialdiagnostik des Diabetes mellitus: Update 2025*. DDG-Praxisempfehlung, Diabetol Stoffwechs 2025; 20 (Suppl 2): S127–S143, DOI 10.1055/a-2566-7533. Copy read at https://www.uniklinik-ulm.de/fileadmin/default/09_Sonstige/Klinische-Chemie/Bilder/DM/DuS_2025_S0_Praxisempfehlungen_Schwarz_Definition.pdf (DDG/Thieme originals blocked)
- [VA13b] DDG. *Praxisempfehlungen der DDG – Inhalt*, Diabetologie und Stoffwechsel Heft S2, Dezember 2025. https://www.ddg.info/fileadmin/user_upload/05_Behandlung/01_Leitlinien/Praxisempfehlungen/2025/PE_Vorwort_und_Inhalt_2025.pdf
- [VA14] BÄK, KBV, AWMF. *Nationale VersorgungsLeitlinie Typ-2-Diabetes – Langfassung, Version 3.0*, 2023. https://www.leitlinien.de/themen/diabetes/langfassung/diabetes-vers3-0.pdf
- [VA15] leitlinien.de. *NVL Typ-2-Diabetes* (Version 3, 15.05.2023, valid to 15.05.2028). https://www.leitlinien.de/themen/diabetes
- [VA16] IQWiG, gesundheitsinformation.de. *Über- und Unterzuckerung bei Typ-1-Diabetes*, updated 11.08.2021. https://www.gesundheitsinformation.de/ueber-und-unterzuckerung-bei-typ-1-diabetes.html
- [VA17] gesund.bund.de. *Glossar: Blutzuckerwert*. https://gesund.bund.de/glossar/blutzuckerwert
- [VA18] Deutsche Adipositas-Gesellschaft. *Leitlinien*. https://adipositas-gesellschaft.de/ueber-adipositas/leitlinien/
- [VA19] Deutsche Adipositas-Gesellschaft. *Definition von Adipositas*. https://adipositas-gesellschaft.de/ueber-adipositas/definition-von-adipositas/
- [VA19b] Deutsche Adipositas-Gesellschaft. *Über Adipositas*. https://adipositas-gesellschaft.de/ueber-adipositas/
- [VA20] IQWiG, gesundheitsinformation.de. *Wie wird die Körpertemperatur geregelt und was ist Fieber?*, updated 02.11.2022. https://www.gesundheitsinformation.de/wie-wird-die-koerpertemperatur-geregelt-und-was-ist-fieber_4691.html
- [VA21] IQWiG, gesundheitsinformation.de. *Fieber bei Kindern*, updated 26.11.2025. https://www.gesundheitsinformation.de/fieber-bei-kindern.html
- [VA22] IQWiG, gesundheitsinformation.de. *Fieber messen bei Kindern*, updated 26.11.2025. https://www.gesundheitsinformation.de/fieber-messen-bei-kindern.html
- [VA23] EUR-Lex. *Richtlinie 2007/51/EG* (restricting mercury-containing measuring devices; Annex I Nr. 19a; applies from 03.04.2009; directive no longer in force since 31.05.2009). https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32007L0051
- Also read, gave no thresholds: gesund.bund.de *Diabetes Typ 2: Symptome und Behandlung*, Stand 05.04.2022, https://gesund.bund.de/diabetes-typ-2

Not reachable (no claims rely on them): AWMF register pages (bot check), ESH 2023 full text (paywall), herzstiftung.de (HTTP 402), DHL Patientenleitfaden 2024 (404), several gesund.bund.de fever and hypothermia URLs (404).


### Sources for section 2.6–2.7 (checked 2026-12-02)

- [VB1] BMG / gesund.bund.de (with IQWiG): "Herzrhythmusstörung: Ursachen, Behandlung", Stand 03.02.2023. https://gesund.bund.de/herzrhythmusstoerung
- [VB2] IQWiG / gesundheitsinformation.de: "Vorhofflimmern", Aktualisiert 04.10.2022. https://www.gesundheitsinformation.de/vorhofflimmern.html
- [VB3] DGK/ESC: "ESC Pocket Guidelines – Vorhofflimmern. Leitlinien für das Management von Vorhofflimmern", Version 2024. https://leitlinien.dgk.org/files/21_2024_pocket_leitlinien_vorhofflimmern.pdf
- [VB4] DGK et al. / AWMF: "S3-Leitlinie Vorhofflimmern", Version 1.1, AWMF-Registernr. 019-014, Stand 14.04.2025. https://register.awmf.org/assets/guidelines/019-014l_S3_Vorhofflimmern_2025-07.pdf
- [VB5] DGP / AWMF: "S3 Leitlinie: Sauerstoff in der Akuttherapie beim Erwachsenen", Kurzversion 1.0 – Juni 2021, AWMF 020-021, marked "Seit > 5 Jahren nicht aktualisiert, Leitlinie wird aktuell überarbeitet". https://register.awmf.org/assets/guidelines/020-021k_S3_Sauerstoff-in-der-Akuttherapie-beim-Erwachsenen_2021-11_2-abgelaufen.pdf
- [VB6] DGP et al. / AWMF: "Behandlung von erwachsenen Patienten mit ambulant erworbener Pneumonie – Update 2021", AWMF 020-020, Version 30.04.2021. https://register.awmf.org/assets/guidelines/020-020l_S3_Behandlung-von-erwachsenen-Patienten-mit-ambulant-erworbener-Pneumonie__2021-05.pdf
- [VB7] AWMF: "Leitlinienreport für die S3-Leitlinie Behandlung von erwachsenen Patienten mit ambulant erworbener Pneumonie und Prävention – Update 2021", 020-020. https://register.awmf.org/assets/guidelines/020-020m_S3_Behandlung-von-erwachsenen-Patienten-mit-ambulant-erworbener-Pneumonie__2021-05.pdf
- [VB8] gesund.bund.de: "Lungenentzündung (Pneumonie)", Stand 05.02.2026. https://gesund.bund.de/lungenentzuendung
- [VB9] gesund.bund.de (with IQWiG): "Obstruktive Schlafapnoe (OSA): Ursachen, Symptome und Behandlung", Stand 04.04.2025. https://gesund.bund.de/obstruktive-schlafapnoe-osa
- [VB10] IQWiG / gesundheitsinformation.de: "Obstruktive Schlafapnoe", Aktualisiert 08.07.2026. https://www.gesundheitsinformation.de/obstruktive-schlafapnoe.html
- [VB11] G-BA: "Richtlinie Methoden vertragsärztliche Versorgung", zuletzt geändert 18.06.2026, in Kraft 09.09.2026 (Anlage I Nr. 3, 20, 36). https://www.g-ba.de/richtlinien/7/ and https://www.g-ba.de/downloads/62-492-4212/MVV-RL_2026-06-18_iK-2026-09-09.pdf
- [VB12] AWMF: DGSM page listing "Nicht erholsamer Schlaf/Schlafstörungen - Schlafbezogene Atmungsstörungen" (063-001). https://www.awmf.org/fachgesellschaften/deutsche-gesellschaft-fuer-schlafforschung-und-schlafmedizin-e-v-dgsm
- [VB13] Apple: "watchOS – Feature Availability". https://www.apple.com/watchos/feature-availability/
- [VB14] Apple (DE): "Apple Watch Modelle vergleichen". https://www.apple.com/de/watch/compare/
- [VB15] Apple Support (DE): "Vorhofflimmern-Protokoll mit der Apple Watch nachverfolgen". https://support.apple.com/de-de/108375
- [VB16] Apple Support (DE): "Mitteilungen über Schlafapnoe auf deiner Apple Watch". https://support.apple.com/de-de/120031
- [VB17] Apple Support (DE): "Mit der EKG-App auf der Apple Watch ein EKG aufzeichnen". https://support.apple.com/de-de/120278
- [VB18] Apple Support (DE): "Die Blutsauerstoff-App auf der Apple Watch verwenden". https://support.apple.com/de-de/120358
- [VB19] Apple (DE): Apple Watch Series 12 product page (footnotes 3, 4, 5, 7, 13, 14). https://www.apple.com/de/apple-watch-series-12/
- [VB20] Huawei (DE): "HUAWEI WATCH D2 - HUAWEI Deutschland". https://consumer.huawei.com/de/wearables/watch-d2/
- [VB21] Huawei (DE): "HUAWEI WATCH D3 - HUAWEI Deutschland". https://consumer.huawei.com/de/wearables/watch-d3/
- [VB22] Samsung (DE): Samsung Health Monitor app page (country lists "Stand 28. Juli 2025"). https://www.samsung.com/de/apps/samsung-health-monitor/
- [VB23] AliveCor (DE): KardiaMobile home page. https://www.alivecor.de/de
- [VB24] Deutsche Hochdruckliga: "Zuverlässige Blutdruckmessgeräte finden". https://www.hochdruckliga.de/betroffene/blutdruckmessgeraete
- [VB25] IQWiG / gesundheitsinformation.de: "Fieber bei Kindern", Aktualisiert 26.11.2025. https://www.gesundheitsinformation.de/fieber-bei-kindern.html
- [VB26] IQWiG / gesundheitsinformation.de: "Fieber messen bei Kindern", Aktualisiert 26.11.2025. https://www.gesundheitsinformation.de/fieber-messen-bei-kindern.html
- [VB27] IQWiG / gesundheitsinformation.de: "Wie wird der Blutzucker gemessen?", Aktualisiert 18.10.2023. https://www.gesundheitsinformation.de/wie-wird-der-blutzucker-gemessen.html
- [VB28] Abbott: FreeStyle Libre Germany home page. https://www.freestylelibre.de/
- [VB29] Dexcom: Germany home page. https://www.dexcom.com/de-DE
- [VB30] G-BA: Beschluss on MVV-RL rtCGM, 16.06.2016, in force 07.09.2016. https://www.g-ba.de/beschluesse/2623/


## 3. Care route per disease

How to read: "First contact" keeps the site's urgency. **Bold "differs"** marks a German first contact that differs from the site's first department. Routing in a row is "editorial, based on general rules in section 1" unless a source is cited. Every disease id appears exactly once in the Ids column.

### 3A. `emergency`: call 112 or go to the Notaufnahme

| Group | Ids | First contact and speed (DE) | Who follows | Notes / sources |
|---|---|---|---|---|
| A1. Call 112 at once | `myocardial-infarction`, `aortic-dissection`, `stroke`, `subarachnoid-haemorrhage`, `pulmonary-embolism`, `ruptured-spleen` | 112 (Rettungsdienst/Notarzt) immediately. Do not drive yourself, do not call 116117 first. | Hospital: Kardiologie/Herzkatheterlabor (MI); Herz- or Gefäßchirurgie (dissection); Stroke Unit/Neurologie (stroke); Neurochirurgie/Neurologie (SAB); Innere Medizin/Pneumologie (PE); Unfall-/Viszeralchirurgie (spleen) | 112 examples (chest pain, sudden paralysis/speech disturbance, breathlessness, unconsciousness) [C21]; KHK patient guideline: in an emergency "Rufen Sie 112 an" [C39]; hypertensive emergency → hospital, 112 [C38], [C44]. For aortic dissection, the site's "vascular-surgery" is a hospital decision; type A dissection usually goes to Herzchirurgie (editorial). |
| A2. Notaufnahme now, 112 if severe or unable to travel | `appendicitis`, `gallstones-cholecystitis`, `acute-pancreatitis`, `testicular-torsion` | Go to the Notaufnahme now (by taxi or someone driving), or call 112 for severe pain, collapse or vomiting that prevents travel. Out of hours and unsure: 116117 triage, but testicular torsion should go straight to a hospital with Urologie. | Hospital: Allgemein-/Viszeralchirurgie (appendix, gallbladder); Gastroenterologie (pancreatitis); Urologie (torsion) | Editorial, based on general rules in 1.3–1.4. "hepatobiliary-surgery" has no outpatient equivalent; in Germany cholecystitis is treated in Allgemein-/Viszeralchirurgie. |
| A3. Eye emergency | `acute-angle-closure-glaucoma` | Same hour: Augenklinik or hospital Notaufnahme with Augenheilkunde; in office hours an Augenarzt practice may see it at once. 112 if no way to get there. | Augenheilkunde | Editorial. **Differs** in detail: the first stop is an Augenklinik rather than a general Notaufnahme. Regional augenärztliche Notdienste: **unverified**. |

### 3B. `soon`: same day or within days

| Group | Ids | First contact and speed (DE) | Who follows (referral / direct) | Notes / sources |
|---|---|---|---|---|
| B1. Chest symptoms | `angina`, `atrial-fibrillation`, `costochondritis`, `intercostal-neuralgia` | New, severe or lasting chest pain, or palpitations with breathlessness or fainting: 112. Otherwise Hausarzt the same day; out of hours 116117. | Kardiologie by Überweisung (angina, AF); Orthopädie/Neurologie rarely needed for costochondritis or intercostal neuralgia | NVL KHK patient guideline: the Hausarzt assesses chest pain (Marburger Herz-Score) and refers to a Kardiologin according to risk; long-term care is shared by Hausarzt and Kardiologe [C39]. **Differs** for angina and AF (site: cardiology first) and intercostal neuralgia (site: neurology first). Costochondritis matches the site (general-practice first). |
| B2. Blood clot in the leg | `deep-vein-thrombosis` | Hausarzt the same day; out of hours 116117 or Notaufnahme. 112 if breathless or with chest pain (possible pulmonary embolism). | Angiologie (Innere Medizin und Angiologie) or Phlebologie for the ultrasound, often arranged by the Hausarzt the same day | Editorial. **Differs**: site lists vascular-surgery first; in Germany Gefäßchirurgie is rarely involved in DVT. |
| B3. Infections and flares for the Hausarzt | `pneumonia`, `uti`, `cellulitis`, `acute-hepatitis`, `gout`, `diverticulitis` | Hausarzt the same day or next day; out of hours 116117 (116117.de lists acute urinary tract infection and fever above 39 °C [C8]). Go to the Notaufnahme for shortness of breath or confusion (pneumonia), high fever with flank pain or rigors (pyelonephritis), a fast-spreading red area with fever (cellulitis), jaundice with confusion or bleeding (hepatitis), or severe left lower abdominal pain with fever (diverticulitis). | Pneumologie (rarely); Urologie by Überweisung for recurrent UTI; Dermatologie; Gastroenterologie (hepatitis, diverticulitis); Rheumatologie for recurrent gout; Chirurgie in hospital for complicated diverticulitis | Editorial. **Differs** from the site's first department for pneumonia (respiratory), UTI (urology), cellulitis (dermatology), gout (rheumatology) and diverticulitis (gastroenterology). Acute hepatitis matches the site's gastroenterology/general-practice pair; German first contact is the Hausarzt. |
| B4. Kidney stone colic | `kidney-stone` | Severe colic, or any fever: Notaufnahme (or 112 if you cannot travel). Milder pain in office hours: Hausarzt or Urologe the same day (Urologie is directly accessible, with open Sprechstunden [C16]). Out of hours: 116117 (acute abdominal pain is on its list [C8]). | Urologie (direct or Überweisung); Nephrologie only for recurrent or metabolic stones | Editorial. **Differs**: site puts urology first; in Germany severe colic usually goes to the Notaufnahme. |
| B5. Rash with nerve pain | `herpes-zoster` | Hausarzt or Hautarzt within 1–2 days (antivirals work best early); out of hours 116117. Same day if the rash is near the eye. | Dermatologie (direct); Augenheilkunde if near the eye; Schmerztherapie by Überweisung if pain persists | Editorial. **Differs**: Hausarzt is as usual a first contact as the Hautarzt. |
| B6. Facial weakness and temporal arteritis | `bells-palsy`, `giant-cell-arteritis` | Facial weakness: the same day. If any other stroke sign (arm or leg weakness, speech disturbance) or sudden onset with other symptoms, call 112. Otherwise Hausarzt the same day or Notaufnahme to rule out a stroke. New temple headache in someone over 50 with jaw pain: Hausarzt the same day; any vision change: Notaufnahme / Augenklinik at once. | Neurologie, HNO (Bell's palsy); Rheumatologie (Überweisung), Augenheilkunde (giant cell arteritis) | Editorial. **Differs** for giant cell arteritis: site puts rheumatology first, which in Germany is rarely reachable the same day. |
| B7. Ear and breast, straight to the specialist | `acute-otitis-media`, `mastitis` | Ear: Hausarzt or HNO-Arzt directly within 1–2 days; children to the Kinder- und Jugendarzt. Out of hours 116117 (severe ear pain is on its list [C8]). Mastitis: Frauenärztin directly within 1–2 days; while breastfeeding, also the Hebamme. Fever with spreading redness: same day. | HNO; Frauenheilkunde (abscess → hospital Gynäkologie) | Editorial. **Differs** for mastitis: site lists general-surgery; in Germany this is Frauenheilkunde (directly accessible, also in HzV [C14]). Hebamme role: **unverified** (no official page fetched). |
| B8. Spine fracture in osteoporosis | `osteoporotic-vertebral-fracture` | Sudden back pain after minor strain in someone with osteoporosis: Hausarzt or Orthopädie und Unfallchirurgie (direct) within days. Leg weakness, numbness or bladder problems: Notaufnahme. | Radiologie (X-ray/MRI) on Überweisung [C16]; Osteologie/Endokrinologie for bone treatment | Editorial. Site order (orthopedics first) fits Germany. "spine-surgery" only by referral. |

### 3C. `routine`: Hausarzt appointment (or a directly accessible specialist)

| Group | Ids | First contact (DE) | Who follows (referral / direct) | Notes / sources |
|---|---|---|---|---|
| C1. Self-care first, Hausarzt if needed | `common-cold`, `gastroenteritis`, `constipation`, `tonsillitis`, `tension-headache` | Self-care and pharmacy advice; Hausarzt if not better, if high fever or if dehydrated. Out of hours: 116117 (its examples include fever above 39 °C, persistent vomiting/diarrhoea, severe throat pain [C8]). | HNO for recurring tonsillitis (direct or Überweisung); Gastroenterologie on Überweisung for colonoscopy if constipation persists or with warning signs; Neurologie rarely | Editorial. **Differs**: "fever-clinic" does not exist; for tension headache Hausarzt, not neurology; for gastroenteritis and constipation Hausarzt first, not gastroenterology. |
| C2. Long-term conditions run by the Hausarzt | `hypertension`, `type-2-diabetes`, `hyperthyroidism`, `iron-deficiency-anaemia`, `asthma`, `copd`, `obstructive-sleep-apnoea` | Hausarzt appointment. Hypertension, diabetes, asthma and COPD are usually followed in a DMP (strukturiertes Behandlungsprogramm) at the Hausarzt. | Kardiologie/Nephrologie with comorbidity (hypertension); Diabetologische Schwerpunktpraxis (diabetes); Endokrinologie, and Nuklearmedizin on Überweisung for scintigraphy (hyperthyroidism); Gastroenterologie for endoscopy (iron deficiency); Pneumologie on Überweisung (asthma, COPD); Schlafmedizin/Schlaflabor, Pneumologie or HNO on Überweisung (sleep apnoea) | NVL patient guidelines: hypertension, asthma and COPD are managed long-term by the Hausarztpraxis, which refers to the Facharzt as needed; DMP via the Hausarzt [C38], [C40], [C41]. Hypertensive emergency → 112 [C38]. Diabetes, thyroid, anaemia, sleep apnoea: editorial. Nuklearmedizin needs Überweisung [C16]. **Differs** for all seven: site lists a specialty first (cardiology, endocrinology, hematology, respiratory). |
| C3. Upper and lower GI complaints | `gastritis`, `peptic-ulcer`, `gerd`, `ibs`, `functional-dyspepsia` | Hausarzt appointment. Black stools, vomiting blood, weight loss or trouble swallowing: same day; with collapse, 112. | Gastroenterologie on Überweisung for gastroscopy/colonoscopy | Editorial. **Differs**: site lists gastroenterology first. |
| C4. Muscles, joints and back | `lumbar-disc-herniation`, `cervical-spondylosis`, `frozen-shoulder`, `knee-osteoarthritis`, `hip-osteoarthritis`, `plantar-fasciitis`, `tennis-elbow`, `low-back-strain`, `back-muscle-strain`, `torticollis`, `coccydynia`, `greater-trochanteric-pain`, `achilles-tendinopathy`, `bakers-cyst`, `hamstring-injury`, `shin-splints`, `repetitive-strain-injury` | Hausarzt or Orthopädie und Unfallchirurgie directly (orthopaedic practices offer open walk-in hours [C16]). Back pain with leg weakness, numbness in the saddle area or bladder/bowel problems: Notaufnahme at once. Calf swelling with a Baker's cyst: same day, to rule out DVT. | Physiotherapie on Heilmittelverordnung [C37]; Radiologie (MRI) only on Überweisung [C16]; Spezielle Schmerztherapie on Überweisung for chronic pain; Neurochirurgie/Wirbelsäulenzentrum on Überweisung for a disc that needs surgery; Rheumatologie for inflammatory signs; Reha on Antrag [C36] | NVL Kreuzschmerz patient guideline: one doctor acts as "Lotse", either "Ihre Hausärztin oder ein behandelnder Spezialfacharzt", and refers on; involved fields include Allgemeinmedizin, Orthopädie, Unfallchirurgie, Schmerztherapie, Rehabilitationsmedizin, Neurologie [C42]. Other diagnoses: editorial. The site's orthopedics-first order fits Germany; "spine-surgery", "pain-management" and "rehabilitation" are referral or Antrag steps, not first stops. |
| C5. Inflammatory back pain | `ankylosing-spondylitis` | Hausarzt or Orthopädie und Unfallchirurgie | Rheumatologie on Überweisung (a Dringlichkeitscode helps with long waits [C17]) | Editorial. **Differs**: site lists rheumatology first, which is hard to reach directly. |
| C6. Nerve pain and headache | `migraine`, `cluster-headache`, `trigeminal-neuralgia`, `postherpetic-neuralgia`, `carpal-tunnel-syndrome`, `meralgia-paraesthetica` | Hausarzt appointment; Neurologie is directly accessible (open Sprechstunden [C16]). A sudden worst-ever headache: 112 (possible SAB). | Neurologie (nerve conduction for carpal tunnel and meralgia); Spezielle Schmerztherapie on Überweisung (postherpetic, trigeminal); Handchirurgie (Zusatz-Weiterbildung) or Orthopädie/Chirurgie for carpal tunnel surgery; Radiologie (MRI) on Überweisung | Editorial. **Differs**: site lists neurology, pain-management or orthopedics first. Hausarzt is the usual German entry. |
| C7. Ear, sinus, dizziness, eye, gynaecology: direct specialists | `bppv`, `sinusitis`, `conjunctivitis`, `dysmenorrhea`, `breast-pain` | Dizziness, sinusitis: Hausarzt or HNO-Arzt directly. Red eye: Hausarzt or Augenarzt directly; pain, reduced vision or light sensitivity → Augenarzt the same day. Period pain, breast pain: Frauenärztin directly (no referral, also in HzV [C14]; no TSS code [C9]). Sudden dizziness with other neurological signs: 112. | HNO; Augenheilkunde; Frauenheilkunde; Radiologie (mammography/ultrasound by the Frauenärztin) | Editorial. **Differs** for breast pain: site lists general-surgery; in Germany this is Frauenheilkunde. bppv, sinusitis and conjunctivitis match the site's specialty, but the Hausarzt is an equal first contact. |
| C8. Groin hernia | `inguinal-hernia` | Hausarzt or a chirurgische Praxis directly. A hard, painful bulge that will not go back, or vomiting: Notaufnahme at once. | Allgemein-/Viszeralchirurgie (outpatient or hospital) on Überweisung | Editorial. The site's general-surgery first fits; Hausarzt is the usual entry. |

Coverage check: A1 6 + A2 4 + A3 1 + B1 4 + B2 1 + B3 6 + B4 1 + B5 1 + B6 2 + B7 2 + B8 1 + C1 5 + C2 7 + C3 5 + C4 17 + C5 1 + C6 6 + C7 5 + C8 1 = 76.

### 3D. Open questions on the site's urgency (not changed)

1. **Kidney stones (renal colic)**, site `soon`: in Germany severe colic is usually taken to the Notaufnahme, and fever with an obstructing stone is an emergency. Consider a split: "severe pain or fever → Notaufnahme".
2. **Giant cell arteritis**, site `soon`: with any visual disturbance it is a same-hour emergency (risk of blindness). The German text should say so.
3. **Gallstones and acute cholecystitis**, site `emergency`: right for acute cholecystitis or colic with fever or jaundice. Known gallstones without symptoms or a single past colic are routine (Hausarzt). One record covers both.
4. **Deep vein thrombosis**, site `soon`: German practice expects diagnosis the same day. "soon" is acceptable only if the German text says "noch heute".
5. **Bell's palsy**, site `soon`: the German text should say "same day, and 112 if other stroke signs", because sudden facial weakness must be told apart from a stroke.

Sources: see the list under section 1 (`[C#]`).

## 4. Medicines named in the content

The English content names the medicines below (full extraction: `diseases`, `vitals`, `exams`, `pain-types`; 74 hits, of which 29 name a medicine or medicine class). Status is from the Arzneimittelverschreibungsverordnung (AMVV), Anlage 1, as published on gesetze-im-internet.de and read on 2026-12-02 [M1]. A substance listed in Anlage 1 is verschreibungspflichtig (Rx) except for the stated exemptions. A medicine that is not Rx is in most cases still apothekenpflichtig (sold only in a pharmacy) [M2].

| Medicine in content | Where | Name on a German pack / what the reader says | Status in Germany | Conflict with German advice |
|---|---|---|---|---|
| nitroglycerin (angina, heart attack, crushing pain) | `angina.signs[3]`, `angina.redFlags[1]`, `myocardial-infarction.signs[2]`, `pain-types.crushing-pain` | Glyceroltrinitrat; readers say "Nitro-Spray" or "Nitro-Kapsel" (the NVL patient sheet uses both words) [M3] | Rx: "Glyceroltrinitrat" is in AMVV Anlage 1 with no exemption [M1] | **Yes.** `angina.redFlags[1]` gives the UK/US rule "first dose fails, second dose after 5 minutes, still symptoms 5 minutes later". The German NVL patient sheet "Verhalten im Notfall bei KHK" (Sept 2023) lists "anhaltende Beschwerden, obwohl Sie Ihr Notfallmedikament genommen haben, etwa Ihr Nitro-Spray" as an emergency sign and says to call 112, then take the emergency medicine while waiting. It gives no two-dose, 5+5-minute schedule [M3]. German text: call 112 when pain persists after the Nitro-Spray; do not wait for a second dose. |
| paracetamol | `cluster-headache.signs[6]` | Paracetamol | Apothekenpflichtig OTC for oral use for mild to moderate pain or fever up to 10 g per pack; Rx above 10 g per pack; rectal forms OTC [M1] | No dose given. No conflict. |
| ibuprofen | `gastritis`, `peptic-ulcer`, `iron-deficiency-anaemia`, `functional-dyspepsia`, `cluster-headache` | Ibuprofen | OTC (apothekenpflichtig) orally up to 400 mg per tablet and 1,200 mg per day for mild to moderate pain and fever, and for migraine headache; Rx above that [M1] | Content names it only as a cause of stomach problems. No conflict. Do not use the US brand "Advil"; in Germany use the generic name. |
| aspirin | `gastritis.signs[4]`, `iron-deficiency-anaemia.signs[3]`, `functional-dyspepsia.signs[4]` | Acetylsalicylsäure, short "ASS" ("Aspirin" is a brand name that readers also use as a common word; editorial) | Oral ASS is not Rx; AMVV lists Acetylsalicylsäure only "zur parenteralen Anwendung" [M1]. OTC in pharmacies. | No conflict. Use "ASS (Acetylsalicylsäure, z. B. Aspirin)". |
| "painkillers" (generic) | tension headache, sinusitis, dysmenorrhoea, torticollis, breast pain, trigeminal neuralgia, hepatitis | Schmerzmittel | Mostly OTC as above | `acute-hepatitis.signs[6]` "ask a pharmacist or doctor before taking painkillers" matches German practice (Apotheken advise on OTC medicines) [M2]. No conflict. |
| antacids | `peptic-ulcer`, `pain-types.burning-pain`, `pain-types.vague-pain` | "Antazida", "Mittel gegen Sodbrennen"; also low-dose PPIs (Omeprazol, Pantoprazol, Esomeprazol 20 mg) and Famotidin 10 mg are OTC for heartburn | Antacids are OTC. Omeprazol/Esomeprazol 20 mg OTC for heartburn for max. 14 days, max. 280 mg per pack; Pantoprazol 20 mg OTC in packs of max. 14 units; Famotidin 10 mg OTC for max. 14 days [M1] | No conflict. |
| reliever inhaler ("blue reliever inhaler: 1 puff every 30 to 60 seconds, up to 10 puffs") | `asthma.redFlags[1]`, `asthma.redFlags[2]`, `asthma.seeDoctorSoon[1]`, `exams.spirometry` | "Bedarfsspray", "Notfallspray"; NVL calls it "Bedarfsmedikament … kurzwirkende Beta-2-Mimetika als Spray"; some patients use a "Fixkombination" (bronchodilator plus cortisone-like drug) as reliever [M4]. Common substance: Salbutamol. Inhalers are not colour-coded "blue" in Germany. | Rx: Salbutamol is in AMVV Anlage 1 with no exemption [M1] | **Yes (English text only).** The NVL patient sheet "Asthma – Wenn Atmen schwerfällt" (April 2023) tells patients to follow a personal "Asthma-Aktionsplan" with "konkrete Vorgehensschritte im Notfall" and gives no puff count [M4]. The current German overlay already refers to the action plan and says not to wait for the maximum puff count; keep that wording and drop "blue" and "10 puffs". |
| antibiotics | `pneumonia`, `mastitis`, `cellulitis`, `achilles-tendinopathy` (fluoroquinolones), `exams.urine-culture` | Antibiotikum / Antibiotika; fluoroquinolones e.g. Ciprofloxacin | Rx (e.g. Amoxicillin, Ciprofloxacin in Anlage 1) [M1] | No conflict. The 48-hour/2–3-day review points come from NHS pages; no German official page checked for those exact times (**unverified**). |
| antiviral medicine for shingles | `herpes-zoster.seeDoctorSoon[0]` | Aciclovir, Valaciclovir, Famciclovir, Brivudin (gesund.bund.de names these four) [M5] | Rx as tablets (Valaciclovir, Famciclovir, Brivudin listed; Aciclovir only exempt as lip-herpes cream/buccal tablet) [M1] | Minor. gesund.bund.de says treatment should start "innerhalb von 72 Stunden" [M5]; content says "within 3 days". Same meaning; use "innerhalb von 72 Stunden". |
| insulin; glucose-lowering medicine | `type-2-diabetes`, `vitals.blood-glucose` | Insulin; Metformin etc. | Rx [M1] | Ketone thresholds (0.6/1.5/3 mmol/L) are from NHS; check against DDG (see section 8). |
| anticoagulants / blood thinners | `pulmonary-embolism.signs[2]`, `vitals.heart-rhythm.notes[3]` | "Gerinnungshemmer", "Blutverdünner"; e.g. Apixaban, Rivaroxaban, Phenprocoumon (Marcumar) | Rx [M1] | No conflict. If the text ever names a vitamin-K antagonist, use Phenprocoumon (Marcumar), which German readers know better than warfarin (editorial, no source checked). |
| steroid tablets / steroids | `osteoporotic-vertebral-fracture`, `achilles-tendinopathy`, `giant-cell-arteritis` | "Kortison", "Kortisontabletten", "Glukokortikoide"; e.g. Prednisolon | Rx (Prednisolon, Prednison, Methylprednisolon, Dexamethason in Anlage 1; only low-strength hydrocortisone skin creams are OTC) [M1] | No conflict. gesund.bund.de lists "Einnahme von Kortison über längere Zeit" as an osteoporosis risk factor [M6]. Use "Kortison". |
| oral rehydration sachets | `gastroenteritis.seeDoctorSoon[3]` | "Elektrolyt-Ersatzlösungen" / "Elektrolytlösung" from "der Apotheke oder der Drogerie" [M7] | OTC (sold also in drugstores per gesund.bund.de) [M7] | No conflict. Current German overlay says "Elektrolytlösung aus Portionsbeuteln"; matches. |
| opioid painkillers | `constipation.seeDoctorSoon[5]`, `vitals.respiratory-rate.notes[1]`, `pain-types.hyperalgesia` | "Opioide", e.g. Tramadol, Tilidin, Morphin | Rx; strong opioids additionally under the Betäubungsmittelgesetz (BtM-Rezept) — Tramadol is in AMVV Anlage 1 [M1]; BtMG status not checked (**unverified**) | No conflict. |
| triptan injection or nasal spray; oxygen (cluster headache) | `cluster-headache.signs[6]` | "Triptane" as "Spritze oder Nasenspray"; "Einatmen reinen Sauerstoffs" with a mask over mouth and nose [M8] | Sumatriptan Rx except 50 mg tablets for migraine (pack max. 100 mg) after a doctor's first diagnosis; Naratriptan 2.5 mg and Almotriptan 12.5 mg tablets OTC for migraine on the same condition; Zolmitriptan Rx [M1]. All OTC triptan exemptions cover migraine only, never cluster headache. Medical oxygen is not listed in AMVV Anlage 1; how patients obtain it (prescription via GKV) is **unverified**. | No conflict with gesund.bund.de, which also names oxygen and triptans as injection/nasal spray [M8]. Add that OTC triptan tablets are for migraine and do not help cluster headache fast enough. |
| "some medicines" (GERD, gout, constipation triggers) | several | – | – | No product named. No change. |
| BP medicine | `hypertension.seeDoctorSoon[0]`, `vitals.blood-pressure.notes` | "Blutdrucksenker", "Blutdruckmedikamente" | Rx | No conflict. |

Sources for section 4 (all checked 2026-12-02):
- [M1] Bundesministerium der Justiz / BfJ, gesetze-im-internet.de: "Anlage 1 AMVV – Einzelnorm" (Verordnung über die Verschreibungspflicht von Arzneimitteln, Anlage 1, Stoffe und Zubereitungen nach § 1 Nr. 1). https://www.gesetze-im-internet.de/amvv/anlage_1.html
- [M2] BMG, gesund.bund.de: "Arzneimittel: von rezeptpflichtig bis freiverkäuflich". https://gesund.bund.de/arzneimittel-mit-und-ohne-rezept
- [M3] Nationale VersorgungsLeitlinien (BÄK, KBV, AWMF), leitlinien.de: Patientenblatt "Verhalten im Notfall bei KHK – Was Sie oder Ihre Angehörigen im Notfall tun können" (Gesundheitsinformation, September 2023). https://www.leitlinien.de/themen/khk/patientenblaetter/koronare-herzkrankheit-notfall (resolves to https://www.leitlinien.de/medien/khk/pdf/koronare-herzkrankheit-notfall-kip.pdf)
- [M4] Nationale VersorgungsLeitlinien, leitlinien.de: Patientenblatt "Asthma – Wenn Atmen schwerfällt" (Gesundheitsinformation, April 2023). https://www.leitlinien.de/themen/asthma/patientenblaetter/asthma-wenn-atmen-schwerfaellt (resolves to https://www.leitlinien.de/medien/asthma/pdf/asthma-kip.pdf)
- [M5] BMG, gesund.bund.de: "Gürtelrose (Herpes zoster): Symptome, Behandlung und Impfung". https://gesund.bund.de/guertelrose
- [M6] BMG, gesund.bund.de: "Osteoporose: Vorbeugung und Behandlung" (page carries the note "Dieser Artikel befindet sich in Überarbeitung"). https://gesund.bund.de/osteoporose
- [M7] BMG, gesund.bund.de: "Magen-Darm-Infektion durch Noroviren". https://gesund.bund.de/norovirus
- [M8] BMG, gesund.bund.de: "Cluster-Kopfschmerzen: Ursachen, Therapie". https://gesund.bund.de/cluster-kopfschmerzen

## 5. Screening, public-health and everyday advice in the content

| Content statement (English id) | What Germany's official advice says | Source |
|---|---|---|
| `hypertension.signs[3]` "If you are over 40 and have not had your blood pressure checked for more than 5 years, get it checked" (NHS rule) | The statutory "Gesundheits-Check-up" is open to all GKV-insured adults: once between 18 and 34, and every 3 years from 35. It includes a blood-pressure measurement, a fasting blood test for lipids and glucose (for 18–34 only with risk factors), from 35 a urine test, and once a hepatitis B/C test. Rewrite as: from 35, use the Check-up every 3 years (BP is measured there); younger adults once. | [P1] |
| `hypertension.signs[2]` "measured at a clinic, hospital or pharmacy" | Pharmacies in Germany offer BP measurement as a "pharmazeutische Dienstleistung"; see section 1 (helper-verified). The 140/90 and 135/85 thresholds are covered in section 2. | section 1 / 2 |
| `type-2-diabetes.signs[4]` higher risk: "people of Chinese, South Asian or African descent over 25, white people over 40 …" (NHS) | gesund.bund.de lists risk factors without ancestry or age-by-ancestry thresholds: overweight and too little physical activity, smoking, low-fibre high-fat high-sugar diet, certain medicines, genetic predisposition (family). Screening of glucose is part of the Check-up from 35 (18–34 only with risk factors). Remove the ancestry/age rule. Note: the gesund.bund.de diabetes page says it is under revision. | [P2], [P1] |
| `vitals.body-weight` waist and BMI cutoffs (China 24/28; waist 90/85; NHS Asian cutoffs) | See section 2 (BMI/waist research). | section 2 |
| `gastroenteritis.signs[5]` "stay off work or school until you have had no diarrhoea or vomiting for 2 days" (NHS) | Law: IfSG § 34(1) sentence 3 bars **children under 6** with (suspected) infectious gastroenteritis from Gemeinschaftseinrichtungen (Kita, Hort) — it does not bar older pupils or adults in general. IfSG § 42(1) bars people with (suspected) infectious gastroenteritis or hepatitis A/E from working with certain foods. gesund.bund.de (norovirus): Kita return "erst wieder 48 Stunden nach Abklingen der Symptome"; food workers "frühestens 2 Tage nach dem Abklingen der Symptome", with careful hand hygiene for the following 4–6 weeks. For other adults there is no statutory exclusion; sick leave follows the general rule (doctor's certificate if off more than 3 calendar days, unless the employer asks earlier). Rewrite: children under 6 stay away from Kita until 48 h after symptoms end; people who work with food stay off until at least 2 days after; everyone else stays home while ill and keeps strict hand hygiene. | [P3], [P4], [P5], [P6] |
| `acute-hepatitis.signs[4]` hepatitis A spreads via faeces … | Consistent with gesund.bund.de. Add the German specifics: hepatitis A is often acquired when travelling to countries with low sanitation standards and is preventable by vaccination; IfSG § 34 excludes people with hepatitis A or E from Gemeinschaftseinrichtungen (staff and attendees) until a doctor judges there is no further risk, and § 42 from food work. | [P7], [P3], [P4] |
| `acute-hepatitis.signs[5]` hepatitis B transmission | Consistent. Add: vaccination is recommended for all infants and young children and for adults with high infection risk (STIKO, as summarised by gesund.bund.de). The Check-up from 35 includes a one-off hepatitis B and C test. | [P8], [P1] |
| `acute-hepatitis.seeDoctorSoon[1]` "Symptoms of hepatitis when you are over 60" (NHS) | No German official page checked states an age-60 rule. **Unverified**; keep only if a clinician agrees. | – |
| `herpes-zoster` (no vaccination statement in content) and `postherpetic-neuralgia.signs[4]` risk groups | STIKO recommends shingles vaccination for everyone from 60, and from 50 with an underlying condition or immunosuppression (e.g. HIV, rheumatoid arthritis, SLE, IBD, COPD/asthma, chronic kidney disease, diabetes); two doses 2–6 months apart; GKV pays for these groups. Worth adding to the German edition as prevention. | [P9] |
| `osteoporotic-vertebral-fracture.signs[3]` risk factors | Matches gesund.bund.de list (higher age, female sex, low weight, previous fracture, calcium and vitamin D deficiency, lack of exercise, family history, smoking, heavy alcohol, long-term cortisone). No change except wording. | [P10] |
| `exams.bone-density-scan` "to check for osteoporosis" | Whether GKV pays a DXA scan without a fracture or specific risk (it is often a self-pay IGeL service) — **unverified**; ask in section 8. | – |
| `exams.stool-test` "fecal occult blood test" | In Germany the screening test is the immunological FOBT (iFOBT) within the statutory colorectal cancer screening programme; the site uses the test only diagnostically. Programme ages were not checked (**unverified**); do not present the stool test as screening. | – |
| `uti.seeDoctorSoon[3]` "65 or older, 15 or younger, male, pregnant, diabetes, catheter, immunosuppressed" (NHS list) | Not checked against the German S3 guideline on uncomplicated UTI (AWMF 043-044) — **unverified**; see section 8. | – |
| `repetitive-strain-injury.signs[3]` "ask your employer about changing how or how long you work" | German equivalents: the Betriebsarzt (occupational physician) and, after long sickness, Betriebliches Eingliederungsmanagement; an occupational disease may be a "Berufskrankheit". gesund.bund.de has pages on these topics (titles not individually checked: **unverified** wording). A sick note (eAU) is sent electronically to the Krankenkasse, but the employee must still tell the employer. | [P11], [P6] |
| Generic "stay off work" | Employee must report incapacity to the employer at once; if it lasts more than 3 calendar days, a doctor's certificate is due on the next working day; the employer may ask for it earlier (EntgFG § 5). | [P6] |
| Ethnicity/skin-colour notes (`mastitis.signs[2]`, `cellulitis`, `bakers-cyst`: redness harder to see on brown/black skin) | Clinical observation, not country-specific. Keep. | – |
| `diverticulitis.symptomNotes.rlq-pain` "In people of Asian descent it is often in the lower right" | Not a German official statement; for a German readership, left lower abdomen is the typical site (gesund.bund.de page on Divertikulitis exists, section 6). Keep the Asian note as secondary or remove. **Editorial.** | – |

Sources for section 5 (all checked 2026-12-02):
- [P1] BMG, gesund.bund.de: "Gesundheits-Check-up für Erwachsene". https://gesund.bund.de/gesundheits-check-up-fuer-erwachsene
- [P2] BMG, gesund.bund.de: "Diabetes Typ 2: Symptome und Behandlung" (marked "in Überarbeitung"). https://gesund.bund.de/diabetes-typ-2
- [P3] gesetze-im-internet.de: "§ 34 IfSG – Einzelnorm" (Gesundheitliche Anforderungen, Mitwirkungspflichten, Aufgaben des Gesundheitsamtes). https://www.gesetze-im-internet.de/ifsg/__34.html
- [P4] gesetze-im-internet.de: "§ 42 IfSG – Einzelnorm" (Tätigkeits- und Beschäftigungsverbote). https://www.gesetze-im-internet.de/ifsg/__42.html
- [P5] BMG, gesund.bund.de: "Magen-Darm-Infektion durch Noroviren". https://gesund.bund.de/norovirus
- [P6] gesetze-im-internet.de: "§ 5 EntgFG – Einzelnorm" (Anzeige- und Nachweispflichten); BMG, gesund.bund.de: "Elektronische Arbeitsunfähigkeitsbescheinigung". https://www.gesetze-im-internet.de/entgfg/__5.html ; https://gesund.bund.de/die-elektronische-arbeitsunfaehigkeitsbescheinigung-eau
- [P7] BMG, gesund.bund.de: "Hepatitis A: Ansteckung, Symptome, Vorbeugung". https://gesund.bund.de/hepatitis-a
- [P8] BMG, gesund.bund.de: "Hepatitis B: Ansteckung, Folgen, Vorbeugung". https://gesund.bund.de/hepatitis-b
- [P9] BMG, gesund.bund.de: "Gürtelrose (Herpes zoster): Symptome, Behandlung und Impfung". https://gesund.bund.de/guertelrose
- [P10] BMG, gesund.bund.de: "Osteoporose: Vorbeugung und Behandlung". https://gesund.bund.de/osteoporose
- [P11] gesund.bund.de URL list (sitemap, 2026-12-02) contains pages `betriebliches-eingliederungsmanagement`, `berufskrankheit`, `gesundheit-am-arbeitsplatz-chancen-und-pflichten`; contents not read (**unverified**).

The RKI website (rki.de, RKI-Ratgeber Norovirus) did not respond on 2026-12-02 (two attempts timed out). The 48-hour rule above is therefore taken from gesund.bund.de, which cites the RKI Ratgeber.

## 6. Local patient-information sources

Method: the complete URL lists of gesund.bund.de (sitemap, 1,045 non-code pages) and gesundheitsinformation.de (Atom sitemap, 1,344 entries) were downloaded on 2026-12-02 and searched for each item. Each chosen URL was then fetched with a pause of 1 s between requests; the HTTP status and the served `<title>` are recorded below. "broader" means the page covers a wider topic that includes the item. Result: 60 items have a specific page, 12 a broader page and 14 none (mastitis has a 2017 BÄK/KBV patient leaflet instead). Search engines were not available for the "none" items, so a page on a medical-society site may exist (**unverified**).

### Diseases (76)

| id | Kind | URL | Page title (as served) | Publisher | HTTP |
|---|---|---|---|---|---|
| hypertension | specific | https://gesund.bund.de/bluthochdruck | Bluthochdruck: Ursachen und Behandlung  | BMG, gesund.bund.de | 200 |
| angina | specific | https://gesund.bund.de/angina-pectoris | Angina Pectoris: Verlauf und Behandlung  | BMG, gesund.bund.de | 200 |
| myocardial-infarction | specific | https://gesund.bund.de/herzinfarkt | Herzinfarkt: Ursachen, Behandlung, Rehabilitation | BMG, gesund.bund.de | 200 |
| atrial-fibrillation | specific | https://gesund.bund.de/vorhofflimmern | Vorhofflimmern: Ursachen und Behandlung  | BMG, gesund.bund.de | 200 |
| aortic-dissection | specific | https://gesund.bund.de/aortendissektion | Aortendissektion: Ursachen und Therapie  | BMG, gesund.bund.de | 200 |
| deep-vein-thrombosis | specific | https://gesund.bund.de/tiefe-venenthrombose-tvt | Tiefe Venenthrombose (TVT): Ursachen und Behandlung | BMG, gesund.bund.de | 200 |
| common-cold | specific | https://gesund.bund.de/erkaeltung | Erkältung: Symptome und Behandlung  | BMG, gesund.bund.de | 200 |
| pneumonia | specific | https://gesund.bund.de/lungenentzuendung | Lungenentzündung (Pneumonie)  | BMG, gesund.bund.de | 200 |
| asthma | specific | https://gesund.bund.de/asthma | Asthma: Symptome, Verlauf und Behandlung  | BMG, gesund.bund.de | 200 |
| copd | specific | https://gesund.bund.de/chronisch-obstruktive-lungenerkrankung-copd | COPD: Symptome, Ursachen, Behandlung  | BMG, gesund.bund.de | 200 |
| gastritis | specific | https://gesund.bund.de/gastritis | Magenschleimhautentzündung (Gastritis)  | BMG, gesund.bund.de | 200 |
| peptic-ulcer | specific | https://gesund.bund.de/magengeschwuer | Magengeschwür (Magenulkus): Behandlung ; duodenal ulcer: gesund.bund.de/zwoelffingerdarmgeschwuer (in sitemap; not separately checked) | BMG, gesund.bund.de | 200 |
| appendicitis | specific | https://gesund.bund.de/blinddarmentzuendung | Blinddarmentzündung: Symptome und Therapie  | BMG, gesund.bund.de | 200 |
| gallstones-cholecystitis | specific | https://gesund.bund.de/gallensteine | Gallensteine: Ursachen und Behandlung  | BMG, gesund.bund.de | 200 |
| acute-pancreatitis | specific | https://gesund.bund.de/entzuendung-der-bauchspeicheldruese | Entzündung der Bauchspeicheldrüse  | BMG, gesund.bund.de | 200 |
| gerd | specific | https://gesund.bund.de/sodbrennen-refluxkrankheit | Sodbrennen, Refluxkrankheit: Symptome und Behandlung | BMG, gesund.bund.de | 200 |
| ibs | specific | https://gesund.bund.de/reizdarmsyndrom | Reizdarmsyndrom: Symptome und Behandlung  | BMG, gesund.bund.de | 200 |
| kidney-stone | specific | https://gesund.bund.de/nierensteine | Nierensteine und Harnleitersteine  | BMG, gesund.bund.de | 200 |
| uti | specific | https://gesund.bund.de/blasenentzuendung-harnwegsinfektion | Blasenentzündung (Zystitis): Behandlung  | BMG, gesund.bund.de | 200 |
| lumbar-disc-herniation | specific | https://gesund.bund.de/bandscheibenvorfall | Bandscheibenvorfall: Ursachen, Behandlung  | BMG, gesund.bund.de | 200 |
| cervical-spondylosis | broader | https://gesund.bund.de/nackenschmerzen | Nackenschmerzen: Ursachen und Behandlung  | BMG, gesund.bund.de | 200 |
| frozen-shoulder | specific | https://gesund.bund.de/schultersteife | Schultersteife: Ursachen, Verlauf, Behandlung  | BMG, gesund.bund.de | 200 |
| knee-osteoarthritis | specific | https://gesund.bund.de/kniearthrose-gonarthrose | Kniearthrose (Gonarthrose): Behandlung  | BMG, gesund.bund.de | 200 |
| gout | specific | https://gesund.bund.de/gicht | Gicht: Ursachen, Verlauf, Behandlung  | BMG, gesund.bund.de | 200 |
| plantar-fasciitis | specific | https://www.gesundheitsinformation.de/schmerzen-unter-dem-fuss-plantarfasziitis.html | Schmerzen unter dem Fuß (Plantarfasziitis) | IQWiG, gesundheitsinformation.de | 200 |
| tennis-elbow | specific | https://gesund.bund.de/tennisarm | Tennisarm: Ursachen, Verlauf, Behandlung  | BMG, gesund.bund.de | 200 |
| low-back-strain | specific | https://gesund.bund.de/ruecken-und-kreuzschmerzen | Rückenschmerzen: Ursachen, Verlauf und Rehabilitation | BMG, gesund.bund.de | 200 |
| costochondritis | none | – | none found on gesund.bund.de or gesundheitsinformation.de (URL lists of both sites checked) | – | – |
| migraine | specific | https://gesund.bund.de/migraene | Migräne: Symptome, Ursachen und Verlauf  | BMG, gesund.bund.de | 200 |
| tension-headache | specific | https://gesund.bund.de/spannungskopfschmerzen | Spannungskopfschmerzen: Ursachen, Therapie  | BMG, gesund.bund.de | 200 |
| stroke | specific | https://gesund.bund.de/schlaganfall | Schlaganfall: Symptome und Behandlung  | BMG, gesund.bund.de | 200 |
| trigeminal-neuralgia | specific | https://gesund.bund.de/trigeminusneuralgie | Trigeminusneuralgie: Ursachen und Therapie  | BMG, gesund.bund.de | 200 |
| herpes-zoster | specific | https://gesund.bund.de/guertelrose | Gürtelrose (Herpes zoster): Symptome, Behandlung und Impfung | BMG, gesund.bund.de | 200 |
| postherpetic-neuralgia | specific | https://www.gesundheitsinformation.de/anhaltende-schmerzen-nach-einer-guertelrose-post-zoster-neuralgie.html | Anhaltende Schmerzen nach einer Gürtelrose (Post-Zoster-Neuralgie) | IQWiG, gesundheitsinformation.de | 200 |
| carpal-tunnel-syndrome | specific | https://gesund.bund.de/karpaltunnelsyndrom | Karpaltunnelsyndrom: Ursachen und Therapie  | BMG, gesund.bund.de | 200 |
| bppv | specific | https://gesund.bund.de/gutartiger-lagerungsschwindel | Gutartiger Lagerungsschwindel: Ursachen, Behandlung | BMG, gesund.bund.de | 200 |
| bells-palsy | specific | https://gesund.bund.de/gesichtslaehmung-fazialisparese | Fazialisparese (Gesichtslähmung): Therapie  | BMG, gesund.bund.de | 200 |
| type-2-diabetes | specific | https://gesund.bund.de/diabetes-typ-2 | Diabetes Typ 2: Symptome und Behandlung  | BMG, gesund.bund.de | 200 |
| hyperthyroidism | specific | https://gesund.bund.de/schilddruesenueberfunktion | Schilddrüsenüberfunktion (Hyperthyreose)  | BMG, gesund.bund.de | 200 |
| iron-deficiency-anaemia | specific | https://www.gesundheitsinformation.de/eisenmangel-und-eisenmangel-anaemie.html | Eisenmangel und Eisenmangel-Anämie  | IQWiG, gesundheitsinformation.de | 200 |
| acute-otitis-media | specific | https://gesund.bund.de/akute-mittelohrentzuendung | Mittelohrentzündung: Symptome, Ursachen und Vorbeugung | BMG, gesund.bund.de | 200 |
| tonsillitis | specific | https://gesund.bund.de/mandelentzuendung | Mandelentzündung: Symptome und Behandlung  | BMG, gesund.bund.de | 200 |
| sinusitis | specific | https://gesund.bund.de/nasennebenhoehlenentzuendung | Nasennebenhöhlenentzündung: Symptome, Diagnose und Behandlung | BMG, gesund.bund.de | 200 |
| acute-angle-closure-glaucoma | broader | https://gesund.bund.de/glaukom | Glaukom: Ursachen, Verlauf, Behandlung  | BMG, gesund.bund.de | 200 |
| conjunctivitis | specific | https://gesund.bund.de/bindehautentzuendung | Bindehautentzündung: Ursachen, Behandlung  | BMG, gesund.bund.de | 200 |
| dysmenorrhea | specific | https://gesund.bund.de/regelschmerzen | Regelschmerzen: Symptome und Behandlung  | BMG, gesund.bund.de | 200 |
| obstructive-sleep-apnoea | specific | https://gesund.bund.de/obstruktive-schlafapnoe-osa | Obstruktive Schlafapnoe (OSA): Ursachen, Symptome und Behandlung | BMG, gesund.bund.de | 200 |
| back-muscle-strain | broader | https://gesund.bund.de/ruecken-und-kreuzschmerzen | Rückenschmerzen: Ursachen, Verlauf und Rehabilitation | BMG, gesund.bund.de | 200 |
| ankylosing-spondylitis | none | – | none found on gesund.bund.de or gesundheitsinformation.de; closest broader: gesund.bund.de/ruecken-und-kreuzschmerzen "Rückenschmerzen: Ursachen, Verlauf und Rehabilitation" | – | – |
| osteoporotic-vertebral-fracture | specific | https://gesund.bund.de/wirbelbruch | Wirbelbruch: Ursachen und Behandlung  | BMG, gesund.bund.de | 200 |
| intercostal-neuralgia | none | – | none found | – | – |
| torticollis | broader | https://gesund.bund.de/nackenschmerzen | Nackenschmerzen: Ursachen und Behandlung  | BMG, gesund.bund.de | 200 |
| coccydynia | none | – | none found | – | – |
| pulmonary-embolism | specific | https://gesund.bund.de/lungenembolie | Lungenembolie: Ursachen und Behandlung  | BMG, gesund.bund.de | 200 |
| mastitis | none | – | not on gesund.bund.de/gesundheitsinformation.de. Official alternative: ÄZQ for BÄK and KBV, Patienteninformation "Milchstau und Mastitis – Wenn sich die Brust beim Stillen entzündet" (Mai 2017; old), https://www.bundesaerztekammer.de/fileadmin/user_upload/_old-files/downloads/pdf-Ordner/Patienteninformationen/milchstau-mastitis.pdf (HTTP 200, PDF) | – | – |
| breast-pain | none | – | none found | – | – |
| subarachnoid-haemorrhage | broader | https://www.gesundheitsinformation.de/was-passiert-bei-einer-hirnblutung.html | Was passiert bei einer Hirnblutung?  | IQWiG, gesundheitsinformation.de | 200 |
| gastroenteritis | broader | https://gesund.bund.de/norovirus | Magen-Darm-Infektion durch Noroviren ; also gesundheitsinformation.de "Durchfall" https://www.gesundheitsinformation.de/durchfall.html (overview page, listed in its sitemap; status not separately checked) | BMG, gesund.bund.de | 200 |
| constipation | specific | https://gesund.bund.de/verstopfung-bei-erwachsenen | Verstopfung: Ursachen, Verlauf, Behandlung  | BMG, gesund.bund.de | 200 |
| diverticulitis | specific | https://gesund.bund.de/divertikulitis | Divertikulitis, Divertikelkrankheit: Symptome, Ursachen, Vorbeugung | BMG, gesund.bund.de | 200 |
| ruptured-spleen | none | – | none found | – | – |
| functional-dyspepsia | specific | https://gesund.bund.de/reizmagen-funktionelle-dyspepsie | Reizmagensyndrom (funktionelle Dyspepsie)  | BMG, gesund.bund.de | 200 |
| acute-hepatitis | broader | https://gesund.bund.de/hepatitis-a | Hepatitis A: Ansteckung, Symptome, Vorbeugung ; for hepatitis B: gesund.bund.de/hepatitis-b "Hepatitis B: Ansteckung, Folgen, Vorbeugung" (200) | BMG, gesund.bund.de | 200 |
| inguinal-hernia | specific | https://gesund.bund.de/hernien | Hernien: Ursachen, Behandlung, Vorbeugung  | BMG, gesund.bund.de | 200 |
| testicular-torsion | none | – | none found | – | – |
| cluster-headache | specific | https://gesund.bund.de/cluster-kopfschmerzen | Cluster-Kopfschmerzen: Ursachen, Therapie  | BMG, gesund.bund.de | 200 |
| giant-cell-arteritis | none | – | none found | – | – |
| hip-osteoarthritis | specific | https://gesund.bund.de/hueftarthrose | Hüftarthrose (Coxarthrose): Behandlung  | BMG, gesund.bund.de | 200 |
| greater-trochanteric-pain | broader | https://gesund.bund.de/schleimbeutelentzuendung | Schleimbeutelentzündung: Ursachen, Verlauf  | BMG, gesund.bund.de | 200 |
| achilles-tendinopathy | broader | https://gesund.bund.de/sehnenreizung | Sehnenreizung: Symptome und Behandlung  | BMG, gesund.bund.de | 200 |
| bakers-cyst | specific | https://gesund.bund.de/bakerzyste | Bakerzysten: Ursachen und Behandlung  | BMG, gesund.bund.de | 200 |
| hamstring-injury | broader | https://gesund.bund.de/muskelfaserriss | Muskelfaserriss: Behandlung und Vorbeugung  | BMG, gesund.bund.de | 200 |
| shin-splints | none | – | none found | – | – |
| meralgia-paraesthetica | none | – | none found | – | – |
| repetitive-strain-injury | broader | https://gesund.bund.de/sehnenscheidenentzuendung | Sehnenscheidenentzündung: Behandlung  | BMG, gesund.bund.de | 200 |
| cellulitis | specific | https://gesund.bund.de/wundrose-erysipel-phlegmone | Wundrose und Phlegmone: Behandlung  | BMG, gesund.bund.de | 200 |

### Body readings (10)

| id | Kind | URL | Page title (as served) | Publisher | HTTP |
|---|---|---|---|---|---|
| blood-pressure | specific | https://www.gesundheitsinformation.de/wie-wird-der-blutdruck-gemessen.html | Wie wird der Blutdruck gemessen? ; low BP on standing: gesund.bund.de/orthostatische-hypotonie (in sitemap; not separately checked) | IQWiG, gesundheitsinformation.de | 200 |
| heart-rate | broader | https://gesund.bund.de/herzrhythmusstoerung | Herzrhythmusstörung: Ursachen, Behandlung  | BMG, gesund.bund.de | 200 |
| heart-rhythm | specific | https://gesund.bund.de/vorhofflimmern | Vorhofflimmern: Ursachen und Behandlung  | BMG, gesund.bund.de | 200 |
| spo2 | none | – | none found (no gesund.bund.de or gesundheitsinformation.de page on pulse oximetry or SpO₂) | – | – |
| body-temperature | specific | https://www.gesundheitsinformation.de/wie-wird-die-koerpertemperatur-geregelt-und-was-ist-fieber.html | Wie wird die Körpertemperatur geregelt und was ist Fieber? | IQWiG, gesundheitsinformation.de | 200 |
| blood-glucose | specific | https://www.gesundheitsinformation.de/wie-wird-der-blutzucker-gemessen.html | Wie wird der Blutzucker gemessen? ; low glucose: gesundheitsinformation.de "Über- und Unterzuckerung bei Typ-2-Diabetes" https://www.gesundheitsinformation.de/ueber-und-unterzuckerung-bei-typ-2-diabetes.html (in sitemap; not separately checked) | IQWiG, gesundheitsinformation.de | 200 |
| respiratory-rate | none | – | none found | – | – |
| hrv | none | – | none found | – | – |
| sleep-breathing | specific | https://gesund.bund.de/obstruktive-schlafapnoe-osa | Obstruktive Schlafapnoe (OSA): Ursachen, Symptome und Behandlung | BMG, gesund.bund.de | 200 |
| body-weight | specific | https://gesund.bund.de/uebergewicht-adipositas | Starkes Übergewicht: Ursachen, Behandlung ; underweight: gesund.bund.de/untergewicht (in sitemap; not separately checked) | BMG, gesund.bund.de | 200 |

## 7. Search words

**Method.** "Most common" = the 20 symptoms linked to the most diseases in `src/content/diseases.json` (count in brackets), plus the two home-page "popular" chips that fall outside that list (`rlq-pain`, `joint-pain`, listed at the end for completeness but not counted). No official German source publishes search-query data, and the session's web-search budget was used up before search-volume tools could be checked. The words below are therefore **editorial proposals, unverified**. Where a German official patient page uses the word in its title, that is noted as evidence that the word is current standard usage. Check the list against Google Trends (Germany) or Search Console data before publishing.

Two general points apply to every row:
- Several current aliases use Swiss spelling without ß (`Füsse`, `Schweissausbruch`, `schweissgebadet`, `ausser Atem`, `unregelmässiger Puls`, `mir ist heiss`, `Gesäss`). For Germany, display the ß forms (`Füße`, `Schweißausbruch`, `außer Atem`, `unregelmäßiger Puls`, `mir ist heiß`, `Gesäß`). Search already folds ß, so this is a display fix, not a matching fix.
- Austrian forms (`speiben`) can stay as aliases but should not be the visible German-Germany wording.

| Symptom id (links) | Current German name | Add for Germany (proposal) | Evidence for usage |
|---|---|---|---|
| nausea-vomiting (21) | Übelkeit und Erbrechen | `mir ist schlecht`, `übergeben`, `Brechdurchfall`, `Magen-Darm` | – |
| headache (14) | Kopfschmerzen | `Druck im Kopf`, `Kopfschmerzen Stirn`, `Kopfschmerzen hinten` | gesund.bund.de titles use "Kopfschmerzen" (Spannungskopfschmerzen, Cluster-Kopfschmerzen) |
| fever (14) | Fieber | `Temperatur haben`, `fiebrig`, `erhöhte Temperatur` (present), `Fieber messen` | gesundheitsinformation.de "Wie wird die Körpertemperatur geregelt und was ist Fieber?" |
| stiffness (12) | Steifheit und eingeschränkte Beweglichkeit | `verspannt`, `Verspannung`, `Nacken verspannt`, `steifer Nacken` | gesund.bund.de/gesundheitsinformation.de "Nackenschmerzen", "Schultersteife" |
| fatigue (10) | Müdigkeit (Fatigue) | `erschöpft`, `Erschöpfung`, `antriebslos`, `Abgeschlagenheit` | gesund.bund.de zoster page uses "Abgeschlagenheit" |
| chest-pain (9) | Brustschmerzen | `Herzstechen`, `Druck auf der Brust`, `Engegefühl in der Brust`, `Stiche in der Brust` | NVL KHK patient sheet uses "Engegefühl, heftiger Druck im Brustkorb" |
| shortness-of-breath (9) | Atemnot | `kriege keine Luft`, `kurzatmig`, `Atembeschwerden` | NVL KHK sheet: "Luftnot, Atemnot" |
| blurred-vision (8) | Verschwommenes Sehen | `Sehstörungen`, `Augenflimmern`, `Schleier vor den Augen`, `verschwommen sehen` | – |
| upper-back-pain (8) | Schmerzen im oberen Rücken | `BWS-Schmerzen` (Brustwirbelsäule), `Schmerzen zwischen den Schulterblättern` (present), `Rücken verspannt` | – |
| leg-pain (7) | Beinschmerzen | `Wadenschmerzen` (present), `Ischias` (short form), `Schmerzen im Bein`, `schwere Beine` | gesundheitsinformation.de "Ischias-Schmerzen (Ischialgie)" |
| confusion (7) | Plötzliche Verwirrtheit | `verwirrt`, `durcheinander`, `wirres Reden` | – |
| bloating (7) | Blähungen | `aufgebläht`, `Bauch aufgebläht`, `Pupsen` (colloquial) | – |
| poor-sleep (7) | Schlechter Schlaf | `Schlaflosigkeit`, `Durchschlafstörung`, `Einschlafstörung`, `kann nicht schlafen` | gesundheitsinformation.de "Schlafprobleme und Schlafstörungen (Insomnie)" |
| numbness (7) | Taubheit oder Kribbeln in Händen oder Füßen | `Taubheitsgefühl`, `Kribbeln in den Händen`, `eingeschlafene Hände`, `Füße kribbeln` (ß) | – |
| arm-hand-pain (6) | Schmerzen im Arm oder in der Hand | `Armschmerzen`, `Handschmerzen`, `Handgelenkschmerzen`, `Arm tut weh links` | – |
| face-pain (6) | Gesichtsschmerzen | `Zahnschmerzen` (readers often start here), `Nervenschmerzen im Gesicht`, `Kieferschmerzen` (present) | gesund.bund.de "Trigeminusneuralgie" |
| low-back-pain (6) | Schmerzen im unteren Rücken | `Rückenschmerzen` (bare), `LWS-Schmerzen` (Lendenwirbelsäule), `Ischias` | gesund.bund.de "Rücken- und Kreuzschmerzen" (h1) |
| cough (6) | Husten | `Hustenreiz`, `Husten mit Schleim`, `Bronchitis` (lay word for a chesty cough), `Husten nachts` | gesundheitsinformation.de "Husten", "Ungeklärter chronischer Husten" |
| epigastric-pain (6) | Magenschmerzen (Schmerzen im Oberbauch) | `Oberbauchschmerzen`, `Magendrücken`, `Sodbrennen`, `Bauchschmerzen oben` | gesund.bund.de "Sodbrennen und Refluxkrankheit", "Reizmagen" |
| shoulder-pain (5) | Schulterschmerzen | `Schulter tut weh beim Heben`, `Arm heben schmerzt` | gesund.bund.de "Schulterschmerzen" (sitemap) |
| *rlq-pain* (home chip) | Schmerzen im rechten Unterbauch | `Blinddarm` (bare word), `Unterbauchschmerzen rechts` | gesund.bund.de "Blinddarmentzündung" |
| *joint-pain* (home chip) | Gelenkschmerzen | `Rheuma` (lay umbrella word), `Gelenke geschwollen`; fix `grosser Zeh` → `großer Zeh` | – |

## 8. Open questions for a clinician in Germany

Readings
1. **BP classifier.** Should the German edition grade office BP with the NVL Hypertonie 2023 grades plus the ESH/DHL sub-bands (optimal < 120/80, normal 120–129/80–84, hochnormal 130–139/85–89), as proposed here? Or should it follow the ESC 2024 three-band scheme that the DGK publishes (< 120/70, 120–139/70–89, ≥ 140/90)? How should the page treat a home reading entered into an office-based classifier?
2. **Hypertensive crisis wording.** The NVL uses > 180/110 for "hypertensive Entgleisung" (re-measure after about 30 min rest, see the doctor the same day) and requires acute symptoms for a "Notfall". Is "> 180/110, measure again after 30 minutes of rest" the right patient instruction? The current text says 1 minute.
3. **Low BP.** No German guideline gives a number. Should the band disappear, carry the Herzstiftung's < 110 systolic (press release 2020), or be symptom-only?
4. **Glucose.** Use the DDG/NVL fasting cutoff of 100 mg/dl (5,6 mmol/l) or the DEGAM/AkdÄ value of 110 mg/dl (6,1 mmol/l) for "abnorme Nüchternglukose"? Should mg/dl be the primary unit nationally, or does the reader's region (east/west) or meter decide? Confirm the hypoglycaemia levels (< 70 / < 54 mg/dl, or IQWiG's < 60 mg/dl) and the HHS threshold (≥ 600 mg/dl).
5. **Ketones in `type-2-diabetes`.** The NHS thresholds (0.6 / 1.5 / 3 mmol/L) are on the page. The DDG treats > 3 mmol/l β-hydroxybutyrate as clearly pathological. Are the lower action levels correct for German patients?
6. **Temperature.** Is the IQWiG scale (37,5 / 38 / 39,5 / 41 °C, core) the right one for the bands? Which site should the page assume when a reader enters a value (ear, rectal, oral, armpit)? Confirm a hypothermia threshold (< 35 °C) from a German source.
7. **Resting pulse.** gesund.bund.de says 60–80 and IQWiG says 60–90. Which upper bound should the "normal" band use, and may the < 60 / > 100 convention be kept with a German source?
8. **SpO₂.** Germany has no home cutoffs. Is it acceptable to say "under 92 % with an acute illness (under 88 % with COPD): see a doctor; with breathlessness call 112", derived from the in-hospital targets of the S3 oxygen guideline (expired 30.06.2024, under revision)?
9. **Sleep apnoea grades.** Confirm the AHI grades (5 / 15 / 30) and the diagnostic rule from AWMF 063-001; the current source (MSD) must go. Which specialists in Germany may do Polygraphie under the KV approval?
10. **BMI 80+ and waist.** Is there a German age-specific BMI recommendation for older adults? Does the 2024 S3 Adipositas guideline keep waist ≥ 102 / ≥ 88 cm (and a lower ≥ 94 / ≥ 80 cm level)?

Care routes and urgency (see also the five urgency questions in section 3D: kidney stones, giant cell arteritis, gallstones vs. cholecystitis, DVT, Bell's palsy)
11. Which diseases with `soon` should tell readers to go straight to a Facharzt (Augenarzt, HNO, Frauenarzt, Hautarzt) instead of the Hausarzt? Is a same-day 116117 call the right advice for `soon` conditions outside practice hours?
12. Should `kidney-stone` (`soon`) and `diverticulitis` (`soon`) keep that urgency, given that severe colic and peritonism lead patients to the Notaufnahme in Germany?
13. Mastitis and breast pain: confirm Frauenarzt/Frauenärztin (and the Hebamme during the postpartum period) as first contact in place of general surgery.
14. DVT: same-day Hausarzt or direct Notaufnahme? Which specialty does the follow-up (Angiologie, Phlebologie, Gefäßchirurgie)?

Medicines and advice
15. Angina: replace the "second dose after 5 minutes" escalation with the NVL patient sheet rule (call 112 when pain persists despite the Nitro-Spray, take the emergency medicine while waiting)? How many Nitro doses do German cardiologists tell patients to take before calling?
16. Pneumonia, mastitis, cellulitis: are "no improvement after 48 h / 2–3 days of antibiotics" the timings German doctors give?
17. Gastroenteritis: confirm wording for adults not covered by IfSG §§ 34/42 (stay home while ill, return when symptom-free; no fixed 48-hour rule).
18. UTI: does the NHS list of people who should see a doctor (65+, ≤ 15, men, pregnancy, diabetes, catheter, immunosuppression) match the German S3 guideline on uncomplicated UTI (AWMF 043-044)?
19. Acute hepatitis: is "symptoms of hepatitis when you are over 60" a German indication for a prompt visit?
20. Bone density: when does the GKV pay for a DXA scan, and should the exam page say it is often self-pay (IGeL)?

System facts still to confirm (not clinical, but needed for the page text)
21. Which centre serves each Land for the Giftnotruf (Berlin, Bonn, Freiburg, München), and the phone access to the Apothekenfinder 22833.
22. Whether pharmazeutische Dienstleistungen such as the BP risk check are free to the patient.
23. The promulgation date of the Notfallreform and when Akutleitstellen and INZ start operating in each region.
