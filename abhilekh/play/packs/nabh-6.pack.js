/* nabh-6.pack.js — NABH hospital accreditation, 6th Edition.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * Effective 1 January 2025, for hospitals with more than 50 sanctioned beds.
 * Core elements are marked so the library can put them first: 105 of the 639
 * objective elements are Core and are assessed every time.
 */
(function (root) {
  var PACK = {
 "id": "nabh-6",
 "name": "NABH — Hospitals, 6th Edition",
 "short": "NABH 6",
 "standard": "NABH Accreditation Standards for Hospitals, 6th Edition, effective 1 January 2025",
 "effective": "1 January 2025",
 "note": "For hospitals with more than 50 sanctioned beds. Ten chapters, 100 standards, 639 objective elements of which 105 are Core. Requirement summaries are written in our own words; purchase the guidebook for the notified text.",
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
   "id": "aac-scope",
   "code": "AAC-01",
   "title": "Policy — Scope of Services and Admission",
   "category": "Policy",
   "chapter": "AAC",
   "summary": "What the hospital does, what it does not, and who may be admitted.",
   "elements": [
    "AAC.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Scope of services"
    },
    {
     "type": "table",
     "cols": [
      "Service",
      "Available",
      "Hours",
      "Remarks"
     ],
     "rows": [
      [
       "Out-patient",
       "",
       "",
       ""
      ],
      [
       "In-patient",
       "",
       "",
       ""
      ],
      [
       "Emergency",
       "",
       "",
       ""
      ],
      [
       "Operation theatre",
       "",
       "",
       ""
      ],
      [
       "Intensive care",
       "",
       "",
       ""
      ],
      [
       "Diagnostics",
       "",
       "",
       ""
      ],
      [
       "Pharmacy",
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
      "Patients whose needs fall within the defined scope are admitted.",
      "Patients outside the scope receive first aid and are referred using the referral form.",
      "Admission is decided by a doctor registered with the hospital and recorded with the reason."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Display"
    },
    {
     "type": "p",
     "text": "The scope of services is displayed at the registration desk and on the hospital website.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: displayed scope, admission register with reasons recorded, referral forms for out-of-scope patients."
    }
   ]
  },
  {
   "id": "aac-initial-assessment",
   "code": "AAC-02",
   "title": "SOP — Initial Assessment and Re-assessment",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "Who assesses, what is recorded, within what time, and how often it is repeated.",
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
      "Assessment completed within",
      "Re-assessment"
     ],
     "rows": [
      [
       "Emergency",
       "",
       ""
      ],
      [
       "In-patient",
       "",
       ""
      ],
      [
       "Intensive care",
       "",
       ""
      ],
      [
       "Day care",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Content of the assessment"
    },
    {
     "type": "list",
     "items": [
      "Presenting complaint and history.",
      "Physical examination with vitals.",
      "Nutritional screening.",
      "Pain assessment.",
      "Risk assessment: falls, pressure ulcer, infection.",
      "Psychosocial and, where relevant, spiritual needs.",
      "Functional status."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Who may assess"
    },
    {
     "type": "p",
     "text": "Assessment is done by a doctor credentialed for the service, supported by nursing assessment on arrival.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: case records showing initial assessment within the stated time and re-assessment at the stated frequency."
    }
   ]
  },
  {
   "id": "aac-referral",
   "code": "AAC-03",
   "title": "SOP and Form — Referral and Transfer",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "Referral out, transfer in, and the handover.",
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
      "The treating doctor decides that the patient needs care outside the hospital's scope.",
      "The receiving facility is contacted and acceptance recorded.",
      "A clinical summary is completed and sent with the patient.",
      "For transfer, the patient is accompanied by trained staff and monitored en route."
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
       "Provisional diagnosis",
       ""
      ],
      [
       "Treatment given",
       ""
      ],
      [
       "Condition at transfer",
       ""
      ],
      [
       "Receiving facility and acceptance",
       ""
      ],
      [
       "Accompanied by",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: referral register, completed forms, documented acceptance by the receiving facility."
    }
   ]
  },
  {
   "id": "aac-discharge",
   "code": "AAC-04",
   "title": "SOP and Format — Discharge",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "The discharge process, the summary, and what the patient leaves with.",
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
      "Discharge is decided by the treating doctor and recorded.",
      "The summary is prepared within the stated time.",
      "Medication, follow-up and warning signs are explained and documented.",
      "The record reaches medical records within the stated time."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Summary contents"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Diagnosis and reason for admission",
       ""
      ],
      [
       "Course in hospital",
       ""
      ],
      [
       "Procedures performed",
       ""
      ],
      [
       "Condition at discharge",
       ""
      ],
      [
       "Medication with dose and duration",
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
     "text": "Evidence: discharge summaries complete and signed; patient able to state follow-up and warning signs."
    }
   ]
  },
  {
   "id": "aac-opd",
   "code": "AAC-05",
   "title": "SOP — Out-patient Registration and Flow",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "Registration, queue management and the hand-off to the clinic.",
   "elements": [
    "AAC.2"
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
      "Identity is recorded with two identifiers and a unique hospital number is issued.",
      "The patient is directed to the clinic and the queue is managed transparently.",
      "The consultation record is opened before the patient is seen."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Register"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date",
      "Hospital no.",
      "Name",
      "Department",
      "Seen by",
      "Time in",
      "Time out"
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
     "type": "evidence",
     "text": "Evidence: registration register, waiting time measured and reported."
    }
   ]
  },
  {
   "id": "cop-uniform-care",
   "code": "COP-01",
   "title": "Policy — Uniform Care and Clinical Protocols",
   "category": "Policy",
   "chapter": "COP",
   "summary": "The same standard of care in every setting, and the written guidance behind it.",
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
     "text": "Care follows written protocols and is delivered to the same standard in out-patient, in-patient, day-care and procedure settings.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Protocols in force"
    },
    {
     "type": "table",
     "cols": [
      "Protocol",
      "Approved on",
      "Review date",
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
     "text": "3. Patient identification"
    },
    {
     "type": "p",
     "text": "Two identifiers are used before every procedure, every medication and every sample.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: protocols available at the point of care, staff able to state the identification rule, sample audit of records."
    }
   ]
  },
  {
   "id": "cop-consent",
   "code": "COP-02",
   "title": "Policy and Form — Informed Consent",
   "category": "Policy",
   "chapter": "COP",
   "summary": "Who may consent, what is explained, and how it is recorded.",
   "elements": [
    "COP.5",
    "COP.8"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Policy",
     "text_hi": "1. नीति",
     "text_mr": "1. धोरण",
     "text_gu": "1. નીતિ"
    },
    {
     "type": "list",
     "items": [
      "Informed consent precedes every procedure with more than minimal risk.",
      "The explanation covers the condition, the procedure, the benefits, the risks and the alternatives.",
      "A legally acceptable representative consents where the patient cannot.",
      "Consent is recorded on the approved form with date, time and signature."
     ],
     "exemplar": true,
     "items_hi": [
      "कम से कम जोखिम से अधिक वाले हर प्रक्रिया से पहले सूचित सहमति।",
      "स्पष्टीकरण में बीमारी, प्रक्रिया, फायदे, जोखिम और विकल्पों को शामिल किया जाना।",
      "जहां मरीज सहमति नहीं दे सकता, वहां कानूनी रूप से मान्य प्रतिनिधि सहमति देता है।",
      "तय फॉर्म पर तारीख, समय और हस्ताक्षर के साथ सहमति दर्ज की जाती है।"
     ],
     "items_mr": [
      "किमान धोक्यापेक्षा जास्त धोका असलेल्या प्रत्येक प्रक्रियेपूर्वी माहितीपूर्ण संमती घेतली जाते.",
      "स्पष्टीकरणामध्ये आजाराची स्थिती, प्रक्रिया, फायदे, धोके आणि पर्यायांचा समावेश असतो.",
      "रुग्ण असमर्थ असल्यास कायदेशीररीत्या स्वीकार्य प्रतिनिधी संमती देतो.",
      "तारीख, वेळ आणि स्वाक्षरीसह मंजूर केलेल्या फॉर्मवर संमतीची नोंद केली जाते."
     ],
     "items_gu": [
      "ન્યૂનતમ જોખમ કરતાં વધુ જોખમવાળી દરેક પ્રક્રિયા પહેલાં જાણકાર સંમતિ લેવામાં આવે છે.",
      "સમજૂતીમાં સ્થિતિ, પ્રક્રિયા, લાભો, જોખમો અને વિકલ્પો આવરી લેવામાં આવે છે.",
      "જ્યાં દર્દી સંમતિ આપી શકતો નથી ત્યાં કાયદેસર રીતે સ્વીકાર્ય પ્રતિનિધિ સંમતિ આપે છે.",
      "તારીખ, સમય અને સહી સાથે મંજૂર ફોર્મ પર સંમતિ નોંધવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Form",
     "text_hi": "2. फॉर्म",
     "text_mr": "2. फॉर्म",
     "text_gu": "2. ફોર્મ"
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
       "Hospital number",
       ""
      ],
      [
       "Procedure",
       ""
      ],
      [
       "Explained by",
       ""
      ],
      [
       "Language of explanation",
       ""
      ],
      [
       "Consent by (patient / representative / relation)",
       ""
      ],
      [
       "Signature and date and time",
       ""
      ],
      [
       "Witness",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: consent in every applicable record; emergency consent documented with reason."
    }
   ]
  },
  {
   "id": "cop-high-risk",
   "code": "COP-03",
   "title": "SOP — Identifying and Managing High-risk Patients",
   "category": "SOP",
   "chapter": "COP",
   "summary": "Which patients are flagged, how, and what changes in their care.",
   "elements": [
    "COP.8"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Criteria"
    },
    {
     "type": "list",
     "items": [
      "Age at the extremes.",
      "Multiple co-morbidities.",
      "Immunocompromised.",
      "Recent deterioration or unplanned intensive care admission.",
      "Polypharmacy.",
      "Social vulnerability."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. What changes"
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
       "Pressure ulcer risk",
       ""
      ],
      [
       "Malnutrition",
       ""
      ],
      [
       "Infection risk",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: risk screening completed on admission, flagged patients with documented care changes."
    }
   ]
  },
  {
   "id": "cop-resuscitation",
   "code": "COP-04",
   "title": "SOP — Resuscitation and Code Blue",
   "category": "SOP",
   "chapter": "COP",
   "summary": "How a collapse is called, who attends, and what is checked.",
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
      "The team attends within the stated time.",
      "Advanced life support follows the current protocol; drugs and shocks are recorded with times.",
      "The event is documented, reviewed and debriefed."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Crash cart check"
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
      ],
      [
       "Seal",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: daily crash cart checklist, code blue register, one reviewed event with debrief."
    }
   ]
  },
  {
   "id": "cop-blood",
   "code": "COP-05",
   "title": "SOP and Forms — Blood Transfusion",
   "category": "SOP",
   "chapter": "COP",
   "summary": "Request, cross-match, issue, monitoring and reaction reporting.",
   "elements": [
    "COP.5"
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
      "Request is made on the approved form with two identifiers.",
      "Cross-match is performed and recorded before issue.",
      "Two staff verify patient identity and unit number at the bedside.",
      "Vitals are recorded before, during and after transfusion.",
      "Any reaction stops the transfusion and triggers the reaction report."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Reaction report"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Patient and unit number",
       ""
      ],
      [
       "Time of onset",
       ""
      ],
      [
       "Signs and symptoms",
       ""
      ],
      [
       "Action taken",
       ""
      ],
      [
       "Samples sent",
       ""
      ],
      [
       "Reported to blood bank",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: transfusion register, bedside verification signatures, reaction reports investigated."
    }
   ]
  },
  {
   "id": "cop-end-of-life",
   "code": "COP-06",
   "title": "Policy — End-of-life Care and DNR",
   "category": "Policy",
   "chapter": "COP",
   "summary": "How dying patients and their families are cared for, and how limits of treatment are recorded.",
   "elements": [
    "COP.12"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Policy"
    },
    {
     "type": "p",
     "text": "Care at the end of life is compassionate, documented, and discussed with the patient where possible and the family always.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. DNR recording"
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
       "Decision",
       ""
      ],
      [
       "Discussed with",
       ""
      ],
      [
       "Recorded by",
       ""
      ],
      [
       "Countersigned by",
       ""
      ],
      [
       "Review date",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Support"
    },
    {
     "type": "list",
     "items": [
      "Pain and symptom control.",
      "Family access without restriction.",
      "Privacy and dignity.",
      "Bereavement support and referral where needed."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: DNR decisions recorded and countersigned, family communication documented, dignity maintained on observation."
    }
   ]
  },
  {
   "id": "mom-pharmacy",
   "code": "MOM-01",
   "title": "SOP — Pharmacy Services",
   "category": "SOP",
   "chapter": "MOM",
   "summary": "Licence, staffing, storage, dispensing and prescription screening.",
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
      "High-alert and look-alike medicines stored apart with distinct labels.",
      "Narcotics in double lock with a separate register."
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
      "Every prescription screened for legibility, dose, duplication and interaction.",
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
   "id": "mom-formulary",
   "code": "MOM-02",
   "title": "Hospital Formulary",
   "category": "Policy",
   "chapter": "MOM",
   "summary": "What is stocked, at what strength, and who decides.",
   "elements": [
    "MOM.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Formulary"
    },
    {
     "type": "table",
     "cols": [
      "Generic name",
      "Strength",
      "Category",
      "Restricted to",
      "Remarks"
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
     "text": "2. Governance"
    },
    {
     "type": "p",
     "text": "The pharmacy and therapeutics committee reviews the formulary at least annually and records additions and deletions with reasons.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: formulary approved and dated, stock list matching it, committee minutes recording changes."
    }
   ]
  },
  {
   "id": "mom-high-alert",
   "code": "MOM-03",
   "title": "Policy — High-alert Medications",
   "category": "Policy",
   "chapter": "MOM",
   "summary": "Which medicines need a second check, and where they are stored.",
   "elements": [
    "MOM.4",
    "MOM.7"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. List"
    },
    {
     "type": "table",
     "cols": [
      "Medicine",
      "Risk",
      "Storage",
      "Double check required"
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
     "text": "2. Controls"
    },
    {
     "type": "list",
     "items": [
      "Stored separately with a distinguishing label.",
      "Independent double check at prescribing, dispensing and administration.",
      "Concentrated electrolytes removed from ward stock."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: list displayed at the point of use, double-check signatures on records, storage observed."
    }
   ]
  },
  {
   "id": "mom-errors",
   "code": "MOM-04",
   "title": "Form and Register — Medication Errors and ADRs",
   "category": "Form",
   "chapter": "MOM",
   "summary": "Reporting, grading and review.",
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
       "Date and time",
       ""
      ],
      [
       "Patient",
       ""
      ],
      [
       "Medicine and dose",
       ""
      ],
      [
       "Stage (prescribing / dispensing / administration)",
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
       "Reported by",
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
     "text": "Every report is reviewed at the pharmacy and therapeutics committee and a CAPA raised where the error could recur.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: register with entries traced to CAPA, reviewed at the stated frequency."
    }
   ]
  },
  {
   "id": "mom-expiry",
   "code": "MOM-05",
   "title": "Register — Expiry, Recall and Destruction",
   "category": "Register",
   "chapter": "MOM",
   "summary": "Near-expiry review, withdrawal and witnessed destruction.",
   "elements": [
    "MOM.3"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Near-expiry review"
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
     "text": "Evidence: no expired stock on dispensing shelves, destruction register signed by two persons."
    }
   ]
  },
  {
   "id": "pre-charter",
   "code": "PRE-01",
   "title": "Patient Rights and Responsibilities Charter",
   "category": "Policy",
   "chapter": "PRE",
   "summary": "What the hospital guarantees, displayed and explained.",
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
      "Dignity and non-discrimination.",
      "To know the name and qualification of those treating them.",
      "To be told the diagnosis, plan, risks and cost in a language they understand.",
      "To refuse treatment and seek a second opinion.",
      "To privacy and confidentiality.",
      "To an itemised bill and an explanation.",
      "To complain and receive a response within the stated time."
     ],
     "exemplar": true,
     "items_hi": [
      "गरिमा और भेदभाव न होना।",
      "इलाज करने वालों का नाम और योग्यता जानना।",
      "बीमारी, इलाज की योजना, जोखिम और खर्च के बारे में ऐसी भाषा में बताया जाना जो वे समझ सकें।",
      "इलाज से मना करने और दूसरी राय लेने का अधिकार।",
      "निजता और गोपनीयता।",
      "बिल की पूरी जानकारी और उसका स्पष्टीकरण पाने का अधिकार।",
      "शिकायत करने और तय समय के भीतर जवाब पाने का अधिकार।"
     ],
     "items_mr": [
      "सन्मान आणि भेदभाव न करणे.",
      "उपचार करणाऱ्यांचे नाव आणि पात्रता जाणून घेण्याचा अधिकार.",
      "त्यांना समजेल अशा भाषेत निदान, योजना, धोके आणि खर्च याबद्दल माहिती मिळवण्याचा अधिकार.",
      "उपचारास नकार देण्याचा आणि दुसऱ्या डॉक्टरांचा सल्ला घेण्याचा अधिकार.",
      "गोपनीयता आणि प्रायव्हसीचा अधिकार.",
      "तक्रार नोंदवण्याचा आणि तपशीलवार बिल व स्पष्टीकरण मिळवण्याचा अधिकार.",
      "ठराविक वेळेत तक्रारीची दखल घेण्याचा आणि उत्तर मिळवण्याचा अधिकार."
     ],
     "items_gu": [
      "ગૌરવ અને ભેદભાવ ન કરવો.",
      "તેમની સારવાર કરનારાઓનું નામ અને લાયકાત જાણવી.",
      "તેમને સમજાય તેવી ભાષામાં નિદાન, યોજના, જોખમો અને ખર્ચ જણાવવો.",
      "સારવારનો ઇનકાર કરવો અને બીજો અભિપ્રાય માંગવો.",
      "ગોપનીયતા અને ખાનગીપણું.",
      "આઇટમાઇઝ્ડ બિલ અને સમજૂતી મેળવવી.",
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
      "Accurate information about health, medication and history.",
      "Following the agreed plan and attending follow-up.",
      "Respecting hospital property and the privacy of others.",
      "Meeting financial obligations as explained."
     ],
     "exemplar": true,
     "items_hi": [
      "स्वास्थ्य, दवाओं और मेडिकल इतिहास के बारे में सही जानकारी।",
      "तय योजना का पालन करना और फॉलो-अप के लिए आना।",
      "अस्पताल की संपत्ति और दूसरों की निजता का सम्मान करना।",
      "बताए गए अनुसार आर्थिक जिम्मेदारियां पूरी करना।"
     ],
     "items_mr": [
      "आरोग्य, औषधे आणि वैद्यकीय इतिहास याबद्दल अचूक माहिती मिळवण्याचा अधिकार.",
      "ठरलेल्या योजनेचे पालन करण्याचा आणि फॉलो-अपसाठी उपस्थित राहण्याचा अधिकार.",
      "रुग्णालयाच्या मालमत्तेचा आणि इतरांच्या प्रायव्हसीचा आदर करण्याचा अधिकार.",
      "स्पष्ट केल्याप्रमाणे आर्थिक जबाबदाऱ्या पूर्ण करण्याचा अधिकार."
     ],
     "items_gu": [
      "સ્વાસ્થ્ય, દવા અને ઇતિહાસ વિશે સચોટ માહિતી.",
      "સંમત યોજનાનું પાલન કરવું અને ફોલો-અપમાં હાજરી આપવી.",
      "હોસ્પિટલની મિલકત અને અન્યની ગોપનીયતાનું સન્માન કરવું.",
      "સમજાવ્યા મુજબ નાણાકીય જવાબદારીઓ પૂરી કરવી."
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
     "text": "Displayed at the registration desk and in each ward in the languages spoken locally, and given in writing at admission.",
     "exemplar": true,
     "text_hi": "स्थानीय बोली जाने वाली भाषाओं में रजिस्ट्रेशन डेस्क और हर वार्ड में प्रदर्शित, और भर्ती के समय लिखित रूप में दिया जाना।",
     "text_mr": "स्थानिक भाषेत बोलल्या जाणाऱ्या भाषांमध्ये नोंदणी डेस्कवर आणि प्रत्येक वॉर्डमध्ये प्रदर्शित केलेले, आणि प्रवेशाच्या वेळी लेखी स्वरूपात दिलेले.",
     "text_gu": "સ્થાનિક રીતે બોલાતી ભાષાઓમાં નોંધણી ડેસ્ક પર અને દરેક વોર્ડમાં પ્રદર્શિત કરવામાં આવે છે, અને પ્રવેશ વખતે લેખિતમાં આપવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: charter displayed and translated, staff able to explain it, patient able to state two rights."
    }
   ]
  },
  {
   "id": "pre-grievance",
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
      "Complaints received at the desk, through the box or by phone, and entered the same day.",
      "Acknowledged within the stated time.",
      "Investigated by the department and answered in writing.",
      "Analysed monthly for patterns and reported to the quality committee."
     ],
     "exemplar": true,
     "items_hi": [
      "1. प्रक्रिया",
      "2. रजिस्टर",
      "डेस्क पर, ड्रॉप बॉक्स या फोन के जरिए मिली शिकायतें, उसी दिन दर्ज की जाती हैं।",
      "तय समय के भीतर पावती दी जाती है।"
     ],
     "items_mr": [
      "1. प्रक्रिया",
      "2. रजिस्टर",
      "डेस्कवर, बॉक्सद्वारे किंवा फोनद्वारे प्राप्त झालेल्या तक्रारी, त्याच दिवशी नोंदवल्या जातात.",
      "ठराविक वेळेत पावती दिली जाते."
     ],
     "items_gu": [
      "ડેસ્ક પર, બોક્સ દ્વારા અથવા ફોન દ્વારા મળેલી ફરિયાદો, અને તે જ દિવસે નોંધવામાં આવે છે.",
      "જણાવેલા સમયમાં તેનો સ્વીકાર કરવામાં આવે છે.",
      "વિભાગ દ્વારા તપાસ કરવામાં આવે છે અને લેખિતમાં જવાબ આપવામાં આવે છે.",
      "પેટર્ન માટે માસિક વિશ્લેષણ કરવામાં આવે છે અને ગુણવત્તા સમિતિને જાણ કરવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Register",
     "text_hi": "2. रजिस्टर",
     "text_mr": "2. रजिस्टर",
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
     "text": "Evidence: register current, one complaint traced end to end, closure within target."
    }
   ]
  },
  {
   "id": "pre-education",
   "code": "PRE-03",
   "title": "SOP — Patient and Family Education",
   "category": "SOP",
   "chapter": "PRE",
   "summary": "What is taught, by whom, and how understanding is checked.",
   "elements": [
    "PRE.3",
    "PRE.4"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. What is taught"
    },
    {
     "type": "list",
     "items": [
      "The condition and its expected course.",
      "Medication: what, why, how, and what to do if a dose is missed.",
      "Warning signs that need urgent return.",
      "Infection prevention at home.",
      "Follow-up and where to go."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Record"
    },
    {
     "type": "table",
     "cols": [
      "Topic",
      "Taught by",
      "Date",
      "Language",
      "Understanding confirmed by"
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
     "type": "evidence",
     "text": "Evidence: education recorded in case notes, teach-back documented, patient able to repeat warning signs."
    }
   ]
  },
  {
   "id": "ipc-manual",
   "code": "IPC-01",
   "title": "Infection Prevention and Control Manual",
   "category": "Manual",
   "chapter": "IPC",
   "summary": "The programme, the committee, surveillance and precautions.",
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
     "text": "A coordinated programme led by the infection control committee with a designated officer and nurse, reporting to the quality committee.",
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
      "Personal protective equipment appropriate to the task.",
      "Safe sharps handling and disposal at source.",
      "Cleaning and disinfection between patients.",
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
       "Surgical site infection",
       "",
       "",
       ""
      ],
      [
       "Catheter associated infection",
       "",
       "",
       ""
      ],
      [
       "Ventilator associated pneumonia",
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
     "text": "Evidence: committee minutes, three months of surveillance data, hand hygiene observation sheets."
    }
   ]
  },
  {
   "id": "ipc-hand-hygiene",
   "code": "IPC-02",
   "title": "SOP — Hand Hygiene",
   "category": "SOP",
   "chapter": "IPC",
   "summary": "The five moments, the technique and the observation method.",
   "elements": [
    "IPC.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Five moments"
    },
    {
     "type": "list",
     "items": [
      "Before touching a patient.",
      "Before a clean or aseptic procedure.",
      "After body fluid exposure risk.",
      "After touching a patient.",
      "After touching patient surroundings."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Observation"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Area",
      "Opportunities",
      "Compliant",
      "Compliance %",
      "Observer"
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
     "type": "evidence",
     "text": "Evidence: quarterly observation sheets, compliance reported and acted on."
    }
   ]
  },
  {
   "id": "ipc-bmw",
   "code": "IPC-03",
   "title": "SOP and Register — Biomedical Waste",
   "category": "SOP",
   "chapter": "IPC",
   "summary": "Segregation, storage, transport and the authorisation.",
   "elements": [
    "IPC.4"
   ],
   "core": true,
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
      ],
      [
       "Nodal officer",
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
       "Anatomical, soiled, expired medicine",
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
       "Needle destroyer, sharps box"
      ],
      [
       "Blue",
       "Glass and metallic implants",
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
      "Weight (kg)",
      "Handed to",
      "Vehicle",
      "Signature"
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
     "type": "evidence",
     "text": "Evidence: authorisation, register reconciled to facility receipts, staff trained this year."
    }
   ]
  },
  {
   "id": "ipc-cssd",
   "code": "IPC-04",
   "title": "Register — CSSD Sterilisation and Load Release",
   "category": "Register",
   "chapter": "IPC",
   "summary": "Cycle parameters, indicators and release.",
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
      "Autoclave",
      "Temp / pressure",
      "Duration",
      "Chemical indicator",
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
     "text": "2. Biological indicator"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Load",
      "Control",
      "Test",
      "Released by"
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
     "text": "3. Release rule"
    },
    {
     "type": "p",
     "text": "No load leaves CSSD until both indicators pass, or the recall procedure has been followed and documented.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: cycle records for a month, indicator results, recall procedure documented."
    }
   ]
  },
  {
   "id": "ipc-antibiotic",
   "code": "IPC-05",
   "title": "Policy — Antimicrobial Stewardship",
   "category": "Policy",
   "chapter": "IPC",
   "summary": "Who approves restricted antibiotics, and how use is monitored.",
   "elements": [
    "IPC.6"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Policy"
    },
    {
     "type": "list",
     "items": [
      "Restricted antibiotics require approval from the designated authority.",
      "Prophylaxis is limited to the stated duration.",
      "Culture before starting, where clinically possible.",
      "Use is reviewed monthly and reported."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Monitoring"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Target",
      "Owner",
      "Frequency"
     ],
     "rows": [
      [
       "Restricted antibiotic compliance",
       "",
       "",
       ""
      ],
      [
       "Culture before start",
       "",
       "",
       ""
      ],
      [
       "Prophylaxis duration compliance",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: approval log, monthly use report, action where compliance is below target."
    }
   ]
  },
  {
   "id": "psq-manual",
   "code": "PSQ-01",
   "title": "Quality Manual",
   "category": "Manual",
   "chapter": "PSQ",
   "summary": "The master document tying policies, committees and indicators together.",
   "elements": [
    "PSQ.1",
    "PSQ.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Purpose"
    },
    {
     "type": "p",
     "text": "This manual sets out how {hospital_name} organises quality and patient safety, names who is accountable for each system, and points to the document that describes it.",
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
       "Medical audit",
       "",
       "",
       ""
      ],
      [
       "Mortality",
       "",
       "",
       ""
      ],
      [
       "Grievance",
       "",
       "",
       ""
      ],
      [
       "Safety",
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
     "type": "h2",
     "text": "4. Document control"
    },
    {
     "type": "p",
     "text": "Every controlled document carries an identifier, version, issue and review date, and appears in the master document list.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: signed quality policy displayed, committee files current, three months of indicator data, master document list."
    }
   ]
  },
  {
   "id": "psq-incident",
   "code": "PSQ-02",
   "title": "Form and Register — Incident Reporting",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "Clinical and non-clinical incidents, including near misses.",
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
       "Reported by",
       ""
      ],
      [
       "Type",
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
      "Target date",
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
     "text": "Evidence: register with every entry traced to a CAPA and closure, reviewed at the quality committee."
    }
   ]
  },
  {
   "id": "psq-capa",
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
     "text": "State the problem in one paragraph with the data that shows it is a problem.",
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
     "text": "Evidence: at least one CAPA closed with an effectiveness check recorded after the action."
    }
   ]
  },
  {
   "id": "psq-rca",
   "code": "PSQ-04",
   "title": "Format — Root Cause Analysis",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "The structured review after a sentinel event or a serious incident.",
   "elements": [
    "PSQ.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Event"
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
       "What happened",
       ""
      ],
      [
       "Outcome",
       ""
      ],
      [
       "Team",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Timeline"
    },
    {
     "type": "table",
     "cols": [
      "Time",
      "Event",
      "Source of information"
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
     "type": "h2",
     "text": "3. Contributing factors"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Factor",
      "Evidence"
     ],
     "rows": [
      [
       "Patient",
       "",
       ""
      ],
      [
       "Task",
       "",
       ""
      ],
      [
       "Staff",
       "",
       ""
      ],
      [
       "Environment",
       "",
       ""
      ],
      [
       "Organisation",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Findings and actions"
    },
    {
     "type": "table",
     "cols": [
      "Finding",
      "Action",
      "Owner",
      "Target",
      "Effectiveness check"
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
     "text": "Evidence: RCA for every sentinel event, completed within the stated time, actions tracked to closure."
    }
   ]
  },
  {
   "id": "psq-audit",
   "code": "PSQ-05",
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
   "id": "psq-kpi",
   "code": "PSQ-06",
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
     "type": "h2",
     "text": "2. Analysis"
    },
    {
     "type": "p",
     "text": "Where a target is missed for two consecutive months, the reason and the action are recorded against the indicator.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: twelve months of data, variance explained, action recorded where missed."
    }
   ]
  },
  {
   "id": "psq-clinical-audit",
   "code": "PSQ-07",
   "title": "Format — Clinical Audit",
   "category": "Audit Tool",
   "chapter": "PSQ",
   "summary": "Criteria, sample, findings and re-audit.",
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
     "text": "2. Sample and results"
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
     "text": "Record the change made, the owner, and the date of the re-audit that will show whether it worked.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: at least two clinical audits in the year, with a re-audit showing improvement."
    }
   ]
  },
  {
   "id": "psq-sentinel",
   "code": "PSQ-08",
   "title": "Policy — Sentinel Events",
   "category": "Policy",
   "chapter": "PSQ",
   "summary": "What counts, who is told, and how it is reviewed.",
   "elements": [
    "PSQ.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Definition"
    },
    {
     "type": "p",
     "text": "An unexpected event involving death or serious harm, not related to the natural course of the patient's illness.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Response"
    },
    {
     "type": "list",
     "items": [
      "Immediate care of the patient and disclosure to the family.",
      "Notification to the head of institution within the stated time.",
      "Root cause analysis within the stated time.",
      "Actions tracked to closure and reported to the committee."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: sentinel event register, RCA for each, disclosure documented, actions closed."
    }
   ]
  },
  {
   "id": "rom-governance",
   "code": "ROM-01",
   "title": "Organogram, Governance and Committee Constitution",
   "category": "Policy",
   "chapter": "ROM",
   "summary": "Who is accountable for what, and the order constituting each committee.",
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
       "Nursing director",
       "Head of institution",
       "Nursing"
      ],
      [
       "Quality head",
       "Head of institution",
       "Quality programme"
      ],
      [
       "Department heads",
       "Medical superintendent",
       "Their department"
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
     "text": "Constituted by order of the {superintendent_desig}, {hospital_name}, for a period of two years, with the terms of reference attached.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: signed organogram, constitution orders, minutes at the stated frequency."
    }
   ]
  },
  {
   "id": "rom-review",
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
      ],
      [
       "3",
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
   "id": "rom-statutory",
   "code": "ROM-03",
   "title": "Register — Statutory Compliance",
   "category": "Statutory Licence",
   "chapter": "ROM",
   "summary": "Every licence and statutory obligation with its owner and expiry.",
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
       "Fire NOC",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "3",
       "Biomedical waste authorisation",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "4",
       "AERB (if radiology)",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "5",
       "PC-PNDT (if applicable)",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "6",
       "Narcotic drugs licence",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "7",
       "Pollution board consent",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "8",
       "FSSAI (if dietary)",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "9",
       "Lift and boiler inspection",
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
     "text": "2. Discipline"
    },
    {
     "type": "p",
     "text": "Applications are filed at least ninety days before expiry and the filing is confirmed in writing to the head of the institution.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: originals on site, none expired, renewals filed inside the lead time."
    }
   ]
  },
  {
   "id": "rom-esg",
   "code": "ROM-04",
   "title": "Policy — Environmental, Social and Governance Responsibility",
   "category": "Policy",
   "chapter": "ROM",
   "summary": "The 6th Edition's addition: what the hospital measures about its footprint and its community.",
   "elements": [
    "ROM.3"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Environmental"
    },
    {
     "type": "table",
     "cols": [
      "Measure",
      "Baseline",
      "Target",
      "Owner"
     ],
     "rows": [
      [
       "Water consumption per bed",
       "",
       "",
       ""
      ],
      [
       "Energy per bed",
       "",
       "",
       ""
      ],
      [
       "Waste segregation compliance",
       "",
       "",
       ""
      ],
      [
       "Paper use",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Social"
    },
    {
     "type": "table",
     "cols": [
      "Commitment",
      "How it is met",
      "Evidence"
     ],
     "rows": [
      [
       "Local employment",
       "",
       ""
      ],
      [
       "Community health activity",
       "",
       ""
      ],
      [
       "Accessibility for disabled patients",
       "",
       ""
      ],
      [
       "Staff wellbeing",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Governance"
    },
    {
     "type": "p",
     "text": "Board or management review of the above at least annually, with minutes.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: baseline measured, targets set, annual review minuted."
    }
   ]
  },
  {
   "id": "fms-fire",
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
      "Corridors and staircases kept clear.",
      "Fire exits unlocked and signed.",
      "Electrical load controlled, no daisy chains.",
      "No smoking; oxygen areas marked."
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
       "Smoke detectors",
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
      "Observations",
      "By"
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
     "text": "Evidence: fire NOC, equipment records, two drills in the year with observations acted on."
    }
   ]
  },
  {
   "id": "fms-equipment",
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
     "text": "Evidence: register complete, nothing in use past its calibration date, breakdowns closed."
    }
   ]
  },
  {
   "id": "fms-utility",
   "code": "FMS-03",
   "title": "SOP — Utility, Electrical and Water Safety",
   "category": "SOP",
   "chapter": "FMS",
   "summary": "Power backup, water quality and the checks behind them.",
   "elements": [
    "FMS.2"
   ],
   "core": true,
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
      "Result",
      "By"
     ],
     "rows": [
      [
       "Generator",
       "",
       "",
       "",
       ""
      ],
      [
       "UPS",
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
     "text": "Evidence: generator load test, water reports, corrective action where out of range."
    }
   ]
  },
  {
   "id": "fms-security",
   "code": "FMS-04",
   "title": "SOP — Security and Access Control",
   "category": "SOP",
   "chapter": "FMS",
   "summary": "Who enters, how it is controlled, and what happens at night.",
   "elements": [
    "FMS.5"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Access"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Access",
      "Control",
      "After hours"
     ],
     "rows": [
      [
       "Main entrance",
       "",
       "",
       ""
      ],
      [
       "Nursery",
       "",
       "",
       ""
      ],
      [
       "Pharmacy",
       "",
       "",
       ""
      ],
      [
       "ICU",
       "",
       "",
       ""
      ],
      [
       "Records",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Incidents"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Incident",
      "Action",
      "Reported to"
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
     "text": "Evidence: access control observed, security register current, incidents reviewed."
    }
   ]
  },
  {
   "id": "fms-disaster",
   "code": "FMS-05",
   "title": "Plan — Disaster and Emergency Preparedness",
   "category": "Manual",
   "chapter": "FMS",
   "summary": "Hazards, command, evacuation and the drill.",
   "elements": [
    "FMS.6"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Hazard identification"
    },
    {
     "type": "table",
     "cols": [
      "Hazard",
      "Likelihood",
      "Impact",
      "Mitigation"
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
     "text": "2. Command structure"
    },
    {
     "type": "table",
     "cols": [
      "Role",
      "Named person",
      "Alternate",
      "Contact"
     ],
     "rows": [
      [
       "Incident commander",
       "",
       "",
       ""
      ],
      [
       "Clinical lead",
       "",
       "",
       ""
      ],
      [
       "Logistics",
       "",
       "",
       ""
      ],
      [
       "Communication",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Drill"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Scenario",
      "Participants",
      "Time to activate",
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
     "text": "Evidence: plan approved, contact list current, one drill in the year with lessons recorded."
    }
   ]
  },
  {
   "id": "hrm-credentialing",
   "code": "HRM-01",
   "title": "File — Credentialing and Privileging",
   "category": "HR File",
   "chapter": "HRM",
   "summary": "What is verified before a clinician treats, and what they may do.",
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
       "Degree",
       "",
       "",
       ""
      ],
      [
       "Council registration, current",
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
      "Procedure or service",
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
     "text": "Evidence: file for every clinician, registration current, privileges signed by the head of institution."
    }
   ]
  },
  {
   "id": "hrm-job",
   "code": "HRM-02",
   "title": "Job Description, Induction and Orientation",
   "category": "HR File",
   "chapter": "HRM",
   "summary": "What the job is, and what a new joiner is shown before working unsupervised.",
   "elements": [
    "HRM.3",
    "HRM.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Job description"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Designation",
       ""
      ],
      [
       "Reports to",
       ""
      ],
      [
       "Purpose",
       ""
      ],
      [
       "Key responsibilities",
       ""
      ],
      [
       "Qualification required",
       ""
      ],
      [
       "Competencies",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Induction checklist"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Done",
      "By",
      "Date"
     ],
     "rows": [
      [
       "Fire and evacuation",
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
       "Patient rights",
       "",
       "",
       ""
      ],
      [
       "Incident reporting",
       "",
       "",
       ""
      ],
      [
       "Job-specific training",
       "",
       "",
       ""
      ],
      [
       "Supervised practice signed off",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: job description signed by the employee, induction checklist complete before independent practice."
    }
   ]
  },
  {
   "id": "hrm-training",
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
     "text": "Evidence: calendar for the year, attendance sheets, pre and post scores, one effectiveness evaluation."
    }
   ]
  },
  {
   "id": "hrm-appraisal",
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
       "Teamwork",
       "",
       ""
      ],
      [
       "Attendance",
       "",
       ""
      ],
      [
       "Patient feedback",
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
   "id": "hrm-staff-health",
   "code": "HRM-05",
   "title": "Record — Staff Health and Immunisation",
   "category": "HR File",
   "chapter": "HRM",
   "summary": "Pre-employment health check, immunisation and post-exposure care.",
   "elements": [
    "HRM.9"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Pre-employment"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "Designation",
      "Health check date",
      "Fitness",
      "Immunisation status"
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
     "text": "2. Post-exposure"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Staff",
      "Exposure",
      "Action",
      "Follow-up",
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
     "text": "Evidence: health records for all clinical staff, immunisation current, post-exposure follow-up completed."
    }
   ]
  },
  {
   "id": "hrm-roster",
   "code": "HRM-06",
   "title": "Register — Duty Roster and Shift Handover",
   "category": "Register",
   "chapter": "HRM",
   "summary": "Who is on duty, and what is handed over.",
   "elements": [
    "HRM.10"
   ],
   "core": false,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Roster"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Shift",
      "Area",
      "Staff",
      "Designation",
      "In charge"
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
     "text": "2. Handover"
    },
    {
     "type": "table",
     "cols": [
      "Date and time",
      "From",
      "To",
      "Patients of concern",
      "Actions"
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
     "text": "Evidence: roster displayed, handover recorded each shift, staffing matches the plan."
    }
   ]
  },
  {
   "id": "ims-records",
   "code": "IMS-01",
   "title": "Policy and SOP — Medical Records",
   "category": "SOP",
   "chapter": "IMS",
   "summary": "What is kept, how it is filed, who may see it, and for how long.",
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
     "type": "p",
     "text": "Every record contains identification, assessment, plan, progress notes, investigations, consent and the discharge summary.",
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
      "Assembled in the standard order and checked against the deficiency list.",
      "Deficiencies returned to the department with a target date."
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
      ],
      [
       "Research",
       "Anonymised",
       "Ethics committee"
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
       "Adult in-patient",
       "",
       ""
      ],
      [
       "Paediatric",
       "",
       ""
      ],
      [
       "Medico-legal",
       "",
       ""
      ],
      [
       "Out-patient",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: filing backlog within target, access log, retention schedule approved, destruction register."
    }
   ]
  },
  {
   "id": "ims-security",
   "code": "IMS-02",
   "title": "Policy — Data Security and Confidentiality",
   "category": "Policy",
   "chapter": "IMS",
   "summary": "Who may see what, and how breaches are handled.",
   "elements": [
    "IMS.3",
    "IMS.4"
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
      "Role-based access to records, reviewed annually.",
      "Passwords not shared; screens locked when unattended.",
      "Paper records stored in a locked room with a signing-out register.",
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
     "text": "Evidence: access list current, signing-out register used, one restore tested, breaches documented."
    }
   ]
  },
  {
   "id": "ims-audit",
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
     "text": "1. Sample"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Records",
      "Sample size",
      "Auditor"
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
     "type": "h2",
     "text": "2. Checklist"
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
       "Initial assessment in time",
       "",
       "",
       ""
      ],
      [
       "3",
       "Consent where required",
       "",
       "",
       ""
      ],
      [
       "4",
       "Progress notes daily",
       "",
       "",
       ""
      ],
      [
       "5",
       "Investigations filed",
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
     "text": "3. Score"
    },
    {
     "type": "p",
     "text": "Record the percentage complete, the commonest deficiency and the action taken with the department.",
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
   "standards": 13,
   "elements": 87,
   "core": 6
  },
  "COP": {
   "standards": 20,
   "elements": 135,
   "core": 13
  },
  "MOM": {
   "standards": 11,
   "elements": 68,
   "core": 13
  },
  "PRE": {
   "standards": 8,
   "elements": 52,
   "core": 12
  },
  "IPC": {
   "standards": 8,
   "elements": 49,
   "core": 13
  },
  "PSQ": {
   "standards": 7,
   "elements": 46,
   "core": 8
  },
  "ROM": {
   "standards": 6,
   "elements": 37,
   "core": 4
  },
  "FMS": {
   "standards": 7,
   "elements": 43,
   "core": 11
  },
  "HRM": {
   "standards": 13,
   "elements": 76,
   "core": 16
  },
  "IMS": {
   "standards": 7,
   "elements": 45,
   "core": 9
  }
 },
 "statsNote": "Per-chapter counts are from the standard's own summary table. That table sums to 638 elements against a stated total of 639; the difference is in the source, not in this count.",
 "publisher": "National Accreditation Board for Hospitals & Healthcare Providers",
 "document": "NABH Accreditation Standards for Hospitals, 6th Edition",
 "checked": "November 2026"
};
  if (typeof module !== "undefined" && module.exports) module.exports = PACK;
  if (root) { root.ABHILEKH_PACKS = (root.ABHILEKH_PACKS || []).concat([PACK]); }
})(typeof self !== "undefined" ? self : null);
