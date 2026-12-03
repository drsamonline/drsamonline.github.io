/* ayush-entry-1.pack.js — NABH AYUSH Entry Level Hospital Certification.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * 1st Edition, May 2019. Eight chapters, and the only standard here that asks
 * about community participation and integration (CPI). A draft 2nd Edition was
 * issued for consultation on 17 July 2026.
 */
(function (root) {
  var PACK = {
 "id": "ayush-entry-1",
 "name": "NABH AYUSH — Entry Level Certification, 1st Edition",
 "short": "AYUSH Entry",
 "standard": "NABH AYUSH Entry Level Hospital Certification Programme, 1st Edition, May 2019",
 "effective": "May 2019",
 "note": "Eight chapters — AAC, COP, PRE, IC, CQI, ROM, FMS and CPI (Community Participation and Integration). A draft 2nd Edition went out for public consultation on 17 July 2026, so expect this book to change.",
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
   "id": "ae-scope",
   "code": "AAC-01",
   "title": "Scope of AYUSH Services and Registration",
   "category": "Policy",
   "chapter": "AAC",
   "summary": "Which AYUSH therapies are offered, and how a patient is registered and assessed.",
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
      "Discipline",
      "Services",
      "Hours"
     ],
     "rows": [
      [
       "Ayurveda",
       "",
       ""
      ],
      [
       "Homoeopathy",
       "",
       ""
      ],
      [
       "Yoga and Naturopathy",
       "",
       ""
      ],
      [
       "Unani",
       "",
       ""
      ],
      [
       "Siddha",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Registration"
    },
    {
     "type": "list",
     "items": [
      "Identity recorded with two identifiers and a unique number.",
      "Referred to the practitioner of the discipline required.",
      "Assessment recorded before the first therapy."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: scope displayed, registration register, assessment recorded before therapy."
    }
   ]
  },
  {
   "id": "ae-assessment",
   "code": "AAC-02",
   "title": "AYUSH Assessment Record",
   "category": "Form",
   "chapter": "AAC",
   "summary": "The assessment appropriate to the discipline, written down.",
   "elements": [
    "AAC.3"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Assessment"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Complaint and duration",
       ""
      ],
      [
       "Discipline-specific assessment",
       ""
      ],
      [
       "Vitals",
       ""
      ],
      [
       "Diet and habits",
       ""
      ],
      [
       "Contraindications for therapy",
       ""
      ],
      [
       "Plan",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: assessment recorded for every patient before therapy begins."
    }
   ]
  },
  {
   "id": "ae-referral",
   "code": "AAC-03",
   "title": "Referral Form",
   "category": "Form",
   "chapter": "AAC",
   "summary": "Referral out when the case is outside the centre's scope.",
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
       "Patient",
       ""
      ],
      [
       "Reason",
       ""
      ],
      [
       "Assessment",
       ""
      ],
      [
       "Therapies given",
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
   "id": "ae-consent",
   "code": "COP-01",
   "title": "Consent for Therapy",
   "category": "Form",
   "chapter": "COP",
   "summary": "Consent taken before the first session, not during it.",
   "elements": [
    "COP.5"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Consent",
     "text_hi": "1. सहमति",
     "text_mr": "1. संमती",
     "text_gu": "1. સંમતિ"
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
       "Therapy",
       ""
      ],
      [
       "Sessions planned",
       ""
      ],
      [
       "Expected benefit",
       ""
      ],
      [
       "Risks and discomfort",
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
     "text": "Evidence: consent in the file before the first session."
    }
   ]
  },
  {
   "id": "ae-session",
   "code": "COP-02",
   "title": "Therapy Session Record",
   "category": "Form",
   "chapter": "COP",
   "summary": "Who gave the therapy, when, and what was observed.",
   "elements": [
    "COP.9"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Session"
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
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Adverse reaction"
    },
    {
     "type": "p",
     "text": "Any reaction is recorded here and reported on the incident form.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: session records complete, therapist named for every session."
    }
   ]
  },
  {
   "id": "ae-rights",
   "code": "PRE-01",
   "title": "Patient Rights Charter",
   "category": "Policy",
   "chapter": "PRE",
   "summary": "What the centre guarantees, in the languages patients speak.",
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
      "Dignity and non-discrimination, including on the system of medicine chosen.",
      "To know the practitioner's qualification and registration.",
      "To be told the plan, the risks and the cost.",
      "Privacy during therapy.",
      "Confidentiality of records.",
      "To complain and be answered."
     ],
     "exemplar": true,
     "items_hi": [
      "चुनी गई चिकित्सा प्रणाली सहित, गरिमा और भेदभाव न होना।",
      "चिकित्सक की योग्यता और पंजीकरण जानने का अधिकार।",
      "उपचार योजना, जोखिम और लागत के बारे में बताए जाने का अधिकार।",
      "थेरेपी के दौरान गोपनीयता।",
      "रिकॉर्ड की गुप्तता।",
      "शिकायत करने और उसका उत्तर पाने का अधिकार।"
     ],
     "items_mr": [
      "सन्मान आणि गैर-भेदभाव, निवडलेल्या वैद्यकीय प्रणालीसह.",
      "प्रॅक्टिशनरची पात्रता आणि नोंदणी जाणून घेण्याचा अधिकार.",
      "योजना, धोके आणि खर्च याबद्दल माहिती देण्याचा अधिकार.",
      "उपचारादरम्यान गोपनीयता.",
      "नोंदींची गुप्तता.",
      "तक्रार करण्याचा आणि उत्तराचा अधिकार."
     ],
     "items_gu": [
      "પસંદ કરેલી તબીબી પદ્ધતિના આધારે ભેદભાવ ન કરવો અને સન્માન.",
      "પ્રેક્ટિશનરની લાયકાત અને નોંધણી જાણવી.",
      "યોજના, જોખમો અને ખર્ચ વિશે જણાવવું.",
      "સારવાર દરમિયાન ગોપનીયતા.",
      "રેકોર્ડની ગુપ્તતા.",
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
     "text": "Displayed at reception and in each therapy area in the languages spoken locally.",
     "exemplar": true,
     "text_hi": "स्थानीय रूप से बोली जाने वाली भाषाओं में रिसेप्शन और प्रत्येक थेरेपी क्षेत्र में प्रदर्शित।",
     "text_mr": "स्थानिक पातळीवर बोलल्या जाणाऱ्या भाषांमध्ये रिसेप्शनला आणि प्रत्येक उपचार क्षेत्रात प्रदर्शित करणे.",
     "text_gu": "રિસેપ્શન પર અને દરેક સારવાર વિસ્તારમાં સ્થાનિક રીતે બોલાતી ભાષાઓમાં પ્રદર્શિત કરવું."
    },
    {
     "type": "evidence",
     "text": "Evidence: charter displayed and translated."
    }
   ]
  },
  {
   "id": "ae-grievance",
   "code": "PRE-02",
   "title": "Grievance Register",
   "category": "Register",
   "chapter": "PRE",
   "summary": "Complaints received, actioned and closed.",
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
   "id": "ae-infection",
   "code": "IC-01",
   "title": "Infection Control SOP",
   "category": "SOP",
   "chapter": "IC",
   "summary": "Hand hygiene, linen, equipment and waste in a therapy setting.",
   "elements": [
    "IC.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Precautions"
    },
    {
     "type": "list",
     "items": [
      "Hand hygiene at the five moments.",
      "Clean linen for every patient.",
      "Equipment cleaned between patients.",
      "Sharps handled safely where used."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Therapy room"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Method",
      "Frequency",
      "Recorded by"
     ],
     "rows": [
      [
       "Therapy table",
       "",
       "",
       ""
      ],
      [
       "Floor",
       "",
       "",
       ""
      ],
      [
       "Equipment",
       "",
       "",
       ""
      ],
      [
       "Toilet",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: cleaning log, hand hygiene observations."
    }
   ]
  },
  {
   "id": "ae-waste",
   "code": "IC-02",
   "title": "Biomedical Waste Register",
   "category": "Register",
   "chapter": "IC",
   "summary": "Segregation and handover to the common facility.",
   "elements": [
    "IC.4"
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
     "text": "Evidence: authorisation valid, register reconciled to receipts."
    }
   ]
  },
  {
   "id": "ae-quality",
   "code": "CQI-01",
   "title": "Quality Policy and Improvement Plan",
   "category": "Policy",
   "chapter": "CQI",
   "summary": "The policy and the two or three things being improved this year.",
   "elements": [
    "CQI.1"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. Policy"
    },
    {
     "type": "p",
     "text": "{hospital_name} is committed to safe, respectful AYUSH care and to improving what it measures.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Improvement plan"
    },
    {
     "type": "table",
     "cols": [
      "What is being improved",
      "Measure",
      "Baseline",
      "Target",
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
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: policy signed and displayed, improvement plan with a baseline measured."
    }
   ]
  },
  {
   "id": "ae-incident",
   "code": "CQI-02",
   "title": "Incident Report and Register",
   "category": "Form",
   "chapter": "CQI",
   "summary": "What went wrong, what was done, and what changed.",
   "elements": [
    "CQI.2"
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
       "Therapy or medicine",
       ""
      ],
      [
       "Description",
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
     "text": "2. Follow-up"
    },
    {
     "type": "table",
     "cols": [
      "Action to prevent recurrence",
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
     "text": "Evidence: register with every entry traced to an action and a closure."
    }
   ]
  },
  {
   "id": "ae-review",
   "code": "CQI-03",
   "title": "Quality Review Minutes",
   "category": "Committee Record",
   "chapter": "CQI",
   "summary": "The periodic review of complaints, incidents and indicators.",
   "elements": [
    "CQI.3"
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
     "text": "Evidence: minutes at the stated frequency with decisions traced."
    }
   ]
  },
  {
   "id": "ae-governance",
   "code": "ROM-01",
   "title": "Organogram and Responsibilities",
   "category": "Policy",
   "chapter": "ROM",
   "summary": "Who is accountable for what in a small centre.",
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
       "Head of centre",
       "Owner",
       "All services"
      ],
      [
       "Practitioner in charge",
       "Head of centre",
       "Clinical care"
      ],
      [
       "Therapist in charge",
       "Head of centre",
       "Therapies"
      ],
      [
       "Quality coordinator",
       "Head of centre",
       "Quality"
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: organogram displayed, responsibilities in writing."
    }
   ]
  },
  {
   "id": "ae-licences",
   "code": "ROM-02",
   "title": "Statutory Licence Register",
   "category": "Statutory Licence",
   "chapter": "ROM",
   "summary": "Licences and their expiry dates.",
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
      "Valid to",
      "Owner"
     ],
     "rows": [
      [
       "1",
       "AYUSH centre registration",
       "",
       "",
       ""
      ],
      [
       "2",
       "Fire NOC",
       "",
       "",
       ""
      ],
      [
       "3",
       "Biomedical waste authorisation",
       "",
       "",
       ""
      ],
      [
       "4",
       "Drug licence",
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
   "id": "ae-fire",
   "code": "FMS-01",
   "title": "Fire Safety Checks",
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
      "By"
     ],
     "rows": [
      [
       "Extinguishers",
       "",
       "",
       ""
      ],
      [
       "Exits clear",
       "",
       "",
       ""
      ],
      [
       "Electrical points",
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
     "text": "Evidence: check records and one drill in the year."
    }
   ]
  },
  {
   "id": "ae-community",
   "code": "CPI-01",
   "title": "Community Participation and Outreach",
   "category": "Policy",
   "chapter": "CPI",
   "summary": "The chapter an entry-level AYUSH centre is judged on: how the community is involved.",
   "elements": [
    "CPI.1",
    "CPI.2"
   ],
   "core": true,
   "blocks": [
    {
     "type": "h2",
     "text": "1. How the community is involved"
    },
    {
     "type": "table",
     "cols": [
      "Activity",
      "Frequency",
      "Who leads",
      "Reach"
     ],
     "rows": [
      [
       "Health awareness session",
       "",
       "",
       ""
      ],
      [
       "Free or subsidised therapy camp",
       "",
       "",
       ""
      ],
      [
       "Feedback collected from patients",
       "",
       "",
       ""
      ],
      [
       "Local school or anganwadi link",
       "",
       "",
       ""
      ],
      [
       "Referral relationship with the PHC",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Feedback used"
    },
    {
     "type": "p",
     "text": "Feedback is recorded, summarised and acted on, and the action is reported at the quality review.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: activity register for the year, feedback summary, one change made because of it."
    }
   ]
  },
  {
   "id": "ae-community-register",
   "code": "CPI-02",
   "title": "Community Activity Register",
   "category": "Register",
   "chapter": "CPI",
   "summary": "The record of what was done, where, and how many were reached.",
   "elements": [
    "CPI.1"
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
      "Activity",
      "Place",
      "Staff",
      "People reached",
      "Remarks"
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
     "text": "Evidence: register current, activities at the stated frequency."
    }
   ]
  }
 ],
 "publisher": "National Accreditation Board for Hospitals & Healthcare Providers",
 "document": "NABH AYUSH Entry Level Certification Standards, 1st Edition",
 "checked": "November 2026"
};
  if (typeof module !== "undefined" && module.exports) module.exports = PACK;
  if (root) { root.ABHILEKH_PACKS = (root.ABHILEKH_PACKS || []).concat([PACK]); }
})(typeof self !== "undefined" ? self : null);
