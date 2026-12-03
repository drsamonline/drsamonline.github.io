/* nabh-entry-2.pack.js — NABH Entry Level Certification, 2nd Edition.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * Effective 1 January 2026; applications with the fee paid from that date are
 * assessed against it. Allopathic hospitals only — AYUSH services are excluded.
 */
(function (root) {
  var PACK = {
 "id": "nabh-entry-2",
 "name": "NABH — Entry Level Certification, 2nd Edition",
 "short": "Entry Level",
 "standard": "NABH Entry Level Certification Programme, 2nd Edition, effective 1 January 2026",
 "effective": "1 January 2026",
 "note": "One unified standard for small healthcare organisations and hospitals above 50 beds, allopathic only. Which categories apply depends on bed strength and how many renewal cycles you are in: Core first, then Commitment, then Excellence. Valid two years.",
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
   "id": "el-scope",
   "code": "AAC-01",
   "title": "Scope of Services and Admission",
   "category": "Policy",
   "chapter": "AAC",
   "summary": "What the hospital does, who may be admitted, and who is referred on.",
   "elements": [
    "AAC.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Scope"
    },
    {
     "type": "table",
     "cols": [
      "Service",
      "Available",
      "Hours"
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
       "Emergency",
       "",
       ""
      ],
      [
       "Diagnostics",
       "",
       ""
      ],
      [
       "Pharmacy",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Admission"
    },
    {
     "type": "list",
     "items": [
      "Patients within the scope are admitted.",
      "Patients outside the scope receive first aid and are referred on the referral form.",
      "The admission decision is recorded with the reason."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: scope displayed, admission register with reasons, referral forms for out-of-scope patients."
    }
   ]
  },
  {
   "id": "el-assessment",
   "code": "AAC-02",
   "title": "Initial Assessment and Re-assessment",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "Who assesses, what is recorded and within what time.",
   "elements": [
    "AAC.3"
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
       "Emergency",
       "",
       ""
      ],
      [
       "In-patient",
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
      "Presenting complaint and history.",
      "Examination with vitals.",
      "Pain and nutrition screening.",
      "Fall and pressure ulcer risk.",
      "Plan recorded and explained."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: records showing assessment inside the stated time and re-assessment at the stated frequency."
    }
   ]
  },
  {
   "id": "el-referral",
   "code": "AAC-03",
   "title": "Referral and Transfer Form",
   "category": "Form",
   "chapter": "AAC",
   "summary": "The summary a receiving facility needs.",
   "elements": [
    "AAC.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Form"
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
       "Reason",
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
       "Receiving facility",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: referral register and completed forms."
    }
   ]
  },
  {
   "id": "el-discharge",
   "code": "AAC-04",
   "title": "Discharge Process and Summary",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "How a patient leaves, and what they leave with.",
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
      "Discharge decided by the treating doctor and recorded.",
      "Summary given to the patient in a language they understand.",
      "Medication, follow-up and warning signs explained and recorded."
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
       "Diagnosis",
       ""
      ],
      [
       "Course in hospital",
       ""
      ],
      [
       "Condition at discharge",
       ""
      ],
      [
       "Medication",
       ""
      ],
      [
       "Follow-up and warning signs",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: summaries complete and signed; patient able to state follow-up."
    }
   ]
  },
  {
   "id": "el-consent",
   "code": "COP-01",
   "title": "Informed Consent Policy and Form",
   "category": "Policy",
   "chapter": "COP",
   "summary": "Consent before procedures, and how it is recorded.",
   "elements": [
    "COP.5"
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
      "Consent precedes procedures with more than minimal risk.",
      "Explained in a language the patient understands.",
      "A representative consents where the patient cannot.",
      "Recorded with date, time and signature."
     ],
     "exemplar": true,
     "items_hi": [
      "कम से कम जोखिम वाले से अधिक प्रक्रियाओं से पहले सहमति।",
      "मरीज़ को समझ में आने वाली भाषा में जानकारी देना।",
      "जहां मरीज़ सक्षम न हो, वहां एक प्रतिनिधि द्वारा सहमति देना।",
      "तारीख, समय और हस्ताक्षर के साथ रिकॉर्ड रखना।"
     ],
     "items_mr": [
      "किमान धोक्यापेक्षा जास्त असलेल्या प्रक्रियांसाठी पूर्वसंमती.",
      "रुग्णाला समजेल अशा भाषेत स्पष्टीकरण.",
      "रुग्ण असमर्थ असल्यास प्रतिनिधीकडून संमती.",
      "तारीख, वेळ आणि स्वाक्षरीसह नोंद."
     ],
     "items_gu": [
      "ન્યૂનતમ જોખમ કરતાં વધુ જોખમવાળી પ્રક્રિયાઓ પહેલાં સંમતિ લેવામાં આવે છે.",
      "દર્દીને સમજાય તેવી ભાષામાં સમજાવવામાં આવે છે.",
      "જ્યાં દર્દી સંમતિ આપી શકતો નથી ત્યાં પ્રતિનિધિ સંમતિ આપે છે.",
      "તારીખ, સમય અને સહી સાથે નોંધવામાં આવે છે."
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
       "Procedure",
       ""
      ],
      [
       "Explained by",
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
     "type": "evidence",
     "text": "Evidence: consent in every applicable record."
    }
   ]
  },
  {
   "id": "el-resuscitation",
   "code": "COP-02",
   "title": "Resuscitation and Code Blue",
   "category": "SOP",
   "chapter": "COP",
   "summary": "How a collapse is called and what is checked.",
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
      "Code blue called and basic life support started.",
      "Team attends within the stated time.",
      "Event documented and reviewed."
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
       "Airway",
       "",
       "",
       "",
       ""
      ],
      [
       "Drugs",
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
     "text": "Evidence: daily checklist and code blue register."
    }
   ]
  },
  {
   "id": "el-medication",
   "code": "MOM-01",
   "title": "Medication Management SOP",
   "category": "SOP",
   "chapter": "MOM",
   "summary": "Storage, prescribing, dispensing and administration.",
   "elements": [
    "MOM.1",
    "MOM.7"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Storage"
    },
    {
     "type": "list",
     "items": [
      "Temperature and humidity recorded.",
      "Expiry checked monthly.",
      "High-alert medicines stored apart."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Prescribing and administration"
    },
    {
     "type": "list",
     "items": [
      "Prescriptions legible, dated and signed.",
      "Screened before dispensing.",
      "Administered dose recorded at the time.",
      "Errors reported on the incident form."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: temperature log, expiry check, dispensing register, medication records signed."
    }
   ]
  },
  {
   "id": "el-rights",
   "code": "PRE-01",
   "title": "Patient Rights Charter",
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
      "To know who is treating them and what the plan is.",
      "To refuse treatment.",
      "Privacy and confidentiality.",
      "An itemised bill.",
      "To complain and be answered."
     ],
     "exemplar": true,
     "items_hi": [
      "चुनी गई चिकित्सा प्रणाली सहित, गरिमा और भेदभाव न होना।",
      "चिकित्सक की योग्यता और पंजीकरण जानने का अधिकार।",
      "उपचार योजना, जोखिम और लागत के बारे में बताए जाने का अधिकार।",
      "यह जानने का अधिकार कि उनका इलाज कौन कर रहा है और उपचार योजना क्या है।",
      "इलाज से इनकार करने का अधिकार।",
      "विस्तृत बिल (आइटमवार बिल) पाने का अधिकार।"
     ],
     "items_mr": [
      "सन्मान आणि गैर-भेदभाव, निवडलेल्या वैद्यकीय प्रणालीसह.",
      "प्रॅक्टिशनरची पात्रता आणि नोंदणी जाणून घेण्याचा अधिकार.",
      "योजना, धोके आणि खर्च याबद्दल माहिती देण्याचा अधिकार.",
      "आपणावर उपचार कोण करत आहे आणि योजना काय आहे हे जाणून घेण्याचा अधिकार.",
      "उपचार नाकारण्याचा अधिकार.",
      "आयटमवार बिल."
     ],
     "items_gu": [
      "ગૌરવ અને ભેદભાવ ન કરવો.",
      "તેમની સારવાર કોણ કરી રહ્યું છે અને યોજના શું છે તે જાણવું.",
      "સારવારનો ઇનકાર કરવો.",
      "ગોપનીયતા અને ખાનગીપણું.",
      "આઇટમાઇઝ્ડ બિલ.",
      "ફરિયાદ કરવી અને જવાબ મેળવવો."
     ]
    },
    {
     "type": "h2",
     "text": "2. Display",
     "text_hi": "2. प्रदर्शन",
     "text_mr": "2. प्रदर्शन",
     "text_gu": "2. પ્રદર્શન"
    },
    {
     "type": "p",
     "text": "Displayed at registration and in the ward in the languages spoken locally.",
     "exemplar": true,
     "text_hi": "स्थानीय रूप से बोली जाने वाली भाषाओं में पंजीकरण पर और वार्ड में प्रदर्शित।",
     "text_mr": "नोंदणीच्या वेळी आणि वॉर्डमध्ये स्थानिक पातळीवर बोलल्या जाणाऱ्या भाषांमध्ये प्रदर्शित करणे.",
     "text_gu": "નોંધણી વખતે અને વોર્ડમાં સ્થાનિક રીતે બોલાતી ભાષાઓમાં પ્રદર્શિત કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: charter displayed and translated."
    }
   ]
  },
  {
   "id": "el-grievance",
   "code": "PRE-02",
   "title": "Grievance Register",
   "category": "Register",
   "chapter": "PRE",
   "summary": "Receipt, action and closure of complaints.",
   "elements": [
    "PRE.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Register",
     "text_hi": "1. रजिस्टर",
     "text_mr": "1. रजिस्टर",
     "text_gu": "1. રજિસ્ટર"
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
   "id": "el-ipc",
   "code": "IPC-01",
   "title": "Infection Control SOP",
   "category": "SOP",
   "chapter": "IPC",
   "summary": "Hand hygiene, waste segregation and cleaning.",
   "elements": [
    "IPC.1",
    "IPC.4"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Hand hygiene"
    },
    {
     "type": "p",
     "text": "Five moments, alcohol rub or soap and water, observed monthly.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Waste"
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
       "Soiled, anatomical",
       "Leak-proof bag"
      ],
      [
       "Red",
       "Contaminated plastic",
       "Puncture-proof container"
      ],
      [
       "White",
       "Sharps",
       "Sharps box"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Cleaning"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Frequency",
      "Recorded by"
     ],
     "rows": [
      [
       "Ward",
       "",
       ""
      ],
      [
       "Toilet",
       "",
       ""
      ],
      [
       "Procedure room",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: hand hygiene observations, waste register, cleaning log."
    }
   ]
  },
  {
   "id": "el-incident",
   "code": "PSQ-01",
   "title": "Incident Reporting Form and Register",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "Clinical and non-clinical incidents including near misses.",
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
       "Action taken",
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
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: register with entries traced to a CAPA and closure."
    }
   ]
  },
  {
   "id": "el-capa",
   "code": "PSQ-02",
   "title": "CAPA Form",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "Corrective and preventive action with an effectiveness check.",
   "elements": [
    "PSQ.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Problem and cause"
    },
    {
     "type": "p",
     "text": "State the problem with the data, then the cause identified.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Action"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Action",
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
       ""
      ],
      [
       "2",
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
     "text": "Evidence: one CAPA closed with an effectiveness check."
    }
   ]
  },
  {
   "id": "el-audit",
   "code": "PSQ-03",
   "title": "Internal Audit and Indicator Sheet",
   "category": "Audit Tool",
   "chapter": "PSQ",
   "summary": "A simple audit and the indicators the hospital tracks.",
   "elements": [
    "PSQ.4",
    "PSQ.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Audit"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Date",
      "Findings",
      "CAPA"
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
     "text": "2. Indicators"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Target",
      "This month",
      "Last month",
      "Action"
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
     "text": "Evidence: at least one audit per quarter and three months of indicator data."
    }
   ]
  },
  {
   "id": "el-governance",
   "code": "ROM-01",
   "title": "Organogram and Committee Constitution",
   "category": "Policy",
   "chapter": "ROM",
   "summary": "Who is accountable, and the committees that meet.",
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
       "Trust or owner",
       "All services"
      ],
      [
       "Medical officer in charge",
       "Head of institution",
       "Clinical services"
      ],
      [
       "Nursing in charge",
       "Head of institution",
       "Nursing"
      ],
      [
       "Quality coordinator",
       "Head of institution",
       "Quality"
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
      "Frequency"
     ],
     "rows": [
      [
       "Quality",
       "",
       ""
      ],
      [
       "Infection control",
       "",
       ""
      ],
      [
       "Grievance",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: organogram displayed, constitution orders, minutes at the stated frequency."
    }
   ]
  },
  {
   "id": "el-licences",
   "code": "ROM-02",
   "title": "Statutory Licence Register",
   "category": "Statutory Licence",
   "chapter": "ROM",
   "summary": "Every licence with its expiry and owner.",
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
      "Licence",
      "Number",
      "Authority",
      "Valid to",
      "Owner"
     ],
     "rows": [
      [
       "1",
       "Clinical Establishments registration",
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
       ""
      ],
      [
       "3",
       "Biomedical waste authorisation",
       "",
       "",
       "",
       ""
      ],
      [
       "4",
       "Drug licence",
       "",
       "",
       "",
       ""
      ],
      [
       "5",
       "Pollution board consent",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: originals on site, none expired."
    }
   ]
  },
  {
   "id": "el-fire",
   "code": "FMS-01",
   "title": "Fire Safety and Equipment Checks",
   "category": "SOP",
   "chapter": "FMS",
   "summary": "Extinguishers, exits and the drill.",
   "elements": [
    "FMS.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Checks"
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
       "Exits clear",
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
     "text": "2. Drill"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Staff present",
      "Time to evacuate",
      "Observations"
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
     "text": "Evidence: fire NOC, check records, one drill in the year."
    }
   ]
  },
  {
   "id": "el-staff",
   "code": "HRM-01",
   "title": "Staff File and Credentialing",
   "category": "HR File",
   "chapter": "HRM",
   "summary": "What is verified before anyone works unsupervised.",
   "elements": [
    "HRM.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. File"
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
       "Council registration",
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
       "Induction checklist",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Induction"
    },
    {
     "type": "list",
     "items": [
      "Fire and evacuation.",
      "Infection control.",
      "Patient rights.",
      "Incident reporting."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: file for every clinical staff member, induction signed before independent work."
    }
   ]
  },
  {
   "id": "el-training",
   "code": "HRM-02",
   "title": "Training Register",
   "category": "Register",
   "chapter": "HRM",
   "summary": "What was taught, who attended and whether it worked.",
   "elements": [
    "HRM.6"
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
      "Date",
      "Topic",
      "Name",
      "Designation",
      "Signature"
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
     "text": "2. Effectiveness"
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
     "text": "Evidence: attendance sheets and one effectiveness evaluation."
    }
   ]
  },
  {
   "id": "el-records",
   "code": "IMS-01",
   "title": "Medical Records Policy",
   "category": "SOP",
   "chapter": "IMS",
   "summary": "What is kept, who may see it and for how long.",
   "elements": [
    "IMS.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Content"
    },
    {
     "type": "p",
     "text": "Identification, assessment, plan, progress notes, investigations, consent and discharge summary.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Access"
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
       "Legal",
       "As required by law",
       "Head of institution"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Retention"
    },
    {
     "type": "table",
     "cols": [
      "Record type",
      "Retention"
     ],
     "rows": [
      [
       "In-patient",
       ""
      ],
      [
       "Out-patient",
       ""
      ],
      [
       "Medico-legal",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: records filed within target, access controlled, retention approved."
    }
   ]
  }
 ],
 "publisher": "National Accreditation Board for Hospitals & Healthcare Providers",
 "document": "NABH Entry Level Certification Standards, 2nd Edition",
 "checked": "November 2026"
};
  if (typeof module !== "undefined" && module.exports) module.exports = PACK;
  if (root) { root.ABHILEKH_PACKS = (root.ABHILEKH_PACKS || []).concat([PACK]); }
})(typeof self !== "undefined" ? self : null);
