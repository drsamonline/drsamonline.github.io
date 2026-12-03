/* shco-3rd.pack.js — NABH SHCO 3rd Edition document pack.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * A script, not JSON, because fetch() is blocked on file:// and this app must
 * open by double-click. Node can require() it.
 */
(function (root) {
  var PACK = {
 "id": "shco-3rd",
 "name": "NABH SHCO — Small Healthcare Organisations",
 "short": "SHCO",
 "standard": "NABH Accreditation Standards for Small Healthcare Organisations, 3rd Edition, August 2022",
 "effective": "August 2022",
 "note": "Requirement summaries are written in our own words. The SHCO 3rd Edition applies to hospitals with 50 sanctioned beds or fewer. Purchase the standard for the notified text. Hindi is provided for the patient-facing charter; other blocks fall back to English and the export gate lists what is missing.",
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
   "id": "shco-admission",
   "code": "AAC-01",
   "title": "SOP — Registration, Admission and Initial Assessment",
   "category": "SOP",
   "chapter": "AAC",
   "summary": "How a patient is registered, admitted and assessed within the stated time, and who may be admitted.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Purpose"
    },
    {
     "type": "p",
     "text": "To admit only those patients the hospital can care for, register them accurately, and complete an initial assessment within the time the hospital sets.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Scope"
    },
    {
     "type": "p",
     "text": "All out-patient and in-patient registration at the front office, and every admission through casualty or the ward.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Responsibility"
    },
    {
     "type": "table",
     "cols": [
      "Step",
      "Responsible",
      "Accountable"
     ],
     "rows": [
      [
       "Registration",
       "Front office",
       "Front office in-charge"
      ],
      [
       "Admission decision",
       "Treating doctor",
       "Consultant"
      ],
      [
       "Initial assessment",
       "Nurse and doctor",
       "Nursing in-charge"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Procedure"
    },
    {
     "type": "list",
     "items": [
      "4.1 The front office records identity using at least two identifiers and issues a unique hospital number.",
      "4.2 The treating doctor decides whether the hospital can provide the care required; if not, the patient is referred using the referral form.",
      "4.3 Nursing assessment is completed within the stated time of arrival on the ward.",
      "4.4 Medical assessment is completed and documented within the stated time.",
      "4.5 The patient or family is told the provisional diagnosis, the plan and the expected cost."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "5. Records"
    },
    {
     "type": "p",
     "text": "Registration register, admission record, nursing assessment, medical case record, consent.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: five consecutive case records with dated assessments inside the stated time, and a referral form where a patient was not admitted."
    }
   ]
  },
  {
   "id": "shco-referral",
   "code": "AAC-02",
   "title": "Referral and Transfer Form",
   "category": "Form",
   "chapter": "AAC",
   "summary": "Referral out and transfer in, with the clinical summary the receiving facility needs.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Name, age, sex",
       ""
      ],
      [
       "Hospital number",
       ""
      ],
      [
       "Referring doctor",
       ""
      ],
      [
       "Receiving facility",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Reason for referral"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Clinical summary"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Entry"
     ],
     "rows": [
      [
       "Provisional diagnosis",
       ""
      ],
      [
       "Treatment given",
       ""
      ],
      [
       "Investigations",
       ""
      ],
      [
       "Condition at transfer",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Handover"
    },
    {
     "type": "table",
     "cols": [
      "Accompanied by",
      "Mode of transport",
      "Time of departure",
      "Received by"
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
     "text": "Evidence: referral register, form copies, and confirmation of receipt for transfers."
    }
   ]
  },
  {
   "id": "shco-discharge",
   "code": "AAC-03",
   "title": "Discharge Summary and Discharge Process",
   "category": "Form",
   "chapter": "AAC",
   "summary": "The discharge process and the contents of the summary given to the patient.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Process"
    },
    {
     "type": "list",
     "items": [
      "1.1 The treating doctor decides discharge and records the reason.",
      "1.2 The summary is prepared and given to the patient in a language they understand.",
      "1.3 Medication, follow-up date and warning signs are explained and recorded.",
      "1.4 The record is completed and sent to medical records within the stated time."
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
       "Hospital number",
       ""
      ],
      [
       "Name, age, sex",
       ""
      ],
      [
       "Admission and discharge dates",
       ""
      ],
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
       "Advice and follow-up",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: ten consecutive discharge summaries, signed, with follow-up advice recorded."
    }
   ]
  },
  {
   "id": "shco-consent",
   "code": "COP-01",
   "title": "Policy and Form — Informed Consent",
   "category": "Policy",
   "chapter": "COP",
   "summary": "Who may consent, what must be explained, and how it is recorded.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Policy"
    },
    {
     "type": "list",
     "items": [
      "1.1 Consent is taken before any procedure, in a language the patient understands.",
      "1.2 A legally acceptable representative consents where the patient cannot.",
      "1.3 The explanation covers the condition, the procedure, the benefits, the risks and the alternatives.",
      "1.4 Consent is recorded on the approved form with date and time."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Consent form"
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
       "Patient or representative",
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
     "text": "Evidence: consent in every applicable case record, in the language of explanation."
    }
   ]
  },
  {
   "id": "shco-resuscitation",
   "code": "COP-02",
   "title": "SOP — Code Blue and Resuscitation",
   "category": "SOP",
   "chapter": "COP",
   "summary": "How a collapse is called, who responds, what equipment is checked and how it is recorded.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Procedure"
    },
    {
     "type": "list",
     "items": [
      "1.1 Any staff member who finds an unresponsive patient calls code blue and starts basic life support.",
      "1.2 The code blue team attends within the stated time.",
      "1.3 Resuscitation follows the current protocol; drugs and shocks are recorded with times.",
      "1.4 The event is documented and reviewed, and a debrief is held."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Crash cart checklist"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Required",
      "Checked on",
      "Checked by"
     ],
     "rows": [
      [
       "Defibrillator and pads",
       "",
       "",
       ""
      ],
      [
       "Airway and suction",
       "",
       "",
       ""
      ],
      [
       "Emergency drugs in date",
       "",
       "",
       ""
      ],
      [
       "Oxygen and mask",
       "",
       "",
       ""
      ],
      [
       "Seal intact",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: daily crash cart checklist, code blue register, and one reviewed event in the last year."
    }
   ]
  },
  {
   "id": "shco-pharmacy",
   "code": "MOM-01",
   "title": "SOP — Pharmacy, Storage and Dispensing",
   "category": "SOP",
   "chapter": "MOM",
   "summary": "Licence, storage, dispensing and prescription screening.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Licensing and staffing"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Drug licence number",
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
      "2.1 Storage temperature and humidity are recorded daily.",
      "2.2 Expiry dates are checked monthly and near-expiry stock is separated.",
      "2.3 High-risk and look-alike medicines are stored apart with distinct labelling."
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
      "3.1 Every prescription is screened for legibility, dose and duplication before issue.",
      "3.2 The dispenser records the issue against the prescription.",
      "3.3 Discrepancies are referred to the prescriber the same day and recorded."
     ],
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: valid licence, daily temperature log, monthly expiry check, dispensing register reconciled to a sample day."
    }
   ]
  },
  {
   "id": "shco-med-error",
   "code": "MOM-02",
   "title": "Medication Error and Adverse Drug Reaction Reporting",
   "category": "Form",
   "chapter": "MOM",
   "summary": "Reporting, grading, action and review.",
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
       "Error type",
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
     "text": "Every report is reviewed at the pharmacy and therapeutics meeting, and a CAPA number is raised where the error could recur.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: error register with each entry traced to a CAPA, reviewed monthly."
    }
   ]
  },
  {
   "id": "shco-rights",
   "code": "PRE-01",
   "title": "Patient Rights and Responsibilities Charter",
   "category": "Policy",
   "chapter": "PRE",
   "summary": "What the hospital guarantees, displayed and explained.",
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
      "To be treated with dignity, without discrimination.",
      "To know the name and qualification of those treating them.",
      "To be told the diagnosis, the plan, the risks and the cost, in a language they understand.",
      "To refuse treatment and to seek a second opinion.",
      "To privacy and confidentiality of their records.",
      "To an explanation of the bill and an itemised account.",
      "To complain and to receive a response within the stated time."
     ],
     "exemplar": true,
     "items_hi": [
      "सम्मान के साथ व्यवहार किया जाना, बिना किसी भेदभाव के।",
      "उनका इलाज करने वालों का नाम और योग्यता जानना।",
      "उन्हें उनकी समझ में आने वाली भाषा में बीमारी की पहचान, इलाज की योजना, जोखिम और खर्च के बारे में बताया जाना।",
      "इलाज से मना करने और दूसरी राय लेने का अधिकार।",
      "उनके रिकॉर्ड की गोपनीयता।",
      "बिल की जानकारी और उसका विस्तृत ब्यौरा पाने का अधिकार।",
      "शिकायत दर्ज करने और तय समय के भीतर जवाब पाने का अधिकार।"
     ],
     "items_mr": [
      "सन्मानाने वागणूक मिळणे, कोणताही भेदभाव न करता.",
      "उपचार करणाऱ्यांची नावे आणि पात्रता जाणून घेणे.",
      "निदान, उपचाराची योजना, धोके आणि खर्च, त्यांना समजेल अशा भाषेत सांगणे.",
      "उपचार नाकारणे आणि दुसऱ्या डॉक्टरांचा सल्ला घेणे.",
      "त्यांच्या नोंदींची गोपनीयता आणि गुप्तता.",
      "बिलाचे स्पष्टीकरण आणि तपशीलवार खाते मिळवणे.",
      "तक्रार करणे आणि नमूद केलेल्या वेळेत प्रतिसाद मिळणे."
     ],
     "items_gu": [
      "ગૌરવ સાથે, કોઈપણ ભેદભાવ વિના સારવાર મેળવવી.",
      "તેમની સારવાર કરનારાઓનું નામ અને લાયકાત જાણવી.",
      "તેમને સમજાય તેવી ભાષામાં નિદાન, યોજના, જોખમો અને ખર્ચ જણાવવો.",
      "સારવારનો ઇનકાર કરવો અને બીજો અભિપ્રાય માંગવો.",
      "તેમના રેકોર્ડની ગોપનીયતા અને ખાનગીપણું.",
      "બિલની સમજૂતી અને આઇટમાઇઝ્ડ એકાઉન્ટ મેળવવું.",
      "ફરિયાદ કરવી અને જણાવેલા સમયમાં પ્રતિસાદ મેળવવો."
     ]
    },
    {
     "type": "h2",
     "text": "2. Responsibilities",
     "text_hi": "2. जिम्मेदारियाँ",
     "text_mr": "2. जबाबदाऱ्या",
     "text_gu": "2. જવાબદારીઓ"
    },
    {
     "type": "list",
     "items": [
      "To give accurate information about health, medication and history.",
      "To follow the agreed plan and attend follow-up.",
      "To respect hospital property and the privacy of others.",
      "To meet financial obligations as explained."
     ],
     "exemplar": true,
     "items_hi": [
      "स्वास्थ्य, दवाओं और मेडिकल इतिहास के बारे में सही जानकारी देना।",
      "तय की गई योजना का पालन करना और फॉलो-अप के लिए आना।",
      "अस्पताल की संपत्ति और दूसरों की निजता का सम्मान करना।",
      "बताए गए अनुसार आर्थिक जिम्मेदारियों को पूरा करना।"
     ],
     "items_mr": [
      "प्रकृती, औषधे आणि वैद्यकीय इतिहासाबद्दल अचूक माहिती देणे.",
      "ठरलेल्या योजनेचे पालन करणे आणि पाठपुराव्यासाठी येणे.",
      "रुग्णालयाच्या मालमत्तेचा आणि इतरांच्या गोपनीयतेचा आदर करणे.",
      "सांगितल्याप्रमाणे आर्थिक जबाबदाऱ्या पूर्ण करणे."
     ],
     "items_gu": [
      "સ્વાસ્થ્ય, દવા અને ઇતિહાસ વિશે સચોટ માહિતી આપવી.",
      "સંમત યોજનાનું પાલન કરવું અને ફોલો-અપમાં હાજરી આપવી.",
      "હોસ્પિટલની મિલકત અને અન્યની ગોપનીયતાનો આદર કરવો.",
      "સમજાવ્યા મુજબ નાણાકીય જવાબદારીઓ પૂરી કરવી."
     ]
    },
    {
     "type": "h2",
     "text": "3. Display and access",
     "text_hi": "3. प्रदर्शन और उपलब्धता",
     "text_mr": "3. प्रदर्शन आणि प्रवेश",
     "text_gu": "3. પ્રદર્શન અને ઍક્સેસ"
    },
    {
     "type": "p",
     "text": "The charter is displayed at the reception and in each ward in the languages spoken locally, and a copy is given at admission.",
     "exemplar": true,
     "text_hi": "यह चार्टर पंजीकरण डेस्क और हर वार्ड में स्थानीय भाषाओं में लगाया गया है, और भर्ती के समय इसकी एक कॉपी दी जाती है।",
     "text_mr": "हे सनद नोंदणी डेस्कवर आणि प्रत्येक वॉर्डमध्ये स्थानिक भाषेत प्रदर्शित केले जाते आणि दाखल करताना त्याची एक प्रत दिली जाते.",
     "text_gu": "ચાર્ટાર રિસેપ્શન પર અને દરેક વોર્ડમાં સ્થાનિક રીતે બોલાતી ભાષાઓમાં પ્રદર્શિત કરવામાં આવે છે, અને પ્રવેશ વખતે એક નકલ આપવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: charter displayed, translated, and staff able to explain it."
    }
   ]
  },
  {
   "id": "shco-grievance",
   "code": "PRE-02",
   "title": "Grievance Redressal SOP and Register",
   "category": "SOP",
   "chapter": "PRE",
   "summary": "How a complaint is received, escalated, answered and analysed.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Procedure"
    },
    {
     "type": "list",
     "items": [
      "1.1 Complaints are received at the front office, through the box, or by phone, and are entered in the register the same day.",
      "1.2 The complaint is acknowledged within the stated time.",
      "1.3 It is investigated by the department concerned and answered in writing.",
      "1.4 Complaints are analysed monthly for patterns and reported to the quality committee."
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
      "Patient",
      "Nature of complaint",
      "Action",
      "Closed on",
      "Days taken"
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
     "text": "Evidence: register current, at least one complaint traced end to end, closure time within target."
    }
   ]
  },
  {
   "id": "shco-ic-manual",
   "code": "IPC-01",
   "title": "Infection Prevention and Control Manual",
   "category": "Manual",
   "chapter": "IPC",
   "summary": "The programme, its committee, surveillance and the precautions expected.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Programme"
    },
    {
     "type": "p",
     "text": "The hospital runs a coordinated infection prevention programme led by the infection control committee, with a designated infection control officer and nurse.",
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
       "Meeting frequency",
       ""
      ],
      [
       "Reporting to",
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
      "Safe handling of sharps and disposal at source.",
      "Cleaning and disinfection of equipment between patients.",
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
       "Surgical site infection rate",
       "",
       "",
       ""
      ],
      [
       "Needle stick injuries",
       "",
       "",
       ""
      ],
      [
       "Catheter associated infection",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: committee minutes, surveillance data for the last three months, hand hygiene observation sheets."
    }
   ]
  },
  {
   "id": "shco-hand-hygiene",
   "code": "IPC-02",
   "title": "SOP — Hand Hygiene",
   "category": "SOP",
   "chapter": "IPC",
   "summary": "The five moments, the technique, and the observation method.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. The five moments"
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
     "text": "2. Technique and duration"
    },
    {
     "type": "p",
     "text": "Alcohol-based hand rub for the stated contact time; soap and water where hands are visibly soiled.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Observation"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Ward",
      "Opportunities observed",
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
     "text": "Evidence: observation sheets for the last quarter, compliance reported to the committee."
    }
   ]
  },
  {
   "id": "shco-bmw",
   "code": "IPC-03",
   "title": "Biomedical Waste Management SOP and Register",
   "category": "SOP",
   "chapter": "IPC",
   "summary": "Segregation at source, storage, transport, and the authorisation.",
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
       "Recyclable contaminated plastic",
       "Puncture-proof container"
      ],
      [
       "White",
       "Sharps",
       "Needle destroyer, sharps box"
      ],
      [
       "Blue",
       "Glass, metallic implants",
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
      "Vehicle no.",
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
     "text": "Evidence: valid authorisation, register reconciled to the common facility's receipts, staff trained this year."
    }
   ]
  },
  {
   "id": "shco-cssd",
   "code": "IPC-04",
   "title": "CSSD Sterilisation Record and Load Release",
   "category": "Register",
   "chapter": "IPC",
   "summary": "Cycle parameters, biological indicator results and load release.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Cycle record"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Load no.",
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
     "text": "2. Biological indicator log"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Load no.",
      "Control result",
      "Test result",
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
     "text": "3. Load release"
    },
    {
     "type": "p",
     "text": "No load is released to the wards until the chemical indicator and the biological indicator have passed, or the recall procedure has been followed.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: cycle records for the last month, indicator results, recall procedure documented."
    }
   ]
  },
  {
   "id": "shco-quality-manual",
   "code": "PSQ-01",
   "title": "Quality Manual",
   "category": "Manual",
   "chapter": "PSQ",
   "summary": "The master document tying policies, committees and indicators together.",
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
     "text": "2. Quality policy"
    },
    {
     "type": "p",
     "text": "Issued separately, signed by the head of the institution, displayed at the reception and in each ward.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Committees"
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
     "text": "4. Indicators"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Definition",
      "Target",
      "Owner",
      "Frequency"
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
     "text": "5. Document control"
    },
    {
     "type": "p",
     "text": "Every controlled document carries an identifier, version, issue date and review date, and is listed in the master document list.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: signed policy displayed, committee files current, indicator data for three months, master document list."
    }
   ]
  },
  {
   "id": "shco-incident",
   "code": "PSQ-02",
   "title": "Incident Reporting Form and Register",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "Clinical and non-clinical incidents, including near misses.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Incident"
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
     "text": "Evidence: register with every entry traced to a CAPA and a closure date, reviewed at the quality committee."
    }
   ]
  },
  {
   "id": "shco-capa",
   "code": "PSQ-03",
   "title": "CAPA Form",
   "category": "Form",
   "chapter": "PSQ",
   "summary": "Corrective and preventive action with an effectiveness check.",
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
      "Target date",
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
     "text": "4. Effectiveness check"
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
   "id": "shco-internal-audit",
   "code": "PSQ-04",
   "title": "Internal Audit Plan and Report",
   "category": "Audit Tool",
   "chapter": "PSQ",
   "summary": "Annual plan, findings and closure.",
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
      "Evidence seen",
      "Grade",
      "CAPA no."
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
   "id": "shco-kpi",
   "code": "PSQ-05",
   "title": "Quality Indicator Tracking Sheet",
   "category": "Register",
   "chapter": "PSQ",
   "summary": "Monthly indicator data with target, variance and action.",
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
     "text": "Evidence: twelve months of data, variance explained, action recorded where the target was missed."
    }
   ]
  },
  {
   "id": "shco-organogram",
   "code": "ROM-01",
   "title": "Organogram and Committee Constitution",
   "category": "Policy",
   "chapter": "ROM",
   "summary": "Who reports to whom, and the order constituting each committee.",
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
       "Nursing in-charge",
       "Medical superintendent",
       "Nursing"
      ],
      [
       "Quality manager",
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
     "text": "2. Committee constitution"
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
     "text": "Constituted by order of the {superintendent_desig}, {hospital_name}, with effect from the date shown, for a period of two years.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: signed organogram, constitution order for each committee, minutes showing the stated frequency."
    }
   ]
  },
  {
   "id": "shco-management-review",
   "code": "ROM-02",
   "title": "Management Review Minutes",
   "category": "Committee Record",
   "chapter": "ROM",
   "summary": "The quarterly review of quality, safety, resources and risk.",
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
     "text": "2. Agenda and decisions"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Item",
      "Decision",
      "Owner",
      "Target date",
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
   "id": "shco-fire",
   "code": "FMS-01",
   "title": "Fire Safety SOP and Drill Record",
   "category": "SOP",
   "chapter": "FMS",
   "summary": "Prevention, detection, evacuation and the drill.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Prevention"
    },
    {
     "type": "list",
     "items": [
      "No storage in corridors or staircases.",
      "Fire exits unlocked and signed.",
      "Electrical load checked and no daisy chains.",
      "No smoking inside; oxygen areas marked."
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
      "Last checked",
      "Next due",
      "Checked by"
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
       "Fire alarm",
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
     "text": "3. Drill record"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Scenario",
      "Staff present",
      "Evacuation time",
      "Observations",
      "Conducted by"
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
     "text": "Evidence: fire NOC, equipment check records, at least two drills in the last year with observations acted on."
    }
   ]
  },
  {
   "id": "shco-equipment",
   "code": "FMS-02",
   "title": "Equipment Maintenance and Calibration Register",
   "category": "Register",
   "chapter": "FMS",
   "summary": "Every device, its maintenance plan and its calibration status.",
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
      "Asset no.",
      "Maintenance plan",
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
      "Restored on"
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
     "text": "Evidence: register complete, no device in use past its calibration due date, breakdowns closed."
    }
   ]
  },
  {
   "id": "shco-utility",
   "code": "FMS-03",
   "title": "Utility, Electrical and Water Safety",
   "category": "SOP",
   "chapter": "FMS",
   "summary": "Power backup, water quality and the checks that keep them safe.",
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
     "text": "Evidence: generator load test record, water testing reports, corrective action where out of range."
    }
   ]
  },
  {
   "id": "shco-credentialing",
   "code": "HRM-01",
   "title": "Credentialing and Privileging File",
   "category": "HR File",
   "chapter": "HRM",
   "summary": "What is verified before a clinician may treat, and what they are permitted to do.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Verification"
    },
    {
     "type": "table",
     "cols": [
      "Document",
      "Verified (Y/N)",
      "Verified by",
      "Date"
     ],
     "rows": [
      [
       "Degree certificate",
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
       "Experience certificates",
       "",
       "",
       ""
      ],
      [
       "Identity proof",
       "",
       "",
       ""
      ],
      [
       "Reference checks",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Privileges granted"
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
     "text": "Privileges are reviewed annually, and immediately on any adverse event or lapse in registration.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: file for every clinician, registration current, privileges signed by the head of institution."
    }
   ]
  },
  {
   "id": "shco-training",
   "code": "HRM-02",
   "title": "Training Calendar, Attendance and Effectiveness",
   "category": "Register",
   "chapter": "HRM",
   "summary": "What is planned, who attended, and whether it changed practice.",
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
     "text": "2. Attendance and scores"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Topic",
      "Name",
      "Designation",
      "Pre-test",
      "Post-test",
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
      "Method of evaluation",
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
   "id": "shco-appraisal",
   "code": "HRM-03",
   "title": "Performance Appraisal Form",
   "category": "Form",
   "chapter": "HRM",
   "summary": "Annual appraisal against the job description, with a development plan.",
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
       "Teamwork and communication",
       "",
       ""
      ],
      [
       "Attendance and punctuality",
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
      "Need identified",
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
     "text": "Evidence: appraisal for every employee for the last year, signed by both, with the plan followed up."
    }
   ]
  },
  {
   "id": "shco-mr-policy",
   "code": "IMS-01",
   "title": "Medical Records Policy and Filing SOP",
   "category": "SOP",
   "chapter": "IMS",
   "summary": "What is kept, how it is filed, who may see it, and how long it is retained.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Content"
    },
    {
     "type": "p",
     "text": "Every medical record contains the identification, the assessment, the plan, the progress notes, the investigations, the consent and the discharge summary.",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "2. Filing"
    },
    {
     "type": "list",
     "items": [
      "Records are filed within the stated time of discharge.",
      "Each record is assembled in the standard order and checked against the deficiency list.",
      "Missing entries are sent back to the department with a target date."
     ],
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Access and confidentiality"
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
   "id": "shco-record-audit",
   "code": "IMS-02",
   "title": "Medical Record Audit Checklist",
   "category": "Audit Tool",
   "chapter": "IMS",
   "summary": "Sampling and scoring of records against the required contents.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Sample"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Records pulled",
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
     "text": "2. Checklist per record"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Item",
      "Present (Y/N)",
      "Legible (Y/N)",
      "Signed (Y/N)"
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
       "Initial assessment within time",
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
     "text": "3. Score and action"
    },
    {
     "type": "p",
     "text": "Record the percentage complete, the commonest deficiency, and the action taken with the department.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: monthly audit for the last quarter, scores trending, deficiencies fed back."
    }
   ]
  },
  {
   "id": "shco-licence-register",
   "code": "STL-01",
   "title": "Statutory Licence Register",
   "category": "Statutory Licence",
   "chapter": "IMS",
   "summary": "Every licence, its authority, validity and renewal owner.",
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
      "Issued",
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
       "",
       ""
      ],
      [
       "4",
       "Pharmacy licence",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "5",
       "AERB (if radiology)",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "6",
       "PC-PNDT (if applicable)",
       "",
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
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Renewal discipline"
    },
    {
     "type": "p",
     "text": "An application is filed at least ninety days before expiry, and the filing is confirmed in writing to the head of the institution.",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: originals on site, none expired, renewal filed inside the lead time."
    }
   ]
  }
 ],
 "publisher": "National Accreditation Board for Hospitals & Healthcare Providers",
 "document": "NABH Standards for Small Healthcare Organisations, 3rd Edition",
 "checked": "November 2026"
};
  if (typeof module !== "undefined" && module.exports) module.exports = PACK;
  if (root) root.ABHILEKH_PACKS = (root.ABHILEKH_PACKS || []).concat([PACK]);
})(typeof self !== "undefined" ? self : null);
