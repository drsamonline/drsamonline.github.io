/* ayush-1.pack.js — NABH AYUSH hospital accreditation, 1st Edition.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * Effective 1 August 2026, one book for all six AYUSH disciplines. It replaced
 * the system-wise standards — Ayurveda 2nd Edition 2016, Homoeopathy 2nd
 * Edition July 2016, Unani and Siddha 1st Edition 2009, Yoga and Naturopathy
 * 2nd Edition 2017 — on 31 July 2026.
 */
(function (root) {
  var PACK = {
 "id": "ayush-1",
 "name": "NABH AYUSH — Hospitals, 1st Edition",
 "short": "AYUSH",
 "standard": "NABH Accreditation Standards for AYUSH Hospitals, 1st Edition, effective 1 August 2026",
 "effective": "1 August 2026",
 "note": "One standard, uniformly applicable across Ayurveda, Yoga and Naturopathy, Unani, Siddha, Homoeopathy and Sowa-Rigpa. It replaces the system-wise standards retired on 31 July 2026. Requirement summaries are written in our own words; purchase the guidebook for the notified text.",
 "categories": [
  "Manual",
  "Policy",
  "SOP",
  "Form",
  "Register",
  "Checklist",
  "Committee Record",
  "HR File",
  "Audit Tool",
  "Statutory Licence"
 ],
 "templates": [
  {
   "id": "ay-scope",
   "code": "AAC-01",
   "title": "Policy — Scope of AYUSH Services and Admission",
   "category": "Policy",
   "chapter": "AAC",
   "summary": "Which AYUSH services the hospital offers, to whom, and who may be admitted.",
   "elements": [
    "AAC.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Disciplines practised"
    },
    {
     "type": "table",
     "cols": [
      "Discipline",
      "Services",
      "Therapist in charge",
      "Hours"
     ],
     "rows": [
      [
       "Ayurveda",
       "",
       "",
       ""
      ],
      [
       "Homoeopathy",
       "",
       "",
       ""
      ],
      [
       "Yoga and Naturopathy",
       "",
       "",
       ""
      ],
      [
       "Unani",
       "",
       "",
       ""
      ],
      [
       "Siddha",
       "",
       "",
       ""
      ],
      [
       "Sowa-Rigpa",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Admission criteria"
    },
    {
     "type": "list",
     "items": [
      "Patients whose condition falls within the defined AYUSH scope are admitted.",
      "Patients needing care outside the scope receive first aid and are referred.",
      "Admission is decided by a registered AYUSH practitioner and the reason is recorded."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Display"
    },
    {
     "type": "p",
     "text": "The scope of services, including which therapies are offered, is displayed at registration and on the website.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: displayed scope, admission register with reasons, referral forms for out-of-scope patients."
    }
   ]
  },
  {
   "id": "ay-assessment",
   "code": "AAC-02",
   "title": "SOP — Initial Assessment in an AYUSH Setting",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "The AYUSH assessment, its time frame, and what must be recorded.",
   "elements": [
    "AAC.3",
    "AAC.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Time frames"
    },
    {
     "type": "table",
     "cols": [
      "Setting",
      "Assessment within",
      "Re-assessment"
     ],
     "rows": [
      [
       "Out-patient",
       "",
       ""
      ],
      [
       "In-patient",
       "",
       ""
      ],
      [
       "Day care therapy",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Content"
    },
    {
     "type": "list",
     "items": [
      "Presenting complaint with chronology.",
      "AYUSH assessment appropriate to the discipline: constitution and current imbalance, or the equivalent in that system.",
      "Physical examination with vitals.",
      "Risk screening: falls, pressure ulcer, infection.",
      "Diet, sleep, bowel, occupation and habits.",
      "Suitability for the therapies proposed, and contraindications."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Recorded by"
    },
    {
     "type": "p",
     "text": "A registered AYUSH practitioner of the relevant discipline, supported by nursing assessment on arrival.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: records showing the AYUSH assessment completed within the stated time, with contraindications considered."
    }
   ]
  },
  {
   "id": "ay-referral",
   "code": "AAC-03",
   "title": "SOP and Form — Referral and Transfer",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "Referral out, transfer, and the handover.",
   "elements": [
    "AAC.5"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Procedure"
    },
    {
     "type": "list",
     "items": [
      "The practitioner decides the patient needs care outside the AYUSH scope.",
      "The receiving facility is contacted and acceptance recorded.",
      "A clinical summary is completed and sent with the patient.",
      "Transfers are accompanied by trained staff."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Form"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient and hospital number",
       ""
      ],
      [
       "Reason for referral",
       ""
      ],
      [
       "AYUSH diagnosis or assessment",
       ""
      ],
      [
       "Therapies given so far",
       ""
      ],
      [
       "Condition at transfer",
       ""
      ],
      [
       "Receiving facility and acceptance",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: referral register, completed forms, documented acceptance."
    }
   ]
  },
  {
   "id": "ay-discharge",
   "code": "AAC-04",
   "title": "SOP and Format — Discharge",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "The discharge process, the summary and the advice the patient leaves with.",
   "elements": [
    "AAC.10"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Process"
    },
    {
     "type": "list",
     "items": [
      "Discharge decided by the treating practitioner and recorded.",
      "Summary prepared within the stated time.",
      "Medicines, therapies to continue, diet and follow-up explained and documented."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Summary"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Diagnosis and AYUSH assessment",
       ""
      ],
      [
       "Therapies given",
       ""
      ],
      [
       "Condition at discharge",
       ""
      ],
      [
       "Medicines with dose and duration",
       ""
      ],
      [
       "Diet and lifestyle advice",
       ""
      ],
      [
       "Follow-up date and warning signs",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: discharge summaries complete and signed, patient able to state follow-up and diet advice."
    }
   ]
  },
  {
   "id": "ay-uniform-care",
   "code": "COP-01",
   "title": "Policy — Uniform Care and AYUSH Protocols",
   "category": "Policy",
   "chapter": "COP",
   "summary": "The same standard in every setting, and the written protocols behind it.",
   "elements": [
    "COP.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Policy"
    },
    {
     "type": "p",
     "text": "Care follows written protocols and is delivered to the same standard in out-patient, in-patient, day-care and therapy settings.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Protocols"
    },
    {
     "type": "table",
     "cols": [
      "Protocol",
      "Discipline",
      "Approved on",
      "Review date",
      "Owner"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Identification"
    },
    {
     "type": "p",
     "text": "Two identifiers are used before every therapy, every medicine and every sample.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: protocols available at the point of care, staff able to state the identification rule."
    }
   ]
  },
  {
   "id": "ay-consent",
   "code": "COP-02",
   "title": "Policy and Forms — Consent, Including Therapy Consent",
   "category": "Policy",
   "chapter": "COP",
   "summary": "General consent, and the separate consent a therapy needs.",
   "elements": [
    "COP.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. General consent",
     "text_hi": "1. सामान्य सहमति",
     "text_mr": "1. सामान्य संमती",
     "text_gu": "1. સામાન્ય સંમતિ"
    },
    {
     "type": "p",
     "text": "Taken at admission for assessment, routine care and record use, in a language the patient understands.",
     "exemplar": true,
     "text_hi": "मूल्यांकन, नियमित देखभाल और रिकॉर्ड के उपयोग के लिए भर्ती के समय, ऐसी भाषा में ली गई जिसे मरीज समझता हो।",
     "text_mr": "मूल्यांकन, नियमित काळजी आणि नोंदींच्या वापरासाठी दाखल करताना, रुग्णाला समजेल अशा भाषेत घेतलेली.",
     "text_gu": "મૂલ્યાંકન, નિયમિત સંભાળ અને રેકોર્ડના ઉપયોગ માટે દાખલ કરતી વખતે લેવામાં આવે છે, એવી ભાષામાં જે દર્દી સમજતો હોય."
    },
    {
     "type": "h2",
     "text": "2. Therapy consent",
     "text_hi": "2. थेरेपी सहमति",
     "text_mr": "2. उपचार संमती",
     "text_gu": "2. સારવારની સંમતિ"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Therapy proposed",
       ""
      ],
      [
       "Number of sessions planned",
       ""
      ],
      [
       "Expected benefit",
       ""
      ],
      [
       "Known risks and discomfort",
       ""
      ],
      [
       "Alternatives",
       ""
      ],
      [
       "Consent by",
       ""
      ],
      [
       "Signature and date",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Special cases",
     "text_hi": "3. विशेष मामले",
     "text_mr": "3. विशेष प्रकरणे",
     "text_gu": "3. વિશેષ કિસ્સાઓ"
    },
    {
     "type": "list",
     "items": [
      "Guardian consent for minors and for patients unable to consent.",
      "Separate consent where a procedure carries more than minimal risk.",
      "Consent recorded before the first session, not during it."
     ],
     "exemplar": true,
     "items_hi": [
      "नाबालिगों और सहमति देने में असमर्थ मरीजों के लिए अभिभावक की सहमति।",
      "जहां किसी प्रक्रिया में न्यूनतम जोखिम से अधिक जोखिम हो, वहां अलग सहमति।",
      "पहली सत्र से पहले सहमति दर्ज की जाए, सत्र के दौरान नहीं।"
     ],
     "items_mr": [
      "अल्पवयीन आणि संमती देण्यास असमर्थ असलेल्या रुग्णांसाठी पालकांची संमती.",
      "ज्या प्रक्रियेत किमान धोक्यापेक्षा जास्त धोका असतो तिथे स्वतंत्र संमती.",
      "पहिल्या सत्रापूर्वी संमती नोंदवली जाते, सत्रादरम्यान नाही."
     ],
     "items_gu": [
      "સગીરો અને સંમતિ આપવા અસમર્થ દર્દીઓ માટે વાલીની સંમતિ.",
      "જ્યાં કોઈ પ્રક્રિયામાં ન્યૂનતમ જોખમ કરતાં વધુ જોખમ હોય ત્યાં અલગ સંમતિ.",
      "પહેલા સત્ર પહેલાં સંમતિ નોંધવામાં આવે છે, તે દરમિયાન નહીં."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: therapy consents in the record before the first session, language of explanation noted."
    }
   ]
  },
  {
   "id": "ay-high-risk",
   "code": "COP-03",
   "title": "SOP — High-risk Patients and Contraindications",
   "category": "SOP",
   "chapter": "COP",
   "summary": "Who is flagged, and which therapies are contraindicated.",
   "elements": [
    "COP.8"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient flags"
    },
    {
     "type": "table",
     "cols": [
      "Flag",
      "Care change",
      "Recorded by"
     ],
     "rows": [
      [
       "Falls risk",
       "",
       ""
      ],
      [
       "Cardiac or uncontrolled hypertension",
       "",
       ""
      ],
      [
       "Pregnancy",
       "",
       ""
      ],
      [
       "Bleeding disorder or anticoagulation",
       "",
       ""
      ],
      [
       "Skin integrity",
       "",
       ""
      ],
      [
       "Frailty",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Therapy contraindications"
    },
    {
     "type": "table",
     "cols": [
      "Therapy",
      "Contraindicated in",
      "Precaution"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: risk screening on admission, contraindication list available in each therapy room, records showing it was applied."
    }
   ]
  },
  {
   "id": "ay-resuscitation",
   "code": "COP-04",
   "title": "SOP — Resuscitation and Code Blue",
   "category": "SOP",
   "chapter": "COP",
   "summary": "How a collapse during a therapy is called and handled.",
   "elements": [
    "COP.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Procedure"
    },
    {
     "type": "list",
     "items": [
      "Any staff member calls code blue and starts basic life support.",
      "Therapy is stopped and the patient made safe.",
      "The team attends within the stated time.",
      "The event is documented, reviewed and debriefed."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Crash cart"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Present",
      "In date",
      "Checked on",
      "By"
     ],
     "rows": [
      [
       "Defibrillator",
       "",
       "",
       "",
       ""
      ],
      [
       "Airway and suction",
       "",
       "",
       "",
       ""
      ],
      [
       "Emergency drugs",
       "",
       "",
       "",
       ""
      ],
      [
       "Oxygen",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: daily crash cart checklist, code blue register, one debrief recorded."
    }
   ]
  },
  {
   "id": "ay-therapy-room",
   "code": "COP-05",
   "title": "SOP — Therapy Room Safety and Session Record",
   "category": "SOP",
   "chapter": "COP",
   "summary": "Preparation, privacy, monitoring during a session, and the record.",
   "elements": [
    "COP.5",
    "COP.9"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Before the session"
    },
    {
     "type": "list",
     "items": [
      "Identity confirmed with two identifiers.",
      "Consent on file.",
      "Contraindications checked.",
      "Therapy room cleaned and prepared.",
      "Privacy ensured; attendant present where required by policy."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. During"
    },
    {
     "type": "table",
     "cols": [
      "Time",
      "Observation",
      "Action",
      "Recorded by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. After"
    },
    {
     "type": "p",
     "text": "The patient is observed for the stated period, the session is recorded, and any adverse reaction is reported.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: session records for a sample week, cleaning log, one adverse reaction traced to a report."
    }
   ]
  },
  {
   "id": "ay-panchakarma",
   "code": "COP-06",
   "title": "Record — Panchakarma Course Plan and Session Log",
   "category": "Form",
   "chapter": "COP",
   "summary": "The course plan and the session-by-session record for each therapy.",
   "elements": [
    "COP.5",
    "COP.9"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Course plan"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Assessment and indication",
       ""
      ],
      [
       "Therapies planned",
       ""
      ],
      [
       "Number of sessions",
       ""
      ],
      [
       "Practitioner in charge",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Session log"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Therapy",
      "Therapist",
      "Pre-observation",
      "Post-observation",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Review"
    },
    {
     "type": "p",
     "text": "The course is reviewed at the stated interval and the decision to continue, change or stop is recorded with the reason.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: course plan and log for each patient, therapist identified for every session, review recorded."
    }
   ]
  },
  {
   "id": "ay-diet",
   "code": "COP-07",
   "title": "Format — Diet, Lifestyle and Pathya Advice",
   "category": "Form",
   "chapter": "COP",
   "summary": "What the patient is asked to do at home, written down.",
   "elements": [
    "COP.11"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Advice"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Advise",
      "Avoid"
     ],
     "rows": [
      [
       "Food",
       "",
       ""
      ],
      [
       "Fluids",
       "",
       ""
      ],
      [
       "Sleep and rest",
       "",
       ""
      ],
      [
       "Activity",
       "",
       ""
      ],
      [
       "Other",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Understanding checked"
    },
    {
     "type": "p",
     "text": "The patient or family repeats the advice back; understanding is recorded.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: advice recorded in the case sheet, teach-back documented."
    }
   ]
  },
  {
   "id": "ay-pharmacy",
   "code": "MOM-01",
   "title": "SOP — AYUSH Pharmacy Services",
   "category": "SOP",
   "chapter": "MOM",
   "summary": "Licence, storage, dispensing and the medicines in use.",
   "elements": [
    "MOM.1",
    "MOM.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Licensing"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Drug licence",
       ""
      ],
      [
       "Valid to",
       ""
      ],
      [
       "Registered pharmacist",
       ""
      ],
      [
       "Registration number",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Storage"
    },
    {
     "type": "list",
     "items": [
      "Temperature and humidity recorded daily.",
      "Expiry checked monthly; near-expiry stock separated.",
      "Raw materials and finished medicines stored apart.",
      "Poisons and restricted items in a separate locked cupboard."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Dispensing"
    },
    {
     "type": "list",
     "items": [
      "Every prescription screened for legibility, dose and duplication.",
      "Issue recorded against the prescription.",
      "Discrepancies referred to the prescriber the same day."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: licence, temperature log, expiry check, dispensing register reconciled to a sample day."
    }
   ]
  },
  {
   "id": "ay-batch",
   "code": "MOM-02",
   "title": "Register — In-house Preparation and Batch Record",
   "category": "Register",
   "chapter": "MOM",
   "summary": "When the hospital prepares its own medicines: what went in, who made it, and what came out.",
   "elements": [
    "MOM.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Batch record"
    },
    {
     "type": "table",
     "cols": [
      "Batch no.",
      "Date",
      "Medicine",
      "Ingredients and quantity",
      "Method reference",
      "Yield",
      "Prepared by",
      "Checked by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Quality checks"
    },
    {
     "type": "table",
     "cols": [
      "Batch",
      "Test",
      "Result",
      "Released by",
      "Date"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Recall"
    },
    {
     "type": "p",
     "text": "A batch found defective is withdrawn, the affected patients are traced from the dispensing log, and the recall is recorded.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: batch records complete, quality checks signed, one recall traced end to end if one occurred."
    }
   ]
  },
  {
   "id": "ay-dispensing",
   "code": "MOM-03",
   "title": "Register — Dispensing and Issue",
   "category": "Register",
   "chapter": "MOM",
   "summary": "Every issue against a prescription.",
   "elements": [
    "MOM.6"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date",
      "Patient",
      "Hospital no.",
      "Prescriber",
      "Medicine",
      "Strength or potency",
      "Quantity",
      "Batch",
      "Dispensed by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: log reconciled to the daily OPD and IPD census for a sample day."
    }
   ]
  },
  {
   "id": "ay-adr",
   "code": "MOM-04",
   "title": "Form — Adverse Drug Reaction and Reaction Reporting",
   "category": "Form",
   "chapter": "MOM",
   "summary": "Reporting an unexpected reaction, with the batch and the outcome.",
   "elements": [
    "MOM.8"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Report"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient",
       ""
      ],
      [
       "Medicine and strength",
       ""
      ],
      [
       "Batch",
       ""
      ],
      [
       "Dose and duration before reaction",
       ""
      ],
      [
       "Date of onset",
       ""
      ],
      [
       "Description",
       ""
      ],
      [
       "Severity",
       ""
      ],
      [
       "Action taken",
       ""
      ],
      [
       "Outcome",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Review"
    },
    {
     "type": "p",
     "text": "Reviewed at the pharmacy and therapeutics committee; a CAPA is raised where the reaction could recur.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: ADR register reviewed at the stated frequency, batch withdrawn where a defect is suspected."
    }
   ]
  },
  {
   "id": "ay-expiry",
   "code": "MOM-05",
   "title": "Register — Expiry, Recall and Destruction",
   "category": "Register",
   "chapter": "MOM",
   "summary": "Near-expiry review and witnessed destruction.",
   "elements": [
    "MOM.3"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Review"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Medicine",
      "Batch",
      "Expiry",
      "Quantity",
      "Action"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Destruction"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Item",
      "Batch",
      "Quantity",
      "Reason",
      "Method",
      "Witness"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: no expired stock on shelves, destruction register signed by two persons."
    }
   ]
  },
  {
   "id": "ay-charter",
   "code": "PRE-01",
   "title": "Patient Rights and Responsibilities Charter",
   "category": "Policy",
   "chapter": "PRE",
   "summary": "What the hospital guarantees, in the languages patients speak.",
   "elements": [
    "PRE.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Rights",
     "text_hi": "1. अधिकार",
     "text_mr": "1. अधिकार",
     "text_gu": "1. અધિકારો"
    },
    {
     "type": "list",
     "items": [
      "Dignity and non-discrimination, including on the basis of the system of medicine chosen.",
      "To know the qualification and registration of the practitioner treating them.",
      "To be told the assessment, the plan, the risks and the cost.",
      "To refuse a therapy and to seek another opinion.",
      "To privacy during therapy.",
      "To confidentiality of records.",
      "To complain and receive a response within the stated time."
     ],
     "exemplar": true,
     "items_hi": [
      "चुनी गई चिकित्सा प्रणाली के आधार पर भी, सम्मान और भेदभाव न किए जाने का अधिकार।",
      "उनका इलाज करने वाले चिकित्सक की योग्यता और पंजीकरण की जानकारी।",
      "मूल्यांकन, योजना, जोखिम और लागत के बारे में बताया जाना।",
      "इलाज से इनकार करने और दूसरी राय लेने का अधिकार।",
      "इलाज के दौरान गोपनीयता और रिकॉर्ड को गुप्त रखने का अधिकार।",
      "बिल की विस्तृत जानकारी और शुल्कों का स्पष्टीकरण।",
      "शिकायत करने और लिखित जवाब पाने का अधिकार।"
     ],
     "items_mr": [
      "निवडलेल्या उपचार पद्धतीच्या आधारावरही सन्मान आणि भेदभाव न करणे.",
      "उपचार करणाऱ्या डॉक्टरांची पात्रता आणि नोंदणी जाणून घेणे.",
      "मूल्यांकन, योजना, धोके आणि खर्च याबद्दल माहिती देणे.",
      "उपचार नाकारणे आणि दुसरे मत घेणे.",
      "उपचारादरम्यान गोपनीयता आणि नोंदी गुप्त ठेवणे.",
      "वस्तूवार बिल आणि शुल्काचे स्पष्टीकरण मिळवणे.",
      "तक्रार करणे आणि लेखी उत्तर मिळवणे."
     ],
     "items_gu": [
      "પસંદ કરેલી તબીબી પદ્ધતિના આધારે ભેદભાવ ન કરવો અને સન્માન.",
      "તેમની સારવાર કરતા પ્રેક્ટિશનરની લાયકાત અને નોંધણી જાણવી.",
      "મૂલ્યાંકન, યોજના, જોખમો અને ખર્ચ વિશે જણાવવું.",
      "સારવારનો ઇનકાર કરવો અને અન્યનો અભિપ્રાય મેળવવો.",
      "સારવાર દરમિયાન ગોપનીયતા.",
      "રેકોર્ડની ગુપ્તતા.",
      "ફરિયાદ કરવી અને જણાવેલા સમયમાં જવાબ મેળવવો."
     ]
    },
    {
     "type": "h2",
     "text": "2. Responsibilities",
     "text_hi": "2. जिम्मेदारियां",
     "text_mr": "2. जबाबदाऱ्या",
     "text_gu": "2. જવાબદારીઓ"
    },
    {
     "type": "list",
     "items": [
      "Accurate information about health, medicines and history.",
      "Following the therapy plan and attending sessions.",
      "Respecting hospital property and the privacy of others."
     ],
     "exemplar": true,
     "items_hi": [
      "स्वास्थ्य, दवाओं और मेडिकल इतिहास के बारे में सही जानकारी।",
      "इलाज की योजना का पालन करना और सत्रों में शामिल होना।",
      "अस्पताल की संपत्ति और दूसरों की गोपनीयता का सम्मान करना।"
     ],
     "items_mr": [
      "आरोग्य, औषधे आणि वैद्यकीय इतिहास याबद्दल अचूक माहिती.",
      "उपचार योजनेचे पालन करणे आणि सत्रांना उपस्थित राहणे.",
      "रुग्णालयाच्या मालमत्तेचा आदर करणे आणि इतरांच्या गोपनीयतेचा आदर करणे."
     ],
     "items_gu": [
      "સ્વાસ્થ્ય, દવાઓ અને ઇતિહાસ વિશે સચોટ માહિતી.",
      "સારવારની યોજનાનું પાલન કરવું અને સત્રોમાં હાજરી આપવી.",
      "હોસ્પિટલની મિલકત અને અન્યની ગોપનીયતાનું સન્માન કરવું."
     ]
    },
    {
     "type": "h2",
     "text": "3. Display",
     "text_hi": "3. प्रदर्शन",
     "text_mr": "3. प्रदर्शन",
     "text_gu": "3. પ્રદર્શન"
    },
    {
     "type": "p",
     "text": "Displayed at registration and in each therapy area in the languages spoken locally, and given in writing at admission.",
     "exemplar": true,
     "text_hi": "स्थानीय रूप से बोली जाने वाली भाषाओं में पंजीकरण के समय और प्रत्येक थेरेपी क्षेत्र में प्रदर्शित, और भर्ती के समय लिखित रूप में दिया गया।",
     "text_mr": "नोंदणीच्या वेळी आणि प्रत्येक उपचार क्षेत्रात स्थानिक भाषेत प्रदर्शित केलेले, आणि दाखल करताना लेखी स्वरूपात दिलेले.",
     "text_gu": "નોંધણી વખતે અને દરેક સારવાર વિસ્તારમાં સ્થાનિક રીતે બોલાતી ભાષાઓમાં પ્રદર્શિત કરવું, અને દાખલ કરતી વખતે લેખિતમાં આપવું."
    },
    {
     "type": "evidence",
     "text": "Evidence: charter displayed and translated, staff able to explain it."
    }
   ]
  },
  {
   "id": "ay-grievance",
   "code": "PRE-02",
   "title": "SOP and Register — Grievance Redressal",
   "category": "SOP",
   "chapter": "PRE",
   "summary": "Receipt, escalation, response and analysis.",
   "elements": [
    "PRE.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
    },
    {
     "type": "list",
     "items": [
      "Complaints received at the desk, the box or by phone, entered the same day.",
      "Acknowledged within the stated time.",
      "Investigated by the department and answered in writing.",
      "Analysed monthly and reported to the quality committee."
     ],
     "exemplar": true,
     "items_hi": [
      "डेस्क, बॉक्स या फोन पर प्राप्त शिकायतों को उसी दिन दर्ज किया जाए।",
      "निर्धारित समय के भीतर पावती दी जाए।",
      "विभाग द्वारा जांच की जाए और लिखित जवाब दिया जाए।",
      "मासिक विश्लेषण किया जाए और गुणवत्ता समिति को रिपोर्ट की जाए।"
     ],
     "items_mr": [
      "डेस्क, तक्रार पेटी किंवा फोनद्वारे प्राप्त झालेल्या तक्रारी त्याच दिवशी नोंदवल्या जातात.",
      "ठराविक वेळेत पावती दिली जाते.",
      "विभागाद्वारे तपासणी केली जाते आणि लेखी उत्तर दिले जाते.",
      "दर महिन्याला विश्लेषण केले जाते आणि गुणवत्ता समितीला अहवाल दिला जातो."
     ],
     "items_gu": [
      "ડેસ્ક, બોક્સ અથવા ફોન પર મળેલી ફરિયાદો તે જ દિવસે દાખલ કરવામાં આવે છે.",
      "જણાવેલા સમયમાં તેનો સ્વીકાર કરવામાં આવે છે.",
      "વિભાગ દ્વારા તપાસ કરવામાં આવે છે અને લેખિતમાં જવાબ આપવામાં આવે છે.",
      "દર મહિને તેનું વિશ્લેષણ કરવામાં આવે છે અને ગુણવત્તા સમિતિને જાણ કરવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Register",
     "text_hi": "2. रजिस्टर",
     "text_mr": "2. नोंदवही",
     "text_gu": "2. રજિસ્ટર"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date",
      "Patient",
      "Nature",
      "Action",
      "Closed on",
      "Days"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, one complaint traced end to end."
    }
   ]
  },
  {
   "id": "ay-ipc",
   "code": "IPC-01",
   "title": "Infection Prevention and Control Manual",
   "category": "Manual",
   "chapter": "IPC",
   "summary": "The programme, the committee, and the precautions a therapy room needs.",
   "elements": [
    "IPC.1",
    "IPC.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Programme"
    },
    {
     "type": "p",
     "text": "A coordinated programme led by the infection control committee, with a designated officer and nurse.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Committee"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Chairperson",
       ""
      ],
      [
       "Member secretary",
       ""
      ],
      [
       "Frequency",
       ""
      ],
      [
       "Reports to",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Standard precautions"
    },
    {
     "type": "list",
     "items": [
      "Hand hygiene at the five moments.",
      "Clean linen for every patient.",
      "Equipment cleaned between patients.",
      "Sharps handled safely where used.",
      "Spill management with the spill kit."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "4. Surveillance"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Target",
      "Frequency",
      "Owner"
     ],
     "rows": [
      [
       "Hand hygiene compliance",
       "",
       "",
       ""
      ],
      [
       "Therapy room cleaning compliance",
       "",
       "",
       ""
      ],
      [
       "Needle stick injury",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: committee minutes, three months of data, cleaning logs."
    }
   ]
  },
  {
   "id": "ay-room-cleaning",
   "code": "IPC-02",
   "title": "Log — Therapy Room Cleaning and Equipment Hygiene",
   "category": "Register",
   "chapter": "IPC",
   "summary": "What is cleaned, how often, and who signs.",
   "elements": [
    "IPC.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Schedule"
    },
    {
     "type": "table",
     "cols": [
      "Area or item",
      "Method",
      "Frequency",
      "Done on",
      "By"
     ],
     "rows": [
      [
       "Therapy table",
       "",
       "",
       "",
       ""
      ],
      [
       "Floor",
       "",
       "",
       "",
       ""
      ],
      [
       "Equipment",
       "",
       "",
       "",
       ""
      ],
      [
       "Linen",
       "",
       "",
       "",
       ""
      ],
      [
       "Toilet",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: log current, spot check of a room against the schedule."
    }
   ]
  },
  {
   "id": "ay-bmw",
   "code": "IPC-03",
   "title": "SOP and Register — Biomedical Waste",
   "category": "SOP",
   "chapter": "IPC",
   "summary": "Segregation, storage and the authorisation.",
   "elements": [
    "IPC.4"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Authorisation"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Authorisation number",
       ""
      ],
      [
       "Valid to",
       ""
      ],
      [
       "Common facility",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Segregation"
    },
    {
     "type": "table",
     "cols": [
      "Colour",
      "Waste",
      "Container"
     ],
     "rows": [
      [
       "Yellow",
       "Soiled, anatomical, expired medicine",
       "Leak-proof bag"
      ],
      [
       "Red",
       "Contaminated recyclable plastic",
       "Puncture-proof container"
      ],
      [
       "White",
       "Sharps",
       "Sharps box"
      ],
      [
       "Blue",
       "Glass",
       "Box"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Register"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Category",
      "Weight",
      "Handed to",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: authorisation, register reconciled to facility receipts."
    }
   ]
  },
  {
   "id": "ay-cssd",
   "code": "IPC-04",
   "title": "Record — Sterilisation and Load Release",
   "category": "Register",
   "chapter": "IPC",
   "summary": "Where sterile supplies are produced or received.",
   "elements": [
    "IPC.3"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Cycle record"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Load",
      "Machine",
      "Temp / pressure",
      "Duration",
      "Indicator",
      "Operator"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Release"
    },
    {
     "type": "p",
     "text": "No load is released until the indicators pass, or the recall procedure has been followed.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: cycle records, indicator results, recall procedure documented."
    }
   ]
  },
  {
   "id": "ay-quality",
   "code": "PSQ-01",
   "title": "Quality Manual",
   "category": "Manual",
   "chapter": "PSQ",
   "summary": "The master document tying policies, committees and indicators together.",
   "elements": [
    "PSQ.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Purpose"
    },
    {
     "type": "p",
     "text": "This manual sets out how {hospital_name} organises quality and patient safety across its AYUSH services, names who is accountable, and points to the document that describes each system.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Committees"
    },
    {
     "type": "table",
     "cols": [
      "Committee",
      "Chairperson",
      "Frequency",
      "Reports to"
     ],
     "rows": [
      [
       "Quality and safety",
       "",
       "",
       ""
      ],
      [
       "Infection control",
       "",
       "",
       ""
      ],
      [
       "Pharmacy and therapeutics",
       "",
       "",
       ""
      ],
      [
       "Clinical audit",
       "",
       "",
       ""
      ],
      [
       "Grievance",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Indicators"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Definition",
      "Target",
      "Owner"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: signed policy displayed, committee files current, three months of indicator data."
    }
   ]
  },
  {
   "id": "ay-incident",
   "code": "PSQ-02",
   "title": "Form and Register — Incident Reporting",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "Clinical and non-clinical incidents, including near misses during therapy.",
   "elements": [
    "PSQ.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Report"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date and time",
       ""
      ],
      [
       "Location",
       ""
      ],
      [
       "Patient",
       ""
      ],
      [
       "Therapy or medicine involved",
       ""
      ],
      [
       "Reported by",
       ""
      ],
      [
       "Severity",
       ""
      ],
      [
       "Description",
       ""
      ],
      [
       "Immediate action",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Follow-up"
    },
    {
     "type": "table",
     "cols": [
      "RCA required",
      "CAPA number",
      "Owner",
      "Target",
      "Closed on"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: register with every entry traced to a CAPA and closure."
    }
   ]
  },
  {
   "id": "ay-capa",
   "code": "PSQ-03",
   "title": "Form — CAPA with Effectiveness Check",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "Corrective and preventive action, closed only when proven effective.",
   "elements": [
    "PSQ.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Problem"
    },
    {
     "type": "p",
     "text": "State the problem in one paragraph with the data that shows it.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Root cause"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Action plan"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Action",
      "Type",
      "Owner",
      "Target",
      "Status"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Effectiveness"
    },
    {
     "type": "table",
     "cols": [
      "Check",
      "Date",
      "Result",
      "Verified by"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: one CAPA closed with an effectiveness check after the action."
    }
   ]
  },
  {
   "id": "ay-audit",
   "code": "PSQ-04",
   "title": "Plan and Report — Internal Audit",
   "category": "Audit Tool",
   "chapter": "PSQ",
   "summary": "Annual plan, findings and closure.",
   "elements": [
    "PSQ.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Plan"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Criteria",
      "Auditor",
      "Month",
      "Status"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Findings"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Requirement",
      "Observation",
      "Evidence",
      "Grade",
      "CAPA"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: plan for the year, one completed audit per quarter, previous findings closed."
    }
   ]
  },
  {
   "id": "ay-kpi",
   "code": "PSQ-05",
   "title": "Register — Quality Indicator Tracking",
   "category": "Register",
   "chapter": "PSQ",
   "summary": "Monthly data with target, variance and action.",
   "elements": [
    "PSQ.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Indicators"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Target",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
      "Jan",
      "Feb",
      "Mar"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: twelve months of data, variance explained, action recorded where missed."
    }
   ]
  },
  {
   "id": "ay-clinical-audit",
   "code": "PSQ-06",
   "title": "Format — Clinical Audit of AYUSH Practice",
   "category": "Audit Tool",
   "chapter": "PSQ",
   "summary": "Criteria, sample, findings and re-audit, for a therapy or a case type.",
   "elements": [
    "PSQ.6"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Criteria"
    },
    {
     "type": "table",
     "cols": [
      "Criterion",
      "Standard",
      "Exception"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ],
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Sample"
    },
    {
     "type": "table",
     "cols": [
      "Case",
      "Criterion 1",
      "Criterion 2",
      "Compliant",
      "Remark"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Action and re-audit"
    },
    {
     "type": "p",
     "text": "Record the change, the owner, and the date of the re-audit.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: two clinical audits in the year with a re-audit showing improvement."
    }
   ]
  },
  {
   "id": "ay-governance",
   "code": "ROM-01",
   "title": "Organogram and Committee Constitution",
   "category": "Policy",
   "chapter": "ROM",
   "summary": "Accountability across disciplines, and the order constituting each committee.",
   "elements": [
    "ROM.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Organogram"
    },
    {
     "type": "table",
     "cols": [
      "Post",
      "Reports to",
      "Accountable for"
     ],
     "rows": [
      [
       "Head of institution",
       "Governing body",
       "All services"
      ],
      [
       "Medical superintendent",
       "Head of institution",
       "Clinical services"
      ],
      [
       "Discipline heads",
       "Medical superintendent",
       "Their discipline"
      ],
      [
       "Nursing head",
       "Head of institution",
       "Nursing and therapy support"
      ],
      [
       "Quality head",
       "Head of institution",
       "Quality programme"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Committees"
    },
    {
     "type": "table",
     "cols": [
      "Committee",
      "Chairperson",
      "Member secretary",
      "Frequency"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Constitution order"
    },
    {
     "type": "p",
     "text": "Constituted by order of the {superintendent_desig}, {hospital_name}, for two years, terms of reference attached.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: signed organogram, constitution orders, minutes at the stated frequency."
    }
   ]
  },
  {
   "id": "ay-review",
   "code": "ROM-02",
   "title": "Minutes — Management Review",
   "category": "Committee Record",
   "chapter": "ROM",
   "summary": "The periodic review of quality, safety, resources and risk.",
   "elements": [
    "ROM.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Attendance"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Signature"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       ""
      ],
      [
       "3",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Decisions"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Item",
      "Decision",
      "Owner",
      "Target",
      "Status"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: minutes for the last four quarters, decisions traced to completion."
    }
   ]
  },
  {
   "id": "ay-statutory",
   "code": "ROM-03",
   "title": "Register — Statutory Compliance",
   "category": "Statutory Licence",
   "chapter": "ROM",
   "summary": "Every licence and obligation with its owner and expiry.",
   "elements": [
    "ROM.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Requirement",
      "Number",
      "Authority",
      "Valid to",
      "Renewal due",
      "Owner"
     ],
     "rows": [
      [
       "1",
       "Clinical Establishments registration",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "2",
       "AYUSH hospital licence (state)",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "Fire NOC",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "4",
       "Biomedical waste authorisation",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "5",
       "Drug licence",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "6",
       "Pollution board consent",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "7",
       "FSSAI (if dietary)",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: originals on site, none expired, renewals filed inside the lead time."
    }
   ]
  },
  {
   "id": "ay-fire",
   "code": "FMS-01",
   "title": "SOP and Record — Fire Safety",
   "category": "SOP",
   "chapter": "FMS",
   "summary": "Prevention, detection, evacuation and drills.",
   "elements": [
    "FMS.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Prevention"
    },
    {
     "type": "list",
     "items": [
      "Corridors and exits clear.",
      "Fire exits unlocked and signed.",
      "Electrical load controlled.",
      "No smoking; oxygen and oil stores marked."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Equipment"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Location",
      "Checked on",
      "Next due",
      "By"
     ],
     "rows": [
      [
       "Extinguishers",
       "",
       "",
       "",
       ""
      ],
      [
       "Alarm",
       "",
       "",
       "",
       ""
      ],
      [
       "Emergency lighting",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Drills"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Scenario",
      "Staff present",
      "Evacuation time",
      "Observations"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: fire NOC, equipment records, two drills in the year with lessons acted on."
    }
   ]
  },
  {
   "id": "ay-equipment",
   "code": "FMS-02",
   "title": "Register — Equipment Maintenance and Calibration",
   "category": "Register",
   "chapter": "FMS",
   "summary": "Every device, its plan and its status.",
   "elements": [
    "FMS.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Equipment",
      "Location",
      "Asset",
      "Plan",
      "Last done",
      "Next due",
      "Status"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Breakdown"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Equipment",
      "Fault",
      "Downtime",
      "Action",
      "Restored"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete, nothing in use past its calibration date."
    }
   ]
  },
  {
   "id": "ay-utility",
   "code": "FMS-03",
   "title": "SOP — Utility, Water and Therapy Water Quality",
   "category": "SOP",
   "chapter": "FMS",
   "summary": "Power, water and the water used in therapies.",
   "elements": [
    "FMS.2"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Power"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Capacity",
      "Tested on",
      "Result"
     ],
     "rows": [
      [
       "Generator",
       "",
       "",
       ""
      ],
      [
       "UPS",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Water"
    },
    {
     "type": "table",
     "cols": [
      "Sample point",
      "Date",
      "Result",
      "Action"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: generator test record, water reports, corrective action where out of range."
    }
   ]
  },
  {
   "id": "ay-credentialing",
   "code": "HRM-01",
   "title": "File — Credentialing and Privileging of AYUSH Practitioners",
   "category": "HR File",
   "chapter": "HRM",
   "summary": "What is verified before a practitioner treats, and what they may do.",
   "elements": [
    "HRM.1",
    "HRM.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Verification"
    },
    {
     "type": "table",
     "cols": [
      "Document",
      "Verified",
      "By",
      "Date"
     ],
     "rows": [
      [
       "AYUSH degree",
       "",
       "",
       ""
      ],
      [
       "State council registration, current",
       "",
       "",
       ""
      ],
      [
       "Experience",
       "",
       "",
       ""
      ],
      [
       "Identity",
       "",
       "",
       ""
      ],
      [
       "References",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Privileges"
    },
    {
     "type": "table",
     "cols": [
      "Therapy or service",
      "Granted",
      "Conditions",
      "Review date"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Renewal"
    },
    {
     "type": "p",
     "text": "Privileges are reviewed annually and immediately after any adverse event or lapse in registration.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: file for every practitioner, council registration current, privileges signed by the head of institution."
    }
   ]
  },
  {
   "id": "ay-therapist",
   "code": "HRM-02",
   "title": "File — Therapist Competency and Supervision",
   "category": "HR File",
   "chapter": "HRM",
   "summary": "The therapists who perform the therapies, and how their competence is proven.",
   "elements": [
    "HRM.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Competency"
    },
    {
     "type": "table",
     "cols": [
      "Therapist",
      "Qualification",
      "Training in the therapy",
      "Assessed by",
      "Date",
      "Signed off"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Supervision"
    },
    {
     "type": "p",
     "text": "A therapist performs a therapy independently only after supervised practice has been signed off; the record is kept in the file.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: competency records for every therapist, supervised practice signed off before independent work."
    }
   ]
  },
  {
   "id": "ay-training",
   "code": "HRM-03",
   "title": "Register — Training and Effectiveness",
   "category": "Register",
   "chapter": "HRM",
   "summary": "Calendar, attendance, scores and whether practice changed.",
   "elements": [
    "HRM.6"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Calendar"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Topic",
      "Audience",
      "Trainer",
      "Mandatory"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Attendance"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Topic",
      "Name",
      "Designation",
      "Pre",
      "Post",
      "Signature"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Effectiveness"
    },
    {
     "type": "table",
     "cols": [
      "Topic",
      "Method",
      "Result",
      "Action"
     ],
     "rows": [
      [
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: calendar, attendance sheets, pre and post scores, one effectiveness evaluation."
    }
   ]
  },
  {
   "id": "ay-appraisal",
   "code": "HRM-04",
   "title": "Form — Performance Appraisal",
   "category": "Form",
   "chapter": "HRM",
   "summary": "Annual appraisal against the job description with a development plan.",
   "elements": [
    "HRM.7"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Employee"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name",
       ""
      ],
      [
       "Designation",
       ""
      ],
      [
       "Department",
       ""
      ],
      [
       "Period",
       ""
      ],
      [
       "Appraiser",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Assessment"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Rating",
      "Comment"
     ],
     "rows": [
      [
       "Clinical or technical competence",
       "",
       ""
      ],
      [
       "Documentation",
       "",
       ""
      ],
      [
       "Patient communication",
       "",
       ""
      ],
      [
       "Teamwork",
       "",
       ""
      ],
      [
       "Attendance",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Development plan"
    },
    {
     "type": "table",
     "cols": [
      "Need",
      "Action",
      "By when"
     ],
     "rows": [
      [
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: appraisal for every employee for the last year, signed by both."
    }
   ]
  },
  {
   "id": "ay-records",
   "code": "IMS-01",
   "title": "Policy and SOP — AYUSH Medical Records",
   "category": "SOP",
   "chapter": "IMS",
   "summary": "What a record contains, how it is filed, who may see it, and for how long.",
   "elements": [
    "IMS.1",
    "IMS.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Content"
    },
    {
     "type": "list",
     "items": [
      "Identification and consent.",
      "The AYUSH assessment appropriate to the discipline.",
      "Therapy plan and session log.",
      "Progress notes and review decisions.",
      "Investigations.",
      "Discharge summary and advice."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Filing"
    },
    {
     "type": "list",
     "items": [
      "Filed within the stated time of discharge.",
      "Assembled in the standard order and checked against the deficiency list."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Access"
    },
    {
     "type": "table",
     "cols": [
      "Requester",
      "Permitted",
      "Approval"
     ],
     "rows": [
      [
       "Treating team",
       "Full",
       "None"
      ],
      [
       "Patient",
       "Own record",
       "Written request"
      ],
      [
       "Legal or insurer",
       "As required by law",
       "Head of institution"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Retention"
    },
    {
     "type": "table",
     "cols": [
      "Record type",
      "Retention",
      "Destroyed by"
     ],
     "rows": [
      [
       "In-patient",
       "",
       ""
      ],
      [
       "Out-patient",
       "",
       ""
      ],
      [
       "Medico-legal",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: filing backlog within target, access log, retention schedule approved."
    }
   ]
  },
  {
   "id": "ay-security",
   "code": "IMS-02",
   "title": "Policy — Data Security and Confidentiality",
   "category": "Policy",
   "chapter": "IMS",
   "summary": "Who may see what, and how a breach is handled.",
   "elements": [
    "IMS.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Controls"
    },
    {
     "type": "list",
     "items": [
      "Role-based access, reviewed annually.",
      "Screens locked when unattended.",
      "Paper records in a locked room with a signing-out register.",
      "Backups tested for restore."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Breach"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Nature",
      "Patients affected",
      "Containment",
      "Notified to",
      "Closed"
     ],
     "rows": [
      [
       "",
       "",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: access list current, signing-out register used, one restore tested."
    }
   ]
  },
  {
   "id": "ay-record-audit",
   "code": "IMS-03",
   "title": "Checklist — Medical Record Audit",
   "category": "Audit Tool",
   "chapter": "IMS",
   "summary": "Sampling and scoring of records against required contents.",
   "elements": [
    "IMS.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Checklist"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Item",
      "Present",
      "Legible",
      "Signed"
     ],
     "rows": [
      [
       "1",
       "Identification",
       "",
       "",
       ""
      ],
      [
       "2",
       "Assessment in time",
       "",
       "",
       ""
      ],
      [
       "3",
       "Therapy consent",
       "",
       "",
       ""
      ],
      [
       "4",
       "Session log complete",
       "",
       "",
       ""
      ],
      [
       "5",
       "Progress notes",
       "",
       "",
       ""
      ],
      [
       "6",
       "Discharge summary",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Score"
    },
    {
     "type": "p",
     "text": "Record the percentage complete, the commonest deficiency and the action taken.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: monthly audits for a quarter, scores trending, deficiencies fed back."
    }
   ]
  }
 ],
 "chapterStats": {
  "AAC": {
   "standards": 10,
   "elements": 52,
   "core": 6
  },
  "COP": {
   "standards": 12,
   "elements": 62,
   "core": 10
  },
  "MOM": {
   "standards": 9,
   "elements": 52,
   "core": 8
  },
  "PRE": {
   "standards": 8,
   "elements": 49,
   "core": 11
  },
  "IPC": {
   "standards": 8,
   "elements": 40,
   "core": 11
  },
  "PSQ": {
   "standards": 7,
   "elements": 41,
   "core": 5
  },
  "ROM": {
   "standards": 6,
   "elements": 36,
   "core": 4
  },
  "FMS": {
   "standards": 7,
   "elements": 43,
   "core": 11
  },
  "HRM": {
   "standards": 12,
   "elements": 70,
   "core": 10
  },
  "IMS": {
   "standards": 7,
   "elements": 45,
   "core": 9
  }
 },
 "publisher": "National Accreditation Board for Hospitals & Healthcare Providers",
 "document": "NABH Accreditation Standards for AYUSH Hospitals, 1st Edition",
 "checked": "November 2026"
};
  if (typeof module !== "undefined" && module.exports) module.exports = PACK;
  if (root) { root.ABHILEKH_PACKS = (root.ABHILEKH_PACKS || []).concat([PACK]); }
})(typeof self !== "undefined" ? self : null);
