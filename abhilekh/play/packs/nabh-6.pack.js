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
     "text": "1. Scope of services",
     "text_hi": "1. सेवाओं का दायरा"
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
     "text": "2. Admission criteria",
     "text_hi": "2. भर्ती के मानदंड"
    },
    {
     "type": "list",
     "items": [
      "Patients whose needs fall within the defined scope are admitted.",
      "Patients outside the scope receive first aid and are referred using the referral form.",
      "Admission is decided by a doctor registered with the hospital and recorded with the reason."
     ],
     "exemplar": true,
     "items_hi": [
      "जिन मरीजों की जरूरतें तय दायरे में आती हैं, उन्हें भर्ती किया जाता है।",
      "दायरे से बाहर के मरीजों को प्राथमिक उपचार दिया जाता है और रेफरल फॉर्म का उपयोग करके उन्हें दूसरी जगह भेजा जाता है।",
      "भर्ती का निर्णय अस्पताल में पंजीकृत डॉक्टर द्वारा लिया जाता है और कारण के साथ दर्ज किया जाता है।"
     ]
    },
    {
     "type": "h2",
     "text": "3. Display",
     "text_hi": "3. प्रदर्शन"
    },
    {
     "type": "p",
     "text": "The scope of services is displayed at the registration desk and on the hospital website.",
     "exemplar": true,
     "text_hi": "सेवाओं के दायरे को पंजीकरण डेस्क और अस्पताल की वेबसाइट पर प्रदर्शित किया जाता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: displayed scope, admission register with reasons recorded, referral forms for out-of-scope patients.",
     "text_hi": "साक्ष्य: प्रदर्शित दायरा, कारण दर्ज किए गए भर्ती रजिस्टर, दायरे से बाहर के मरीजों के लिए रेफरल फॉर्म।"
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
     "text": "1. Time frames",
     "text_hi": "1. समय-सीमा"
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
     "text": "2. Content of the assessment",
     "text_hi": "2. मूल्यांकन की सामग्री"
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
     "exemplar": true,
     "items_hi": [
      "वर्तमान शिकायत और इतिहास।",
      "वाइटल्स के साथ शारीरिक परीक्षण।",
      "पोषण संबंधी स्क्रीनिंग।",
      "दर्द का मूल्यांकन।",
      "जोखिम मूल्यांकन: गिरने का जोखिम, प्रेशर अल्सर, संक्रमण।",
      "मनोसामाजिक और, जहां प्रासंगिक हो, आध्यात्मिक जरूरतें।",
      "कार्यात्मक स्थिति।"
     ]
    },
    {
     "type": "h2",
     "text": "3. Who may assess",
     "text_hi": "3. मूल्यांकन कौन कर सकता है"
    },
    {
     "type": "p",
     "text": "Assessment is done by a doctor credentialed for the service, supported by nursing assessment on arrival.",
     "exemplar": true,
     "text_hi": "मूल्यांकन सेवा के लिए अधिकृत डॉक्टर द्वारा किया जाता है, जिसे पहुंचने पर नर्सिंग मूल्यांकन का समर्थन प्राप्त होता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: case records showing initial assessment within the stated time and re-assessment at the stated frequency.",
     "text_hi": "साक्ष्य: बताए गए समय के भीतर प्रारंभिक मूल्यांकन और बताई गई आवृत्ति पर पुनर्मूल्यांकन दिखाने वाले केस रिकॉर्ड।"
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
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया"
    },
    {
     "type": "list",
     "items": [
      "The treating doctor decides that the patient needs care outside the hospital's scope.",
      "The receiving facility is contacted and acceptance recorded.",
      "A clinical summary is completed and sent with the patient.",
      "For transfer, the patient is accompanied by trained staff and monitored en route."
     ],
     "exemplar": true,
     "items_hi": [
      "इलाज करने वाला डॉक्टर तय करता है कि मरीज को अस्पताल के दायरे से बाहर देखभाल की जरूरत है।",
      "प्राप्त करने वाली सुविधा से संपर्क किया जाता है और स्वीकृति दर्ज की जाती है।",
      "एक क्लिनिकल सारांश पूरा किया जाता है और मरीज के साथ भेजा जाता है।",
      "स्थानांतरण के लिए, मरीज के साथ प्रशिक्षित कर्मचारी जाते हैं और रास्ते में निगरानी की जाती है।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Form",
     "text_hi": "2. फॉर्म"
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
     "text": "Evidence: referral register, completed forms, documented acceptance by the receiving facility.",
     "text_hi": "साक्ष्य: रेफरल रजिस्टर, पूरे किए गए फॉर्म, प्राप्त करने वाली सुविधा द्वारा स्वीकृति का दस्तावेजीकरण।"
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
     "text": "1. Process",
     "text_hi": "1. प्रक्रिया"
    },
    {
     "type": "list",
     "items": [
      "Discharge is decided by the treating doctor and recorded.",
      "The summary is prepared within the stated time.",
      "Medication, follow-up and warning signs are explained and documented.",
      "The record reaches medical records within the stated time."
     ],
     "exemplar": true,
     "items_hi": [
      "छुट्टी का निर्णय इलाज करने वाले डॉक्टर द्वारा लिया जाता है और दर्ज किया जाता है।",
      "सारांश तय समय के भीतर तैयार किया जाता है।",
      "दवा, फॉलो-अप और चेतावनी के संकेतों को समझाया और दर्ज किया जाता है।",
      "रिकॉर्ड तय समय के भीतर मेडिकल रिकॉर्ड तक पहुंचता है।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Summary contents",
     "text_hi": "2. सारांश की सामग्री"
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
     "text": "Evidence: discharge summaries complete and signed; patient able to state follow-up and warning signs.",
     "text_hi": "साक्ष्य: पूरी और हस्ताक्षरित डिस्चार्ज सारांश; मरीज फॉलो-अप और चेतावनी के संकेतों को बताने में सक्षम है।"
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
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया"
    },
    {
     "type": "list",
     "items": [
      "Identity is recorded with two identifiers and a unique hospital number is issued.",
      "The patient is directed to the clinic and the queue is managed transparently.",
      "The consultation record is opened before the patient is seen."
     ],
     "exemplar": true,
     "items_hi": [
      "पहचान दो पहचानकर्ताओं के साथ दर्ज की जाती है और एक अद्वितीय अस्पताल नंबर जारी किया जाता है।",
      "मरीज को क्लिनिक के लिए निर्देशित किया जाता है और कतार को पारदर्शी रूप से प्रबंधित किया जाता है।",
      "मरीज को देखे जाने से पहले परामर्श रिकॉर्ड खोला जाता है।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Register",
     "text_hi": "2. रजिस्टर"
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
     "text": "Evidence: registration register, waiting time measured and reported.",
     "text_hi": "साक्ष्य: पंजीकरण रजिस्टर, प्रतीक्षा समय मापा और रिपोर्ट किया गया।"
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
     "text": "1. Policy",
     "text_hi": "1. नीति"
    },
    {
     "type": "p",
     "text": "Care follows written protocols and is delivered to the same standard in out-patient, in-patient, day-care and procedure settings.",
     "exemplar": true,
     "text_hi": "देखभाल लिखित प्रोटोकॉल का पालन करती है और आउट-पेशेंट, इन-पेशेंट, डे-केयर और प्रक्रिया सेटिंग्स में समान मानक पर प्रदान की जाती है।"
    },
    {
     "type": "h2",
     "text": "2. Protocols in force",
     "text_hi": "2. लागू प्रोटोकॉल"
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
     "text": "3. Patient identification",
     "text_hi": "3. मरीज की पहचान"
    },
    {
     "type": "p",
     "text": "Two identifiers are used before every procedure, every medication and every sample.",
     "exemplar": true,
     "text_hi": "हर प्रक्रिया, हर दवा और हर नमूने से पहले दो पहचानकर्ताओं का उपयोग किया जाता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: protocols available at the point of care, staff able to state the identification rule, sample audit of records.",
     "text_hi": "साक्ष्य: देखभाल के समय उपलब्ध प्रोटोकॉल, कर्मचारी पहचान नियम बताने में सक्षम, रिकॉर्ड का नमूना ऑडिट।"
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
     "text": "Evidence: consent in every applicable record; emergency consent documented with reason.",
     "text_hi": "साक्ष्य: हर लागू रिकॉर्ड में सहमति; कारण के साथ आपातकालीन सहमति दर्ज की गई।"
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
     "text": "1. Criteria",
     "text_hi": "1. मानदंड"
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
     "exemplar": true,
     "items_hi": [
      "उम्र के चरम स्तर।",
      "कई सह-रुग्णताएं।",
      "प्रतिरक्षा प्रणाली से कमजोर।",
      "हाल ही में गिरावट या अनियोजित गहन चिकित्सा भर्ती।",
      "पॉलीफार्मसी।",
      "सामाजिक भेद्यता।"
     ]
    },
    {
     "type": "h2",
     "text": "2. What changes",
     "text_hi": "2. क्या बदलता है"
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
     "text": "Evidence: risk screening completed on admission, flagged patients with documented care changes.",
     "text_hi": "साक्ष्य: भर्ती पर जोखिम स्क्रीनिंग पूरी की गई, प्रलेखित देखभाल परिवर्तनों के साथ चिह्नित मरीज।"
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
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया"
    },
    {
     "type": "list",
     "items": [
      "Any staff member calls code blue and starts basic life support.",
      "The team attends within the stated time.",
      "Advanced life support follows the current protocol; drugs and shocks are recorded with times.",
      "The event is documented, reviewed and debriefed."
     ],
     "exemplar": true,
     "items_hi": [
      "कोई भी कर्मचारी कोड ब्लू कॉल करता है और बुनियादी जीवन रक्षक शुरू करता है।",
      "टीम बताए गए समय के भीतर उपस्थित होती है।",
      "उन्नत जीवन रक्षक वर्तमान प्रोटोकॉल का पालन करता है; दवाओं और झटकों को समय के साथ दर्ज किया जाता है।",
      "घटना को दर्ज, समीक्षा और डिब्रीफ किया जाता है।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Crash cart check",
     "text_hi": "2. क्रैश कार्ट जांच"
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
     "text": "Evidence: daily crash cart checklist, code blue register, one reviewed event with debrief.",
     "text_hi": "साक्ष्य: दैनिक क्रैश कार्ट चेकलिस्ट, कोड ब्लू रजिस्टर, डिब्रीफ के साथ एक समीक्षा की गई घटना।"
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
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया"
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
     "exemplar": true,
     "items_hi": [
      "दो पहचानकर्ताओं के साथ अनुमोदित फॉर्म पर अनुरोध किया जाता है।",
      "जारी करने से पहले क्रॉस-मैच किया जाता है और दर्ज किया जाता है।",
      "दो कर्मचारी बिस्तर के पास मरीज की पहचान और यूनिट नंबर सत्यापित करते हैं।",
      "ट्रांसफ्यूजन से पहले, दौरान और बाद में वाइटल्स दर्ज किए जाते हैं।",
      "कोई भी प्रतिक्रिया ट्रांसफ्यूजन को रोक देती है और प्रतिक्रिया रिपोर्ट को ट्रिगर करती है।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Reaction report",
     "text_hi": "2. प्रतिक्रिया रिपोर्ट"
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
     "text": "Evidence: transfusion register, bedside verification signatures, reaction reports investigated.",
     "text_hi": "साक्ष्य: ट्रांसफ्यूजन रजिस्टर, बिस्तर के पास सत्यापन हस्ताक्षर, प्रतिक्रिया रिपोर्ट की जांच की गई।"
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
     "text": "1. Policy",
     "text_hi": "1. नीति"
    },
    {
     "type": "p",
     "text": "Care at the end of life is compassionate, documented, and discussed with the patient where possible and the family always.",
     "exemplar": true,
     "text_hi": "जीवन के अंत में देखभाल करुणामय, प्रलेखित है, और जहां संभव हो मरीज के साथ और हमेशा परिवार के साथ चर्चा की जाती है।"
    },
    {
     "type": "h2",
     "text": "2. DNR recording",
     "text_hi": "2. DNR रिकॉर्डिंग"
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
     "text": "3. Support",
     "text_hi": "3. समर्थन"
    },
    {
     "type": "list",
     "items": [
      "Pain and symptom control.",
      "Family access without restriction.",
      "Privacy and dignity.",
      "Bereavement support and referral where needed."
     ],
     "exemplar": true,
     "items_hi": [
      "दर्द और लक्षण नियंत्रण।",
      "बिना किसी प्रतिबंध के परिवार की पहुंच।",
      "गोपनीयता और गरिमा।",
      "शोक समर्थन और जहां आवश्यक हो रेफरल।"
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: DNR decisions recorded and countersigned, family communication documented, dignity maintained on observation.",
     "text_hi": "साक्ष्य: DNR निर्णय दर्ज और प्रतिहस्ताक्षरित, पारिवारिक संचार दर्ज, अवलोकन पर गरिमा बनाए रखी गई।"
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
     "text": "1. Licensing",
     "text_hi": "1. लाइसेंसिंग"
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
     "text": "2. Storage",
     "text_hi": "2. भंडारण"
    },
    {
     "type": "list",
     "items": [
      "Temperature and humidity recorded daily.",
      "Expiry checked monthly; near-expiry stock separated.",
      "High-alert and look-alike medicines stored apart with distinct labels.",
      "Narcotics in double lock with a separate register."
     ],
     "exemplar": true,
     "items_hi": [
      "तापमान और आर्द्रता प्रतिदिन दर्ज की जाती है।",
      "मासिक रूप से समाप्ति की जांच की जाती है; समाप्ति के करीब स्टॉक को अलग किया जाता है।",
      "उच्च-चेतावनी और एक जैसी दिखने वाली दवाओं को अलग-अलग लेबल के साथ अलग रखा जाता है।",
      "नशीले पदार्थों को अलग रजिस्टर के साथ डबल लॉक में रखा जाता है।"
     ]
    },
    {
     "type": "h2",
     "text": "3. Dispensing",
     "text_hi": "3. वितरण"
    },
    {
     "type": "list",
     "items": [
      "Every prescription screened for legibility, dose, duplication and interaction.",
      "Issue recorded against the prescription.",
      "Discrepancies referred to the prescriber the same day."
     ],
     "exemplar": true,
     "items_hi": [
      "हर पर्चे की पठनीयता, खुराक, दोहराव और इंटरैक्शन के लिए जांच की जाती है।",
      "पर्चे के खिलाफ वितरण दर्ज किया जाता है।",
      "विसंगतियों को उसी दिन लिखने वाले को भेजा जाता है।"
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: licence, temperature log, expiry check, dispensing register reconciled to a sample day.",
     "text_hi": "साक्ष्य: लाइसेंस, तापमान लॉग, समाप्ति जांच, वितरण रजिस्टर का नमूना दिन के साथ मिलान।"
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
     "text": "1. Formulary",
     "text_hi": "1. फॉर्मुलरी"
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
     "text": "2. Governance",
     "text_hi": "2. शासन"
    },
    {
     "type": "p",
     "text": "The pharmacy and therapeutics committee reviews the formulary at least annually and records additions and deletions with reasons.",
     "exemplar": true,
     "text_hi": "फार्मेसी और चिकित्सा समिति कम से कम वार्षिक रूप से फॉर्मुलरी की समीक्षा करती है और कारणों के साथ जोड़ और हटाने को दर्ज करती है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: formulary approved and dated, stock list matching it, committee minutes recording changes.",
     "text_hi": "साक्ष्य: दिनांकित और अनुमोदित फॉर्मुलरी, इससे मेल खाने वाली स्टॉक सूची, परिवर्तनों को दर्ज करने वाले समिति के कार्यवृत्त।"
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
     "text": "1. List",
     "text_hi": "1. सूची"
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
     "text": "2. Controls",
     "text_hi": "2. नियंत्रण"
    },
    {
     "type": "list",
     "items": [
      "Stored separately with a distinguishing label.",
      "Independent double check at prescribing, dispensing and administration.",
      "Concentrated electrolytes removed from ward stock."
     ],
     "exemplar": true,
     "items_hi": [
      "अलग करने वाले लेबल के साथ अलग से रखा गया।",
      "लिखने, वितरित करने और प्रशासन में स्वतंत्र डबल चेक।",
      "वार्ड स्टॉक से केंद्रित इलेक्ट्रोलाइट्स हटा दिए गए।"
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: list displayed at the point of use, double-check signatures on records, storage observed.",
     "text_hi": "साक्ष्य: उपयोग के स्थान पर प्रदर्शित सूची, रिकॉर्ड पर हस्ताक्षर की दोहरी जाँच, भंडारण का अवलोकन।"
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
     "text": "1. Report",
     "text_hi": "1. रिपोर्ट"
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
     "text": "2. Review",
     "text_hi": "2. समीक्षा"
    },
    {
     "type": "p",
     "text": "Every report is reviewed at the pharmacy and therapeutics committee and a CAPA raised where the error could recur.",
     "exemplar": true,
     "text_hi": "प्रत्येक रिपोर्ट की फार्मेसी और थेराप्यूटिक्स समिति द्वारा समीक्षा की जाती है और जहाँ त्रुटि दोबारा हो सकती है, वहाँ CAPA उठाया जाता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: register with entries traced to CAPA, reviewed at the stated frequency.",
     "text_hi": "साक्ष्य: CAPA से जुड़ी प्रविष्टियों वाला रजिस्टर, निर्धारित आवृत्ति पर समीक्षा की गई।"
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
     "text": "1. Near-expiry review",
     "text_hi": "1. एक्सपायरी के करीब की समीक्षा"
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
     "text": "2. Destruction",
     "text_hi": "2. विनाश"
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
     "text": "Evidence: no expired stock on dispensing shelves, destruction register signed by two persons.",
     "text_hi": "साक्ष्य: डिस्पेंसिंग शेल्फ पर कोई एक्सपायर्ड स्टॉक नहीं, विनाश रजिस्टर पर दो व्यक्तियों के हस्ताक्षर।"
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
     "text": "Evidence: charter displayed and translated, staff able to explain it, patient able to state two rights.",
     "text_hi": "साक्ष्य: चार्ट प्रदर्शित और अनुवादित, कर्मचारी इसे समझाने में सक्षम, रोगी दो अधिकारों को बताने में सक्षम।"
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
     "text": "Evidence: register current, one complaint traced end to end, closure within target.",
     "text_hi": "साक्ष्य: रजिस्टर अप-टू-डेट, एक शिकायत की शुरू से अंत तक जाँच, लक्ष्य के भीतर समाधान।"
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
     "text": "1. What is taught",
     "text_hi": "1. क्या पढ़ाया जाता है"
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
     "exemplar": true,
     "items_hi": [
      "स्थिति और उसका अपेक्षित कोर्स।",
      "दवा: क्या, क्यों, कैसे, और खुराक छूट जाने पर क्या करें।",
      "चेतावनी के संकेत जिनके लिए तत्काल लौटने की आवश्यकता है।",
      "घर पर संक्रमण की रोकथाम।",
      "फॉलो-अप और कहाँ जाना है।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Record",
     "text_hi": "2. रिकॉर्ड"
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
     "text": "Evidence: education recorded in case notes, teach-back documented, patient able to repeat warning signs.",
     "text_hi": "साक्ष्य: केस नोट्स में शिक्षा दर्ज, टीच-बैक प्रलेखित, रोगी चेतावनी के संकेतों को दोहराने में सक्षम।"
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
     "text": "1. Programme",
     "text_hi": "1. कार्यक्रम"
    },
    {
     "type": "p",
     "text": "A coordinated programme led by the infection control committee with a designated officer and nurse, reporting to the quality committee.",
     "exemplar": true,
     "text_hi": "संक्रमण नियंत्रण समिति के नेतृत्व में एक समन्वित कार्यक्रम, जिसमें एक नामित अधिकारी और नर्स हो, जो गुणवत्ता समिति को रिपोर्ट करे।"
    },
    {
     "type": "h2",
     "text": "2. Committee",
     "text_hi": "2. समिति"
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
     "text": "3. Standard precautions",
     "text_hi": "3. मानक सावधानियाँ"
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
     "exemplar": true,
     "items_hi": [
      "पाँच पलों पर हाथ की स्वच्छता।",
      "कार्य के अनुसार व्यक्तिगत सुरक्षा उपकरण।",
      "स्रोत पर सुरक्षित शार्प्स हैंडलिंग और निपटान।",
      "रोगियों के बीच सफाई और कीटाणुशोधन।",
      "स्पिल किट के साथ स्पिल प्रबंधन।"
     ]
    },
    {
     "type": "h2",
     "text": "4. Surveillance",
     "text_hi": "4. निगरानी"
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
     "text": "Evidence: committee minutes, three months of surveillance data, hand hygiene observation sheets.",
     "text_hi": "साक्ष्य: समिति की कार्यवाही, तीन महीने का निगरानी डेटा, हाथ की स्वच्छता अवलोकन शीट।"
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
     "text": "1. Five moments",
     "text_hi": "1. पाँच पल"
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
     "exemplar": true,
     "items_hi": [
      "रोगी को छूने से पहले।",
      "स्वच्छ या एसेप्टिक प्रक्रिया से पहले।",
      "शरीर के तरल पदार्थ के संपर्क के जोखिम के बाद।",
      "रोगी को छूने के बाद।",
      "रोगी के परिवेश को छूने के बाद।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Observation",
     "text_hi": "2. अवलोकन"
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
     "text": "Evidence: quarterly observation sheets, compliance reported and acted on.",
     "text_hi": "साक्ष्य: तिमाही अवलोकन शीट, अनुपालन की रिपोर्ट और कार्रवाई की गई।"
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
     "text": "1. Authorisation",
     "text_hi": "1. प्राधिकरण"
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
     "text": "2. Segregation",
     "text_hi": "2. अलगाव"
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
     "text": "3. Register",
     "text_hi": "3. रजिस्टर"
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
     "text": "Evidence: authorisation, register reconciled to facility receipts, staff trained this year.",
     "text_hi": "साक्ष्य: प्राधिकरण, सुविधा प्राप्तियों के साथ मेल खाता रजिस्टर, इस वर्ष प्रशिक्षित कर्मचारी।"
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
     "text": "1. Cycle record",
     "text_hi": "1. साइकिल रिकॉर्ड"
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
     "text": "2. Biological indicator",
     "text_hi": "2. जैविक संकेतक"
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
     "text": "3. Release rule",
     "text_hi": "3. रिलीज नियम"
    },
    {
     "type": "p",
     "text": "No load leaves CSSD until both indicators pass, or the recall procedure has been followed and documented.",
     "exemplar": true,
     "text_hi": "जब तक दोनों संकेतक पास नहीं हो जाते, या रिकॉल प्रक्रिया का पालन और दस्तावेजीकरण नहीं हो जाता, तब तक CSSD से कोई लोड बाहर नहीं जाता।"
    },
    {
     "type": "evidence",
     "text": "Evidence: cycle records for a month, indicator results, recall procedure documented.",
     "text_hi": "साक्ष्य: एक महीने के साइकिल रिकॉर्ड, संकेतक परिणाम, रिकॉल प्रक्रिया प्रलेखित।"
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
     "text": "1. Policy",
     "text_hi": "1. नीति"
    },
    {
     "type": "list",
     "items": [
      "Restricted antibiotics require approval from the designated authority.",
      "Prophylaxis is limited to the stated duration.",
      "Culture before starting, where clinically possible.",
      "Use is reviewed monthly and reported."
     ],
     "exemplar": true,
     "items_hi": [
      "प्रतिबंधित एंटीबायोटिक दवाओं के लिए नामित प्राधिकरण से अनुमोदन आवश्यक है।",
      "प्रोफिलैक्सिस निर्धारित अवधि तक सीमित है।",
      "जहाँ चिकित्सकीय रूप से संभव हो, शुरू करने से पहले कल्चर।",
      "उपयोग की मासिक समीक्षा की जाती है और रिपोर्ट की जाती है।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Monitoring",
     "text_hi": "2. निगरानी"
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
     "text": "Evidence: approval log, monthly use report, action where compliance is below target.",
     "text_hi": "साक्ष्य: अनुमोदन लॉग, मासिक उपयोग रिपोर्ट, जहाँ अनुपालन लक्ष्य से नीचे है वहाँ कार्रवाई।"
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
     "text": "1. Purpose",
     "text_hi": "1. उद्देश्य"
    },
    {
     "type": "p",
     "text": "This manual sets out how {hospital_name} organises quality and patient safety, names who is accountable for each system, and points to the document that describes it.",
     "exemplar": true,
     "text_hi": "यह मैनुअल निर्धारित करता है कि {hospital_name} गुणवत्ता और रोगी सुरक्षा का प्रबंधन कैसे करता है, प्रत्येक प्रणाली के लिए कौन जवाबदेह है यह बताता है, और उस दस्तावेज़ की ओर इशारा करता है जो इसका वर्णन करता है।"
    },
    {
     "type": "h2",
     "text": "2. Committees",
     "text_hi": "2. समितियाँ"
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
     "text": "3. Indicators",
     "text_hi": "3. संकेतक"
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
     "text": "4. Document control",
     "text_hi": "4. दस्तावेज़ नियंत्रण"
    },
    {
     "type": "p",
     "text": "Every controlled document carries an identifier, version, issue and review date, and appears in the master document list.",
     "exemplar": true,
     "text_hi": "प्रत्येक नियंत्रित दस्तावेज़ में एक पहचानकर्ता, संस्करण, जारी करने और समीक्षा की तिथि होती है, और यह मास्टर दस्तावेज़ सूची में दिखाई देता है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: signed quality policy displayed, committee files current, three months of indicator data, master document list.",
     "text_hi": "साक्ष्य: हस्ताक्षरित गुणवत्ता नीति प्रदर्शित, समिति की फाइलें अप-टू-डेट, तीन महीने का संकेतक डेटा, मास्टर दस्तावेज़ सूची।"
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
     "text": "1. Report",
     "text_hi": "1. रिपोर्ट"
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
     "text": "2. Follow-up",
     "text_hi": "2. फॉलो-अप"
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
     "text": "Evidence: register with every entry traced to a CAPA and closure, reviewed at the quality committee.",
     "text_hi": "साक्ष्य: रजिस्टर जिसमें प्रत्येक प्रविष्टि CAPA और समाधान से जुड़ी है, गुणवत्ता समिति द्वारा समीक्षा की गई।"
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
     "text": "1. Problem",
     "text_hi": "1. समस्या"
    },
    {
     "type": "p",
     "text": "State the problem in one paragraph with the data that shows it is a problem.",
     "exemplar": true,
     "text_hi": "समस्या को एक पैराग्राफ में बताएं, साथ में वह डेटा भी दें जो यह दर्शाता है कि यह एक समस्या है।"
    },
    {
     "type": "h2",
     "text": "2. Root cause",
     "text_hi": "2. मूल कारण"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Action plan",
     "text_hi": "3. कार्य योजना"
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
     "text": "4. Effectiveness",
     "text_hi": "4. प्रभावशीलता"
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
     "text": "Evidence: at least one CAPA closed with an effectiveness check recorded after the action.",
     "text_hi": "साक्ष्य: कम से कम एक CAPA को प्रभावशीलता जाँच के साथ बंद किया गया, जो कार्रवाई के बाद दर्ज की गई।"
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
     "text": "1. Event",
     "text_hi": "1. घटना"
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
     "text": "2. Timeline",
     "text_hi": "2. समयरेखा"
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
     "text": "3. Contributing factors",
     "text_hi": "3. योगदान देने वाले कारक"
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
     "text": "4. Findings and actions",
     "text_hi": "4. निष्कर्ष और कार्रवाई"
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
     "text": "Evidence: RCA for every sentinel event, completed within the stated time, actions tracked to closure.",
     "text_hi": "साक्ष्य: प्रत्येक सेंटिनल घटना के लिए RCA, निर्धारित समय के भीतर पूरा हुआ, कार्रवाई को समाधान तक ट्रैक किया गया।"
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
     "text": "1. Plan",
     "text_hi": "1. योजना"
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
     "text": "2. Findings",
     "text_hi": "2. निष्कर्ष"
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
     "text": "Evidence: plan for the year, one completed audit per quarter, previous findings closed.",
     "text_hi": "साक्ष्य: वर्ष के लिए योजना, प्रति तिमाही एक पूरा किया गया ऑडिट, पिछले निष्कर्षों का समाधान।"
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
     "text": "1. Indicators",
     "text_hi": "1. संकेतक"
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
     "text": "2. Analysis",
     "text_hi": "2. विश्लेषण"
    },
    {
     "type": "p",
     "text": "Where a target is missed for two consecutive months, the reason and the action are recorded against the indicator.",
     "exemplar": true,
     "text_hi": "जहाँ लगातार दो महीनों तक लक्ष्य छूट जाता है, वहाँ संकेतक के विरुद्ध कारण और कार्रवाई दर्ज की जाती है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: twelve months of data, variance explained, action recorded where missed.",
     "text_hi": "साक्ष्य: बारह महीने का डेटा, विचलन का स्पष्टीकरण, जहाँ चूक हुई वहाँ कार्रवाई दर्ज।"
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
     "text": "1. Criteria",
     "text_hi": "1. मानदंड"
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
     "text": "2. Sample and results",
     "text_hi": "2. नमूना और परिणाम"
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
     "text": "3. Action and re-audit",
     "text_hi": "3. कार्रवाई और पुनः ऑडिट"
    },
    {
     "type": "p",
     "text": "Record the change made, the owner, and the date of the re-audit that will show whether it worked.",
     "exemplar": true,
     "text_hi": "किए गए बदलाव, मालिक, और पुनः ऑडिट की तारीख दर्ज करें जो यह दिखाएगा कि यह काम कर गया या नहीं।"
    },
    {
     "type": "evidence",
     "text": "Evidence: at least two clinical audits in the year, with a re-audit showing improvement.",
     "text_hi": "साक्ष्य: वर्ष में कम से कम दो नैदानिक ऑडिट, जिसमें पुनः ऑडिट सुधार दिखाता है।"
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
     "text": "1. Definition",
     "text_hi": "1. परिभाषा"
    },
    {
     "type": "p",
     "text": "An unexpected event involving death or serious harm, not related to the natural course of the patient's illness.",
     "exemplar": true,
     "text_hi": "एक अप्रत्याशित घटना जिसमें मृत्यु या गंभीर नुकसान शामिल हो, जो रोगी की बीमारी के प्राकृतिक कोर्स से संबंधित न हो।"
    },
    {
     "type": "h2",
     "text": "2. Response",
     "text_hi": "2. प्रतिक्रिया"
    },
    {
     "type": "list",
     "items": [
      "Immediate care of the patient and disclosure to the family.",
      "Notification to the head of institution within the stated time.",
      "Root cause analysis within the stated time.",
      "Actions tracked to closure and reported to the committee."
     ],
     "exemplar": true,
     "items_hi": [
      "रोगी की तत्काल देखभाल और परिवार को सूचित करना।",
      "निर्धारित समय के भीतर संस्थान के प्रमुख को अधिसूचना।",
      "निर्धारित समय के भीतर मूल कारण विश्लेषण।",
      "कार्रवाई को समाधान तक ट्रैक किया गया और समिति को रिपोर्ट की गई।"
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: sentinel event register, RCA for each, disclosure documented, actions closed.",
     "text_hi": "साक्ष्य: सेंटिनल इवेंट रजिस्टर, प्रत्येक के लिए RCA, प्रकटीकरण प्रलेखित, कार्रवाई बंद।"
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
     "text": "1. Organogram",
     "text_hi": "1. ऑर्गनाग्राम"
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
     "text": "2. Committees",
     "text_hi": "2. समितियाँ"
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
     "text": "3. Constitution order",
     "text_hi": "3. संविधान आदेश"
    },
    {
     "type": "p",
     "text": "Constituted by order of the {superintendent_desig}, {hospital_name}, for a period of two years, with the terms of reference attached.",
     "exemplar": true,
     "text_hi": "{superintendent_desig}, {hospital_name} के आदेश द्वारा दो साल की अवधि के लिए गठित, संदर्भ की शर्तों के साथ संलग्न।"
    },
    {
     "type": "evidence",
     "text": "Evidence: signed organogram, constitution orders, minutes at the stated frequency.",
     "text_hi": "साक्ष्य: हस्ताक्षरित ऑर्गनाग्राम, संविधान आदेश, निर्धारित आवृत्ति पर कार्यवृत्त।"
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
     "text": "1. Attendance",
     "text_hi": "1. उपस्थिति"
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
     "text": "2. Decisions",
     "text_hi": "2. निर्णय"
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
     "text": "Evidence: minutes for the last four quarters, decisions traced to completion.",
     "text_hi": "साक्ष्य: पिछले चार तिमाहियों के लिए कार्यवृत्त, निर्णयों को पूरा होने तक ट्रेस किया गया।"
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
     "text": "1. Register",
     "text_hi": "1. रजिस्टर"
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
     "text": "2. Discipline",
     "text_hi": "2. अनुशासन"
    },
    {
     "type": "p",
     "text": "Applications are filed at least ninety days before expiry and the filing is confirmed in writing to the head of the institution.",
     "exemplar": true,
     "text_hi": "आवेदन समाप्त होने से कम से कम नब्बे दिन पहले दायर किए जाते हैं और फाइलिंग की पुष्टि संस्थान के प्रमुख को लिखित रूप में की जाती है।"
    },
    {
     "type": "evidence",
     "text": "Evidence: originals on site, none expired, renewals filed inside the lead time.",
     "text_hi": "साक्ष्य: साइट पर मूल प्रतियां, कोई समाप्त नहीं, नवीनीकरण लीड टाइम के भीतर दायर।"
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
     "text": "1. Environmental",
     "text_hi": "1. पर्यावरणीय"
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
     "text": "2. Social",
     "text_hi": "2. सामाजिक"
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
     "text": "3. Governance",
     "text_hi": "3. शासन"
    },
    {
     "type": "p",
     "text": "Board or management review of the above at least annually, with minutes.",
     "exemplar": true,
     "text_hi": "बोर्ड या प्रबंधन द्वारा उपरोक्त की कम से कम वार्षिक समीक्षा, कार्यवृत्त के साथ।"
    },
    {
     "type": "evidence",
     "text": "Evidence: baseline measured, targets set, annual review minuted.",
     "text_hi": "साक्ष्य: बेसलाइन मापी गई, लक्ष्य निर्धारित, वार्षिक समीक्षा कार्यवृत्त।"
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
     "text": "1. Prevention",
     "text_hi": "1. रोकथाम"
    },
    {
     "type": "list",
     "items": [
      "Corridors and staircases kept clear.",
      "Fire exits unlocked and signed.",
      "Electrical load controlled, no daisy chains.",
      "No smoking; oxygen areas marked."
     ],
     "exemplar": true,
     "items_hi": [
      "कॉरिडोर और सीढ़ियां साफ रखी गई हैं।",
      "फायर एग्जिट अनलॉक और साइन किए गए हैं।",
      "इलेक्ट्रिकल लोड नियंत्रित, कोई डेज़ी चेन नहीं।",
      "धूम्रपान नहीं; ऑक्सीजन क्षेत्र चिह्नित।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Equipment",
     "text_hi": "2. उपकरण"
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
     "text": "3. Drills",
     "text_hi": "3. ड्रिल"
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
     "text": "Evidence: fire NOC, equipment records, two drills in the year with observations acted on.",
     "text_hi": "साक्ष्य: फायर NOC, उपकरण रिकॉर्ड, वर्ष में दो ड्रिल अवलोकन पर कार्रवाई के साथ।"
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
     "text": "1. Register",
     "text_hi": "1. रजिस्टर"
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
     "text": "2. Breakdown",
     "text_hi": "2. ब्रेकडाउन"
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
     "text": "Evidence: register complete, nothing in use past its calibration date, breakdowns closed.",
     "text_hi": "साक्ष्य: रजिस्टर पूरा, कैलिब्रेशन तिथि के बाद उपयोग में कुछ नहीं, ब्रेकडाउन बंद।"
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
     "text": "1. Power",
     "text_hi": "1. बिजली"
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
     "text": "2. Water",
     "text_hi": "2. पानी"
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
     "text": "Evidence: generator load test, water reports, corrective action where out of range.",
     "text_hi": "साक्ष्य: जनरेटर लोड टेस्ट, पानी की रिपोर्ट, रेंज से बाहर होने पर सुधारात्मक कार्रवाई।"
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
     "text": "1. Access",
     "text_hi": "1. पहुंच"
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
     "text": "2. Incidents",
     "text_hi": "2. घटनाएं"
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
     "text": "Evidence: access control observed, security register current, incidents reviewed.",
     "text_hi": "साक्ष्य: एक्सेस कंट्रोल देखा गया, सुरक्षा रजिस्टर वर्तमान, घटनाओं की समीक्षा की गई।"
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
     "text": "1. Hazard identification",
     "text_hi": "1. खतरे की पहचान"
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
     "text": "2. Command structure",
     "text_hi": "2. कमांड संरचना"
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
     "text": "3. Drill",
     "text_hi": "3. ड्रिल"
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
     "text": "Evidence: plan approved, contact list current, one drill in the year with lessons recorded.",
     "text_hi": "साक्ष्य: योजना स्वीकृत, संपर्क सूची वर्तमान, वर्ष में एक ड्रिल पाठ रिकॉर्ड किए गए।"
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
     "text": "1. Verification",
     "text_hi": "1. सत्यापन"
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
     "text": "2. Privileges",
     "text_hi": "2. विशेषाधिकार"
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
     "text": "3. Renewal",
     "text_hi": "3. नवीनीकरण"
    },
    {
     "type": "p",
     "text": "Privileges are reviewed annually and immediately after any adverse event or lapse in registration.",
     "exemplar": true,
     "text_hi": "विशेषाधिकारों की वार्षिक समीक्षा की जाती है और किसी भी प्रतिकूल घटना या पंजीकरण में चूक के तुरंत बाद।"
    },
    {
     "type": "evidence",
     "text": "Evidence: file for every clinician, registration current, privileges signed by the head of institution.",
     "text_hi": "साक्ष्य: प्रत्येक चिकित्सक के लिए फ़ाइल, पंजीकरण वर्तमान, संस्थान के प्रमुख द्वारा विशेषाधिकारों पर हस्ताक्षर।"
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
     "text": "1. Job description",
     "text_hi": "1. जॉब डिस्क्रिप्शन"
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
     "text": "2. Induction checklist",
     "text_hi": "2. इंडक्शन चेकलिस्ट"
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
     "text": "Evidence: job description signed by the employee, induction checklist complete before independent practice.",
     "text_hi": "साक्ष्य: कर्मचारी द्वारा जॉब डिस्क्रिप्शन पर हस्ताक्षर, स्वतंत्र अभ्यास से पहले इंडक्शन चेकलिस्ट पूरी।"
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
     "text": "1. Calendar",
     "text_hi": "1. कैलेंडर"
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
     "text": "2. Attendance",
     "text_hi": "2. उपस्थिति"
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
     "text": "3. Effectiveness",
     "text_hi": "3. प्रभावशीलता"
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
     "text": "Evidence: calendar for the year, attendance sheets, pre and post scores, one effectiveness evaluation.",
     "text_hi": "साक्ष्य: वर्ष के लिए कैलेंडर, उपस्थिति पत्रक, पूर्व और बाद के स्कोर, एक प्रभावशीलता मूल्यांकन।"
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
     "text": "1. Employee",
     "text_hi": "1. कर्मचारी"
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
     "text": "2. Assessment",
     "text_hi": "2. मूल्यांकन"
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
     "text": "3. Development plan",
     "text_hi": "3. विकास योजना"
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
     "text": "Evidence: appraisal for every employee for the last year, signed by both.",
     "text_hi": "साक्ष्य: पिछले वर्ष के लिए प्रत्येक कर्मचारी के लिए मूल्यांकन, दोनों द्वारा हस्ताक्षरित।"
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
     "text": "1. Pre-employment",
     "text_hi": "1. पूर्व-रोजगार"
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
     "text": "2. Post-exposure",
     "text_hi": "2. पोस्ट-एक्सपोज़र"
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
     "text": "Evidence: health records for all clinical staff, immunisation current, post-exposure follow-up completed.",
     "text_hi": "साक्ष्य: सभी नैदानिक कर्मचारियों के लिए स्वास्थ्य रिकॉर्ड, टीकाकरण वर्तमान, पोस्ट-एक्सपोज़र फॉलो-अप पूरा।"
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
     "text": "1. Roster",
     "text_hi": "1. रोस्टर"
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
     "text": "2. Handover",
     "text_hi": "2. हैंडओवर"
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
     "text": "Evidence: roster displayed, handover recorded each shift, staffing matches the plan.",
     "text_hi": "साक्ष्य: रोस्टर प्रदर्शित, प्रत्येक शिफ्ट में हैंडओवर रिकॉर्ड किया गया, स्टाफिंग योजना से मेल खाती है।"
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
     "text": "1. Content",
     "text_hi": "1. सामग्री"
    },
    {
     "type": "p",
     "text": "Every record contains identification, assessment, plan, progress notes, investigations, consent and the discharge summary.",
     "exemplar": true,
     "text_hi": "प्रत्येक रिकॉर्ड में पहचान, मूल्यांकन, योजना, प्रगति नोट्स, जांच, सहमति और डिस्चार्ज सारांश शामिल है।"
    },
    {
     "type": "h2",
     "text": "2. Filing",
     "text_hi": "2. फाइलिंग"
    },
    {
     "type": "list",
     "items": [
      "Filed within the stated time of discharge.",
      "Assembled in the standard order and checked against the deficiency list.",
      "Deficiencies returned to the department with a target date."
     ],
     "exemplar": true,
     "items_hi": [
      "डिस्चार्ज के बताए गए समय के भीतर दायर।",
      "मानक क्रम में इकट्ठा और कमी सूची के खिलाफ जांच की गई।",
      "कमी को लक्ष्य तिथि के साथ विभाग को लौटाया गया।"
     ]
    },
    {
     "type": "h2",
     "text": "3. Access",
     "text_hi": "3. पहुंच"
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
     "text": "4. Retention",
     "text_hi": "4. प्रतिधारण"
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
     "text": "Evidence: filing backlog within target, access log, retention schedule approved, destruction register.",
     "text_hi": "साक्ष्य: लक्ष्य के भीतर फाइलिंग बैकलॉग, एक्सेस लॉग, प्रतिधारण अनुसूची स्वीकृत, विनाश रजिस्टर।"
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
     "text": "1. Controls",
     "text_hi": "1. नियंत्रण"
    },
    {
     "type": "list",
     "items": [
      "Role-based access to records, reviewed annually.",
      "Passwords not shared; screens locked when unattended.",
      "Paper records stored in a locked room with a signing-out register.",
      "Backups tested for restore."
     ],
     "exemplar": true,
     "items_hi": [
      "रिकॉर्ड तक भूमिका-आधारित पहुंच, वार्षिक समीक्षा।",
      "पासवर्ड साझा नहीं किए गए; अनुपस्थित होने पर स्क्रीन लॉक।",
      "पेपर रिकॉर्ड साइन-आउट रजिस्टर के साथ लॉक कमरे में संग्रहीत।",
      "रीस्टोर के लिए बैकअप का परीक्षण किया गया।"
     ]
    },
    {
     "type": "h2",
     "text": "2. Breach",
     "text_hi": "2. उल्लंघन"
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
     "text": "Evidence: access list current, signing-out register used, one restore tested, breaches documented.",
     "text_hi": "साक्ष्य: एक्सेस सूची वर्तमान, साइनिंग-आउट रजिस्टर का उपयोग, एक रीस्टोर का परीक्षण किया गया, उल्लंघन प्रलेखित।"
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
     "text": "1. Sample",
     "text_hi": "1. नमूना"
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
     "text": "2. Checklist",
     "text_hi": "2. चेकलिस्ट"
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
     "text": "3. Score",
     "text_hi": "3. स्कोर"
    },
    {
     "type": "p",
     "text": "Record the percentage complete, the commonest deficiency and the action taken with the department.",
     "exemplar": true,
     "text_hi": "पूर्ण प्रतिशत, सबसे आम कमी और विभाग के साथ की गई कार्रवाई रिकॉर्ड करें।"
    },
    {
     "type": "evidence",
     "text": "Evidence: monthly audits for a quarter, scores trending, deficiencies fed back.",
     "text_hi": "साक्ष्य: एक तिमाही के लिए मासिक ऑडिट, स्कोर ट्रेंडिंग, कमियां फीडबैक।"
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
