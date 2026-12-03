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
     "text_hi": "1. सेवाओं का दायरा",
     "text_mr": "1. सेवांची व्याप्ती",
     "text_gu": "1. સેવાઓનો વ્યાપ"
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
     "text_hi": "2. भर्ती के मानदंड",
     "text_mr": "2. प्रवेशाचे निकष",
     "text_gu": "2. પ્રવેશના માપદંડો"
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
     ],
     "items_mr": [
      "ज्या रुग्णांच्या गरजा ठरवलेल्या व्याप्तीमध्ये येतात, त्यांना दाखल करून घेतले जाते.",
      "व्याप्तीच्या बाहेर असलेल्या रुग्णांना प्रथम उपचार दिले जातात आणि रेफरल फॉर्म वापरून त्यांना इतरत्र पाठवले जाते.",
      "रुग्णालयात नोंदणीकृत असलेल्या डॉक्टरद्वारे प्रवेशाचा निर्णय घेतला जातो आणि त्याचे कारण नोंदवले जाते."
     ],
     "items_gu": [
      "જે દર્દીઓની જરૂરિયાતો નક્કી કરેલા વ્યાપમાં આવે છે તેમને દાખલ કરવામાં આવે છે.",
      "વ્યાપની બહારના દર્દીઓને પ્રાથમિક સારવાર આપવામાં આવે છે અને રેફરલ ફોર્મનો ઉપયોગ કરીને તેમને અન્ય જગ્યાએ મોકલવામાં આવે છે.",
      "પ્રવેશનો નિર્ણય હોસ્પિટલમાં નોંધાયેલા ડૉક્ટર દ્વારા લેવામાં આવે છે અને કારણ સાથે નોંધવામાં આવે છે."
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
     "text": "The scope of services is displayed at the registration desk and on the hospital website.",
     "exemplar": true,
     "text_hi": "सेवाओं के दायरे को पंजीकरण डेस्क और अस्पताल की वेबसाइट पर प्रदर्शित किया जाता है।",
     "text_mr": "सेवांची व्याप्ती नोंदणी डेस्कवर आणि रुग्णालयाच्या वेबसाइटवर प्रदर्शित केली जाते.",
     "text_gu": "સેવાઓનો વ્યાપ રજિસ્ટ્રેશન ડેસ્ક પર અને હોસ્પિટલની વેબસાઇટ પર દર્શાવવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: displayed scope, admission register with reasons recorded, referral forms for out-of-scope patients.",
     "text_hi": "साक्ष्य: प्रदर्शित दायरा, कारण दर्ज किए गए भर्ती रजिस्टर, दायरे से बाहर के मरीजों के लिए रेफरल फॉर्म।",
     "text_mr": "पुरावा: प्रदर्शित केलेली व्याप्ती, कारणे नोंदवलेली प्रवेश नोंदवही, व्याप्तीबाहेरील रुग्णांसाठीचे रेफरल फॉर्म.",
     "text_gu": "પુરાવા: દર્શાવેલ વ્યાપ, કારણ સાથે નોંધાયેલ પ્રવેશ રજિસ્ટર, વ્યાપની બહારના દર્દીઓ માટે રેફરલ ફોર્મ."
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
     "text_hi": "1. समय-सीमा",
     "text_mr": "1. कालमर्यादा",
     "text_gu": "1. સમયમર્યાદા"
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
     "text_hi": "2. मूल्यांकन की सामग्री",
     "text_mr": "2. मूल्यांकनाचा आशय",
     "text_gu": "2. આકારણીની સામગ્રી"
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
     ],
     "items_mr": [
      "मुख्य तक्रार आणि वैद्यकीय इतिहास.",
      "व्हिटल्ससह शारीरिक तपासणी.",
      "पोषणविषयक तपासणी.",
      "वेदनांचे मूल्यांकन.",
      "धोक्याचे मूल्यांकन: पडणे, प्रेशर अल्सर, संसर्ग.",
      "मनोसामाजिक आणि, जिथे लागू असेल तिथे, आध्यात्मिक गरजा.",
      "कार्यात्मक स्थिती."
     ],
     "items_gu": [
      "રજૂ થતી ફરિયાદ અને ઇતિહાસ.",
      "વાઇટલ્સ સાથે શારીરિક તપાસ.",
      "પોષણ સંબંધિત તપાસ.",
      "પીડાની આકારણી.",
      "જોખમનું મૂલ્યાંકન: પડવું, પ્રેશર અલ્સર, ચેપ.",
      "મનોસામાજિક અને, જ્યાં સંબંધિત હોય ત્યાં, આધ્યાત્મિક જરૂરિયાતો.",
      "કાર્યાત્મક સ્થિતિ."
     ]
    },
    {
     "type": "h2",
     "text": "3. Who may assess",
     "text_hi": "3. मूल्यांकन कौन कर सकता है",
     "text_mr": "3. मूल्यांकन कोण करू शकते",
     "text_gu": "3. કોણ આકારણી કરી શકે"
    },
    {
     "type": "p",
     "text": "Assessment is done by a doctor credentialed for the service, supported by nursing assessment on arrival.",
     "exemplar": true,
     "text_hi": "मूल्यांकन सेवा के लिए अधिकृत डॉक्टर द्वारा किया जाता है, जिसे पहुंचने पर नर्सिंग मूल्यांकन का समर्थन प्राप्त होता है।",
     "text_mr": "सेवेसाठी अधिकृत असलेल्या डॉक्टरद्वारे मूल्यांकन केले जाते, ज्याला रुग्णाच्या आगमनानंतर नर्सिंग मूल्यांकनाची मदत मिळते.",
     "text_gu": "આકારણી સેવા માટે અધિકૃત ડૉક્ટર દ્વારા કરવામાં આવે છે, જેને આગમન પર નર્સિંગ આકારણીનો ટેકો મળે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: case records showing initial assessment within the stated time and re-assessment at the stated frequency.",
     "text_hi": "साक्ष्य: बताए गए समय के भीतर प्रारंभिक मूल्यांकन और बताई गई आवृत्ति पर पुनर्मूल्यांकन दिखाने वाले केस रिकॉर्ड।",
     "text_mr": "पुरावा: सांगितलेल्या वेळेत झालेले सुरुवातीचे मूल्यांकन आणि सांगितलेल्या वारंवारतेनुसार झालेले पुनर्मूल्यांकन दर्शवणाऱ्या केस रेकॉर्ड्स.",
     "text_gu": "પુરાવા: જણાવેલ સમયમર્યાદામાં પ્રારંભિક આકારણી અને જણાવેલ આવર્તન પર પુનઃઆકારણી દર્શાવતા કેસ રેકોર્ડ્સ."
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
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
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
     ],
     "items_mr": [
      "उपचार करणाऱ्या डॉक्टरने रुग्णाला रुग्णालयाच्या व्याप्तीबाहेरच्या काळजीची आवश्यकता असल्याचे ठरवले.",
      "स्वीकारणाऱ्या सुविधेशी संपर्क साधला जातो आणि स्वीकृती नोंदवली जाते.",
      "एक क्लिनिकल सारांश तयार करून रुग्णासोबत पाठवला जातो.",
      "हस्तांतरणासाठी, प्रशिक्षित कर्मचाऱ्यांसोबत रुग्णाला नेले जाते आणि वाटेत त्यांच्यावर लक्ष ठेवले जाते."
     ],
     "items_gu": [
      "સારવાર કરનાર ડૉક્ટર નક્કી કરે છે કે દર્દીને હોસ્પિટલના વ્યાપની બહારની સંભાળની જરૂર છે.",
      "મેળવનાર સુવિધાનો સંપર્ક કરવામાં આવે છે અને સ્વીકૃતિ નોંધવામાં આવે છે.",
      "ક્લિનિકલ સારાંશ પૂર્ણ કરવામાં આવે છે અને દર્દી સાથે મોકલવામાં આવે છે.",
      "ટ્રાન્સફર માટે, દર્દીની સાથે પ્રશિક્ષિત સ્ટાફ હોય છે અને રસ્તામાં દેખરેખ રાખવામાં આવે છે."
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
     "text_hi": "साक्ष्य: रेफरल रजिस्टर, पूरे किए गए फॉर्म, प्राप्त करने वाली सुविधा द्वारा स्वीकृति का दस्तावेजीकरण।",
     "text_mr": "पुरावा: रेफरल नोंदवही, भरलेले फॉर्म, स्वीकारणाऱ्या सुविधेने दिलेली लेखी स्वीकृती.",
     "text_gu": "પુરાવા: રેફરલ રજિસ્ટર, પૂર્ણ થયેલ ફોર્મ, મેળવનાર સુવિધા દ્વારા દસ્તાવેજીકૃત સ્વીકૃતિ."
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
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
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
     ],
     "items_mr": [
      "उपचार करणाऱ्या डॉक्टरद्वारे डिस्चार्जचा निर्णय घेतला जातो आणि तो नोंदवला जातो.",
      "सारांश ठरलेल्या वेळेत तयार केला जातो.",
      "औषधे, फॉलो-अप आणि धोक्याच्या लक्षणांबद्दल माहिती दिली जाते आणि ती नोंदवली जाते.",
      "रेकॉर्ड ठरलेल्या वेळेत वैद्यकीय रेकॉर्ड्स विभागापर्यंत पोहोचतो."
     ],
     "items_gu": [
      "રજા આપવાનો નિર્ણય સારવાર કરનાર ડૉક્ટર દ્વારા લેવામાં આવે છે અને નોંધવામાં આવે છે.",
      "જણાવેલ સમયમર્યાદામાં સારાંશ તૈયાર કરવામાં આવે છે.",
      "દવા, ફોલો-અપ અને ચેતવણીના સંકેતો સમજાવવામાં આવે છે અને દસ્તાવેજીકૃત કરવામાં આવે છે.",
      "રેકોર્ડ જણાવેલ સમયમર્યાદામાં મેડિકલ રેકોર્ડ્સ સુધી પહોંચે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Summary contents",
     "text_hi": "2. सारांश की सामग्री",
     "text_mr": "2. सारांशाचा आशय",
     "text_gu": "2. સારાંશની સામગ્રી"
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
     "text_hi": "साक्ष्य: पूरी और हस्ताक्षरित डिस्चार्ज सारांश; मरीज फॉलो-अप और चेतावनी के संकेतों को बताने में सक्षम है।",
     "text_mr": "पुरावा: स्वाक्षरी केलेले पूर्ण डिस्चार्ज सारांश; रुग्णाला फॉलो-अप आणि धोक्याची लक्षणे सांगता येणे.",
     "text_gu": "પુરાવા: રજાના સારાંશ સંપૂર્ણ અને સહી કરેલા; દર્દી ફોલો-અપ અને ચેતવણીના સંકેતો જણાવવા સક્ષમ છે."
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
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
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
     ],
     "items_mr": [
      "ओळख दोन ओळखचिन्हांसह नोंदवली जाते आणि एक युनिक हॉस्पिटल नंबर दिला जातो.",
      "रुग्णाला क्लिनिककडे निर्देशित केले जाते आणि रांगेचे पारदर्शकपणे व्यवस्थापन केले जाते.",
      "रुग्णाला तपासण्यापूर्वीच कन्सल्टेशन रेकॉर्ड उघडले जाते."
     ],
     "items_gu": [
      "ઓળખ બે ઓળખકર્તાઓ સાથે નોંધવામાં આવે છે અને એક અનોખો હોસ્પિટલ નંબર આપવામાં આવે છે.",
      "દર્દીને ક્લિનિકમાં મોકલવામાં આવે છે અને લાઇનમાં પારદર્શક રીતે વ્યવસ્થા કરવામાં આવે છે.",
      "દર્દીને જોતા પહેલા પરામર્શ રેકોર્ડ ખોલવામાં આવે છે."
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
     "text_hi": "साक्ष्य: पंजीकरण रजिस्टर, प्रतीक्षा समय मापा और रिपोर्ट किया गया।",
     "text_mr": "पुरावा: नोंदणी नोंदवही, मोजलेला आणि नोंदवलेला प्रतीक्षा वेळ.",
     "text_gu": "પુરાવા: રજિસ્ટ્રેશન રજિસ્ટર, રાહ જોવાનો સમય માપવામાં આવે છે અને અહેવાલ આપવામાં આવે છે."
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
     "text_hi": "1. नीति",
     "text_mr": "1. धोरण",
     "text_gu": "1. નીતિ"
    },
    {
     "type": "p",
     "text": "Care follows written protocols and is delivered to the same standard in out-patient, in-patient, day-care and procedure settings.",
     "exemplar": true,
     "text_hi": "देखभाल लिखित प्रोटोकॉल का पालन करती है और आउट-पेशेंट, इन-पेशेंट, डे-केयर और प्रक्रिया सेटिंग्स में समान मानक पर प्रदान की जाती है।",
     "text_mr": "काळजी लिखित प्रोटोकॉलनुसार दिली जाते आणि आउट-पेशंट, इन-पेशंट, डे-केअर आणि प्रोसिजर सेटिंग्जमध्ये एकाच दर्जाची दिली जाते.",
     "text_gu": "સંભાળ લેખિત પ્રોટોકોલને અનુસરે છે અને આઉટ-પેશન્ટ, ઇન-પેશન્ટ, ડે-કેર અને પ્રક્રિયા સેટિંગ્સમાં સમાન ધોરણ પર પૂરી પાડવામાં આવે છે."
    },
    {
     "type": "h2",
     "text": "2. Protocols in force",
     "text_hi": "2. लागू प्रोटोकॉल",
     "text_mr": "2. लागू असलेले प्रोटोकॉल",
     "text_gu": "2. અમલમાં રહેલા પ્રોટોકોલ"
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
     "text_hi": "3. मरीज की पहचान",
     "text_mr": "3. रुग्णाची ओळख",
     "text_gu": "3. દર્દીની ઓળખ"
    },
    {
     "type": "p",
     "text": "Two identifiers are used before every procedure, every medication and every sample.",
     "exemplar": true,
     "text_hi": "हर प्रक्रिया, हर दवा और हर नमूने से पहले दो पहचानकर्ताओं का उपयोग किया जाता है।",
     "text_mr": "प्रत्येक प्रक्रिया, प्रत्येक औषध आणि प्रत्येक सॅम्पलपूर्वी दोन ओळखचिन्हे वापरली जातात.",
     "text_gu": "દરેક પ્રક્રિયા, દરેક દવા અને દરેક નમૂના પહેલા બે ઓળખકર્તાઓનો ઉપયોગ કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: protocols available at the point of care, staff able to state the identification rule, sample audit of records.",
     "text_hi": "साक्ष्य: देखभाल के समय उपलब्ध प्रोटोकॉल, कर्मचारी पहचान नियम बताने में सक्षम, रिकॉर्ड का नमूना ऑडिट।",
     "text_mr": "पुरावा: काळजी घेण्याच्या ठिकाणी उपलब्ध असलेले प्रोटोकॉल, कर्मचाऱ्यांना ओळखीचा नियम सांगता येणे, रेकॉर्ड्सचे सॅम्पल ऑडिट.",
     "text_gu": "પુરાવા: સંભાળના સ્થળે પ્રોટોકોલ ઉપલબ્ધ છે, સ્ટાફ ઓળખના નિયમ જણાવી શકે છે, રેકોર્ડ્સનું નમૂના ઓડિટ."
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
     "text_hi": "साक्ष्य: हर लागू रिकॉर्ड में सहमति; कारण के साथ आपातकालीन सहमति दर्ज की गई।",
     "text_mr": "पुरावा: प्रत्येक लागू रेकॉर्डमध्ये संमती; कारणासह नोंदवलेली आपत्कालीन संमती.",
     "text_gu": "પુરાવા: દરેક લાગુ પડતા રેકોર્ડમાં સંમતિ; કટોકટીની સંમતિ કારણ સાથે દસ્તાવેજીકૃત."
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
     "text_hi": "1. मानदंड",
     "text_mr": "1. निकष",
     "text_gu": "1. માપદંડો"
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
     ],
     "items_mr": [
      "वयाच्या टोकाच्या मर्यादा.",
      "अनेक सह-आजार.",
      "रोगप्रतिकारक शक्ती कमी असणे.",
      "अलीकडील बिघाड किंवा अनियोजित अतिदक्षता प्रवेश.",
      "पॉलीफार्मेसी (अनेक औषधे).",
      "सामाजिक असुरक्षितता."
     ],
     "items_gu": [
      "ઉંમરની ચરમસીમા.",
      "બહુવિધ સહ-બીમારીઓ.",
      "રોગપ્રતિકારક શક્તિ નબળી હોય તેવા.",
      "તાજેતરમાં બગાડ અથવા અણધારી સઘન સંભાળ પ્રવેશ.",
      "પોલીફાર્મસી.",
      "સામાજિક નબળાઈ."
     ]
    },
    {
     "type": "h2",
     "text": "2. What changes",
     "text_hi": "2. क्या बदलता है",
     "text_mr": "2. काय बदलते",
     "text_gu": "2. શું ફેરફારો થાય છે"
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
     "text_hi": "साक्ष्य: भर्ती पर जोखिम स्क्रीनिंग पूरी की गई, प्रलेखित देखभाल परिवर्तनों के साथ चिह्नित मरीज।",
     "text_mr": "पुरावा: प्रवेशाच्या वेळी धोक्याची तपासणी पूर्ण करणे, नोंदवलेले काळजी बदल असलेले फ्लॅग केलेले रुग्ण.",
     "text_gu": "પુરાવા: પ્રવેશ પર જોખમ તપાસ પૂર્ણ થઈ, દસ્તાવેજીકૃત સંભાળ ફેરફારો સાથે ફ્લેગ કરેલા દર્દીઓ."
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
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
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
     ],
     "items_mr": [
      "कोणताही कर्मचारी कोड ब्लू कॉल करतो आणि बेसिक लाईफ सपोर्ट सुरू करतो.",
      "सांगितलेल्या वेळेत टीम उपस्थित राहते.",
      "ॲडव्हान्स्ड लाईफ सपोर्ट सध्याच्या प्रोटोकॉलनुसार होतो; औषधे आणि शॉक वेळेसह नोंदवले जातात.",
      "घटनेची नोंद केली जाते, पुनरावलोकन केले जाते आणि डीब्रीफिंग केले जाते."
     ],
     "items_gu": [
      "કોઈપણ સ્ટાફ સભ્ય કોડ બ્લુ કૉલ કરે છે અને મૂળભૂત જીવન આધાર શરૂ કરે છે.",
      "ટીમ જણાવેલ સમયમર્યાદામાં હાજરી આપે છે.",
      "એડવાન્સ લાઇફ સપોર્ટ વર્તમાન પ્રોટોકોલને અનુસરે છે; દવાઓ અને આંચકા સમય સાથે નોંધવામાં આવે છે.",
      "ઘટના દસ્તાવેજીકૃત, સમીક્ષા અને ડિબ્રીફ કરવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Crash cart check",
     "text_hi": "2. क्रैश कार्ट जांच",
     "text_mr": "2. क्रॅश कार्ट तपासणी",
     "text_gu": "2. ક્રેશ કાર્ટ તપાસ"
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
     "text_hi": "साक्ष्य: दैनिक क्रैश कार्ट चेकलिस्ट, कोड ब्लू रजिस्टर, डिब्रीफ के साथ एक समीक्षा की गई घटना।",
     "text_mr": "पुरावा: दैनंदिन क्रॅश कार्ट चेकलिस्ट, कोड ब्लू नोंदवही, डीब्रीफसह पुनरावलोकन केलेली एक घटना.",
     "text_gu": "પુરાવા: દૈનિક ક્રેશ કાર્ટ ચેકલિસ્ટ, કોડ બ્લુ રજિસ્ટર, ડિબ્રીફ સાથે એક સમીક્ષા કરેલી ઘટના."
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
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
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
     ],
     "items_mr": [
      "दोन ओळखचिन्हांसह मंजूर फॉर्मवर विनंती केली जाते.",
      "देण्यापूर्वी क्रॉस-मॅच केले जाते आणि नोंदवले जाते.",
      "दोन कर्मचारी बेडजवळ रुग्णाची ओळख आणि युनिट नंबर पडताळून पाहतात.",
      "रक्तदानापूर्वी, दरम्यान आणि नंतर व्हिटल्स नोंदवले जातात.",
      "कोणतीही प्रतिक्रिया आली तर रक्तदान थांबवले जाते आणि रिॲक्शन रिपोर्ट सुरू केला जातो."
     ],
     "items_gu": [
      "બે ઓળખકર્તાઓ સાથે મંજૂર ફોર્મ પર વિનંતી કરવામાં આવે છે.",
      "ઇશ્યૂ કરતા પહેલા ક્રોસ-મેચ કરવામાં આવે છે અને નોંધવામાં આવે છે.",
      "બે સ્ટાફ બેડસાઇડ પર દર્દીની ઓળખ અને યુનિટ નંબર ચકાસે છે.",
      "ટ્રાન્સફ્યુઝન પહેલા, દરમિયાન અને પછી વાઇટલ્સ નોંધવામાં આવે છે.",
      "કોઈપણ પ્રતિક્રિયા ટ્રાન્સફ્યુઝન અટકાવે છે અને પ્રતિક્રિયા અહેવાલ ટ્રિગર કરે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Reaction report",
     "text_hi": "2. प्रतिक्रिया रिपोर्ट",
     "text_mr": "2. रिॲक्शन रिपोर्ट",
     "text_gu": "2. પ્રતિક્રિયા અહેવાલ"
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
     "text_hi": "साक्ष्य: ट्रांसफ्यूजन रजिस्टर, बिस्तर के पास सत्यापन हस्ताक्षर, प्रतिक्रिया रिपोर्ट की जांच की गई।",
     "text_mr": "पुरावा: रक्तदान नोंदवही, बेडजवळ पडताळणीच्या स्वाक्षऱ्या, तपासा केलेले रिॲक्शन रिपोर्ट्स.",
     "text_gu": "પુરાવા: ટ્રાન્સફ્યુઝન રજિસ્ટર, બેડસાઇડ ચકાસણી સહીઓ, પ્રતિક્રિયા અહેવાલોની તપાસ."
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
     "text_hi": "1. नीति",
     "text_mr": "1. धोरण",
     "text_gu": "1. નીતિ"
    },
    {
     "type": "p",
     "text": "Care at the end of life is compassionate, documented, and discussed with the patient where possible and the family always.",
     "exemplar": true,
     "text_hi": "जीवन के अंत में देखभाल करुणामय, प्रलेखित है, और जहां संभव हो मरीज के साथ और हमेशा परिवार के साथ चर्चा की जाती है।",
     "text_mr": "जीवनाच्या अंतिम टप्प्यातील काळजी ही सहानुभूतीपूर्ण, नोंदवलेली असते आणि शक्य असेल तिथे रुग्णाशी आणि नेहमी कुटुंबाशी चर्चा केली जाते.",
     "text_gu": "જીવનના અંતની સંભાળ કરુણાપૂર્ણ, દસ્તાવેજીકૃત છે, અને જ્યાં શક્ય હોય ત્યાં દર્દી સાથે અને હંમેશા પરિવાર સાથે ચર્ચા કરવામાં આવે છે."
    },
    {
     "type": "h2",
     "text": "2. DNR recording",
     "text_hi": "2. DNR रिकॉर्डिंग",
     "text_mr": "2. DNR नोंदणी",
     "text_gu": "2. DNR રેકોર્ડિંગ"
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
     "text_hi": "3. समर्थन",
     "text_mr": "3. आधार",
     "text_gu": "3. ટેકો"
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
     ],
     "items_mr": [
      "वेदना आणि लक्षणे नियंत्रण.",
      "निर्बंधाशिवाय कुटुंबाला प्रवेश.",
      "गोपनीयता आणि सन्मान.",
      "दुःखातील आधार आणि आवश्यकतेनुसार रेफरल."
     ],
     "items_gu": [
      "પીડા અને લક્ષણ નિયંત્રણ.",
      "પ્રતિબંધ વિના પરિવારની પહોંચ.",
      "ગોપનીયતા અને ગૌરવ.",
      "શોક ટેકો અને જ્યાં જરૂર હોય ત્યાં રેફરલ."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: DNR decisions recorded and countersigned, family communication documented, dignity maintained on observation.",
     "text_hi": "साक्ष्य: DNR निर्णय दर्ज और प्रतिहस्ताक्षरित, पारिवारिक संचार दर्ज, अवलोकन पर गरिमा बनाए रखी गई।",
     "text_mr": "पुरावा: नोंदवलेले आणि प्रतिस्वाक्षरी केलेले DNR निर्णय, कुटुंबाशी संवादाची नोंद, निरीक्षणादरम्यान सन्मान राखला जातो.",
     "text_gu": "પુરાવા: DNR નિર્ણયો નોંધાયેલા અને કાઉન્ટરસહી કરેલા, કૌટુંબિક સંચાર દસ્તાવેજીકૃત, અવલોકન પર ગૌરવ જાળવવામાં આવે છે."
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
     "text_hi": "1. लाइसेंसिंग",
     "text_mr": "1. परवाना",
     "text_gu": "1. લાઇસન્સિંગ"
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
     "text_hi": "2. भंडारण",
     "text_mr": "2. साठवणूक",
     "text_gu": "2. સંગ્રહ"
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
     ],
     "items_mr": [
      "तापमान आणि आर्द्रता दररोज नोंदवली जाते.",
      "दरमहा एक्सपायरी तपासली जाते; एक्सपायर होणाऱ्या जवळच्या स्टॉकला वेगळे ठेवले जाते.",
      "हाय-अलर्ट आणि सारखी दिसणारी औषधे वेगळी ठेवली जातात आणि त्यावर स्पष्ट लेबल्स असतात.",
      "नार्कोटिक्स वेगळ्या नोंदवहीत डबल लॉकसह ठेवले जातात."
     ],
     "items_gu": [
      "તાપમાન અને ભેજ દરરોજ નોંધવામાં આવે છે.",
      "દર મહિને એક્સપાયરી તપાસવામાં આવે છે; એક્સપાયરી નજીકના સ્ટોકને અલગ કરવામાં આવે છે.",
      "ઉચ્ચ-સાવચેતી અને સમાન દેખાતી દવાઓ અલગ લેબલ સાથે અલગ સંગ્રહિત કરવામાં આવે છે.",
      "નાર્કોટિક્સ અલગ રજિસ્ટર સાથે ડબલ લોકમાં."
     ]
    },
    {
     "type": "h2",
     "text": "3. Dispensing",
     "text_hi": "3. वितरण",
     "text_mr": "3. औषध वितरण",
     "text_gu": "3. વિતરણ"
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
     ],
     "items_mr": [
      "प्रत्येक प्रिस्क्रिप्शन वाचनीयता, डोस, डुप्लिकेशन आणि परस्परसंवादासाठी तपासले जाते.",
      "प्रिस्क्रिप्शनच्या आधारे वितरण नोंदवले जाते.",
      "तफावत असल्यास त्याच दिवशी प्रिस्क्राइब करणाऱ्याला कळवले जाते."
     ],
     "items_gu": [
      "દરેક પ્રિસ્ક્રિપ્શન વાંચનક્ષમતા, ડોઝ, ડુપ્લિકેશન અને ક્રિયાપ્રતિક્રિયા માટે તપાસવામાં આવે છે.",
      "પ્રિસ્ક્રિપ્શન સામે ઇશ્યૂ નોંધવામાં આવે છે.",
      "વિસંગતતાઓનો સંદર્ભ તે જ દિવસે પ્રિસ્ક્રાઇબરને આપવામાં આવે છે."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: licence, temperature log, expiry check, dispensing register reconciled to a sample day.",
     "text_hi": "साक्ष्य: लाइसेंस, तापमान लॉग, समाप्ति जांच, वितरण रजिस्टर का नमूना दिन के साथ मिलान।",
     "text_mr": "पुरावा: परवाना, तापमान लॉग, एक्सपायरी तपासणी, एका सॅम्पल दिवसाशी जुळवून घेतलेली औषध वितरण नोंदवही.",
     "text_gu": "પુરાવા: લાઇસન્સ, તાપમાન લોગ, એક્સપાયરી તપાસ, વિતરણ રજિસ્ટર નમૂના દિવસ સાથે મેળ ખાતું."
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
     "text_hi": "1. फॉर्मुलरी",
     "text_mr": "1. फॉर्म्युलरी",
     "text_gu": "1. ફોર્મ્યુલરી"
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
     "text_hi": "2. शासन",
     "text_mr": "2. प्रशासन",
     "text_gu": "2. શાસન"
    },
    {
     "type": "p",
     "text": "The pharmacy and therapeutics committee reviews the formulary at least annually and records additions and deletions with reasons.",
     "exemplar": true,
     "text_hi": "फार्मेसी और चिकित्सा समिति कम से कम वार्षिक रूप से फॉर्मुलरी की समीक्षा करती है और कारणों के साथ जोड़ और हटाने को दर्ज करती है।",
     "text_mr": "फार्मसी आणि थेरप्युटिक्स कमिटी किमान वार्षिक फॉर्म्युलरीचे पुनरावलोकन करते आणि कारणे देऊन त्यात केलेली भर आणि वगळणे नोंदवते.",
     "text_gu": "ફાર્મસી અને થેરાપ્યુટિક્સ સમિતિ વર્ષમાં ઓછામાં ઓછી એકવાર ફોર્મ્યુલરીની સમીક્ષા કરે છે અને કારણો સાથે ઉમેરા અને કાઢી નાખવાની નોંધ રાખે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: formulary approved and dated, stock list matching it, committee minutes recording changes.",
     "text_hi": "साक्ष्य: दिनांकित और अनुमोदित फॉर्मुलरी, इससे मेल खाने वाली स्टॉक सूची, परिवर्तनों को दर्ज करने वाले समिति के कार्यवृत्त।",
     "text_mr": "पुरावा: मंजूर केलेली आणि दिनांकित फॉर्म्युलरी, त्याशी जुळणारी स्टॉक लिस्ट, बदल नोंदवणारे समितीचे इतिवृत्त.",
     "text_gu": "પુરાવા: ફોર્મ્યુલરી મંજૂર અને તારીખવાળી, તેની સાથે મેળ ખાતી સ્ટોક સૂચિ, ફેરફારો નોંધતી સમિતિની મિનિટ્સ."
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
     "text_hi": "1. सूची",
     "text_mr": "1. यादी",
     "text_gu": "1. સૂચિ"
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
     "text_hi": "2. नियंत्रण",
     "text_mr": "2. नियंत्रणे",
     "text_gu": "2. નિયંત્રણો"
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
     ],
     "items_mr": [
      "वेगळ्या लेबलसह वेगळे साठवले जाते.",
      "प्रिस्क्राइब करताना, वितरण करताना आणि देताना स्वतंत्रपणे दुहेरी तपासणी.",
      "केंद्रित इलेक्ट्रोलाइट्स वॉर्ड स्टॉक मधून काढून टाकले जातात."
     ],
     "items_gu": [
      "અલગ લેબલ સાથે અલગ સંગ્રહિત.",
      "પ્રિસ્ક્રાઇબિંગ, વિતરણ અને વહીવટ પર સ્વતંત્ર ડબલ ચેક.",
      "વોર્ડ સ્ટોકમાંથી કેન્દ્રિત ઇલેક્ટ્રોલાઇટ્સ દૂર કરવામાં આવે છે."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: list displayed at the point of use, double-check signatures on records, storage observed.",
     "text_hi": "साक्ष्य: उपयोग के स्थान पर प्रदर्शित सूची, रिकॉर्ड पर हस्ताक्षर की दोहरी जाँच, भंडारण का अवलोकन।",
     "text_mr": "पुरावा: वापरण्याच्या ठिकाणी प्रदर्शित केलेली यादी, रेकॉर्ड्सवरील दुहेरी-तपासणीच्या स्वाक्षऱ्या, साठवणुकीचे निरीक्षण.",
     "text_gu": "પુરાવા: ઉપયોગના સ્થળે સૂચિ પ્રદર્શિત, રેકોર્ડ્સ પર ડબલ-ચેક સહીઓ, સંગ્રહ અવલોકન."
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
     "text_hi": "1. रिपोर्ट",
     "text_mr": "1. अहवाल",
     "text_gu": "1. અહેવાલ"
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
     "text_hi": "2. समीक्षा",
     "text_mr": "2. पुनरावलोकन",
     "text_gu": "2. સમીક્ષા"
    },
    {
     "type": "p",
     "text": "Every report is reviewed at the pharmacy and therapeutics committee and a CAPA raised where the error could recur.",
     "exemplar": true,
     "text_hi": "प्रत्येक रिपोर्ट की फार्मेसी और थेराप्यूटिक्स समिति द्वारा समीक्षा की जाती है और जहाँ त्रुटि दोबारा हो सकती है, वहाँ CAPA उठाया जाता है।",
     "text_mr": "प्रत्येक अहवालाचे फार्मसी आणि थेरप्युटिक्स कमिटीद्वारे पुनरावलोकन केले जाते आणि जिथे चूक पुन्हा होऊ शकते तिथे CAPA उपस्थित केले जाते.",
     "text_gu": "દરેક અહેવાલની ફાર્મસી અને થેરાપ્યુટિક્સ સમિતિ દ્વારા સમીક્ષા કરવામાં આવે છે અને જ્યાં ભૂલ પુનરાવર્તિત થઈ શકે ત્યાં CAPA ઉઠાવવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register with entries traced to CAPA, reviewed at the stated frequency.",
     "text_hi": "साक्ष्य: CAPA से जुड़ी प्रविष्टियों वाला रजिस्टर, निर्धारित आवृत्ति पर समीक्षा की गई।",
     "text_mr": "पुरावा: CAPA शी जोडलेल्या नोंदी असलेली नोंदवही, सांगितलेल्या वारंवारतेनुसार पुनरावलोकन केलेली.",
     "text_gu": "પુરાવા: CAPA સુધી ટ્રેસ કરેલી એન્ટ્રીઓ સાથેનું રજિસ્ટર, જણાવેલ આવર્તન પર સમીક્ષા."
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
     "text_hi": "1. एक्सपायरी के करीब की समीक्षा",
     "text_mr": "1. एक्सपायर होण्याच्या जवळ असलेल्या स्टॉकचे पुनरावलोकन",
     "text_gu": "1. એક્સપાયરી નજીકની સમીક્ષા"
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
     "text_hi": "2. विनाश",
     "text_mr": "2. विनाश",
     "text_gu": "2. વિનાશ"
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
     "text_hi": "साक्ष्य: डिस्पेंसिंग शेल्फ पर कोई एक्सपायर्ड स्टॉक नहीं, विनाश रजिस्टर पर दो व्यक्तियों के हस्ताक्षर।",
     "text_mr": "पुरावा: औषध वितरण शेल्फवर एक्सपायर झालेला स्टॉक नाही, दोन व्यक्तींच्या स्वाक्षऱ्या असलेली विनाश नोंदवही.",
     "text_gu": "પુરાવા: વિતરણ છાજલીઓ પર કોઈ એક્સપાયર થયેલ સ્ટોક નથી, બે વ્યક્તિઓ દ્વારા વિનાશ રજિસ્ટર પર સહી કરેલ છે."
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
     "text_hi": "साक्ष्य: चार्ट प्रदर्शित और अनुवादित, कर्मचारी इसे समझाने में सक्षम, रोगी दो अधिकारों को बताने में सक्षम।",
     "text_mr": "पुरावा: चार्ट प्रदर्शित आणि अनुवादित केलेला आहे, कर्मचारी ते समजावून सांगण्यास सक्षम आहेत, रुग्ण दोन अधिकार सांगण्यास सक्षम आहे.",
     "text_gu": "પુરાવા: ચાર્ટર પ્રદર્શિત અને અનુવાદિત, સ્ટાફ તેને સમજાવવામાં સક્ષમ છે, દર્દી બે અધિકારો જણાવવા સક્ષમ છે."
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
     "text_hi": "साक्ष्य: रजिस्टर अप-टू-डेट, एक शिकायत की शुरू से अंत तक जाँच, लक्ष्य के भीतर समाधान।",
     "text_mr": "पुरावा: नोंदवही अद्ययावत आहे, एका तक्रारीचा सुरुवातीपासून शेवटपर्यंत मागोवा घेतला गेला आहे, लक्ष्यामध्ये समाप्ती झाली आहे.",
     "text_gu": "પુરાવા: રજિસ્ટર વર્તમાન, એક ફરિયાદ છેક અંત સુધી ટ્રેસ કરેલી, લક્ષ્યની અંદર સમાપ્તિ."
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
     "text_hi": "1. क्या पढ़ाया जाता है",
     "text_mr": "1. काय शिकवले जाते",
     "text_gu": "1. શું શીખવવામાં આવે છે"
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
     ],
     "items_mr": [
      "स्थिती आणि त्याचा अपेक्षित मार्ग.",
      "औषधे: काय, का, कसे, आणि डोस चुकला तर काय करावे.",
      "तातडीने परत येण्याची आवश्यकता असलेली धोक्याची लक्षणे.",
      "घरी संसर्ग प्रतिबंध.",
      "फॉलो-अप आणि कुठे जावे."
     ],
     "items_gu": [
      "સ્થિતિ અને તેનો અપેક્ષિત ક્રમ.",
      "દવા: શું, શા માટે, કેવી રીતે, અને જો ડોઝ ચૂકી જવાય તો શું કરવું.",
      "ચેતવણીના ચિહ્નો જેના માટે તાત્કાલિક પાછા ફરવાની જરૂર છે.",
      "ઘરે ચેપ અટકાવવો.",
      "ફોલો-અપ અને ક્યાં જવું."
     ]
    },
    {
     "type": "h2",
     "text": "2. Record",
     "text_hi": "2. रिकॉर्ड",
     "text_mr": "2. नोंद",
     "text_gu": "2. રેકોર્ડ"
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
     "text_hi": "साक्ष्य: केस नोट्स में शिक्षा दर्ज, टीच-बैक प्रलेखित, रोगी चेतावनी के संकेतों को दोहराने में सक्षम।",
     "text_mr": "पुरावा: केस नोट्समध्ये शिक्षणाची नोंद केली आहे, शिकवून-तपासून पाहण्याची पद्धत दस्तऐवजीकरण केली आहे, रुग्ण धोक्याची लक्षणे पुन्हा सांगण्यास सक्षम आहे.",
     "text_gu": "પુરાવા: કેસ નોટ્સમાં નોંધાયેલ શિક્ષણ, શીખ-બેક દસ્તાવેજીકૃત, દર્દી ચેતવણીના ચિહ્નોનું પુનરાવર્તન કરવામાં સક્ષમ."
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
     "text_hi": "1. कार्यक्रम",
     "text_mr": "1. कार्यक्रम",
     "text_gu": "1. પ્રોગ્રામ"
    },
    {
     "type": "p",
     "text": "A coordinated programme led by the infection control committee with a designated officer and nurse, reporting to the quality committee.",
     "exemplar": true,
     "text_hi": "संक्रमण नियंत्रण समिति के नेतृत्व में एक समन्वित कार्यक्रम, जिसमें एक नामित अधिकारी और नर्स हो, जो गुणवत्ता समिति को रिपोर्ट करे।",
     "text_mr": "संसर्ग नियंत्रण समितीच्या नेतृत्वाखालील एक समन्वित कार्यक्रम, ज्यामध्ये एक नियुक्त अधिकारी आणि नर्स आहे, जे गुणवत्ता समितीला अहवाल देतात.",
     "text_gu": "ગુણવત્તા સમિતિને રિપોર્ટ કરતા નિયુક્ત અધિકારી અને નર્સ સાથે ચેપ નિયંત્રણ સમિતિ દ્વારા સંચાલિત સંકલિત પ્રોગ્રામ."
    },
    {
     "type": "h2",
     "text": "2. Committee",
     "text_hi": "2. समिति",
     "text_mr": "2. समिती",
     "text_gu": "2. સમિતિ"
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
     "text_hi": "3. मानक सावधानियाँ",
     "text_mr": "3. मानक खबरदारी",
     "text_gu": "3. પ્રમાણભૂત સાવચેતીઓ"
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
     ],
     "items_mr": [
      "पाच क्षणी हात स्वच्छ करणे.",
      "कामासाठी योग्य वैयक्तिक संरक्षक उपकरणे.",
      "स्त्रोताजवळच सुरक्षित शार्प्स हाताळणे आणि विल्हेवाट लावणे.",
      "रुग्णांच्या दरम्यान स्वच्छता आणि निर्जंतुकीकरण.",
      "स्पिल किटसह सांडलेले द्रव व्यवस्थापन."
     ],
     "items_gu": [
      "પાંચ ક્ષણોમાં હાથની સ્વચ્છતા.",
      "કાર્ય માટે યોગ્ય વ્યક્તિગત રક્ષણાત્મક સાધનો.",
      "સ્ત્રોત પર સલામત શાર્પ્સ હેન્ડલિંગ અને નિકાલ.",
      "દર્દીઓ વચ્ચે સફાઈ અને જીવાણુમુક્ત કરવું.",
      "સ્પિલ કિટ સાથે સ્પિલ મેનેજમેન્ટ."
     ]
    },
    {
     "type": "h2",
     "text": "4. Surveillance",
     "text_hi": "4. निगरानी",
     "text_mr": "4. पाळत ठेवणे",
     "text_gu": "4. સર્વેલન્સ"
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
     "text_hi": "साक्ष्य: समिति की कार्यवाही, तीन महीने का निगरानी डेटा, हाथ की स्वच्छता अवलोकन शीट।",
     "text_mr": "पुरावा: समितीच्या कार्यवृत्तांत, तीन महिन्यांचा पाळत ठेवण्याचा डेटा, हात स्वच्छ करण्याच्या निरीक्षणाच्या शीट्स.",
     "text_gu": "પુરાવા: સમિતિની મિનિટ્સ, ત્રણ મહિનાનો સર્વેલન્સ ડેટા, હાથની સ્વચ્છતા નિરીક્ષણ શીટ્સ."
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
     "text_hi": "1. पाँच पल",
     "text_mr": "1. पाच क्षण",
     "text_gu": "1. પાંચ ક્ષણો"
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
     ],
     "items_mr": [
      "रुग्णाला स्पर्श करण्यापूर्वी.",
      "स्वच्छ किंवा निर्जंतुकीकरण प्रक्रियेपूर्वी.",
      "शरीरातील द्रव संपर्काच्या धोक्यानंतर.",
      "रुग्णाला स्पर्श केल्यानंतर.",
      "रुग्णाच्या सभोवतालच्या गोष्टींना स्पर्श केल्यानंतर."
     ],
     "items_gu": [
      "દર્દીને સ્પર્શ કરતા પહેલા.",
      "સ્વચ્છ અથવા એસેપ્ટિક પ્રક્રિયા પહેલા.",
      "શરીરના પ્રવાહીના સંપર્કના જોખમ પછી.",
      "દર્દીને સ્પર્શ કર્યા પછી.",
      "દર્દીની આસપાસની વસ્તુઓ સ્પર્શ કર્યા પછી."
     ]
    },
    {
     "type": "h2",
     "text": "2. Observation",
     "text_hi": "2. अवलोकन",
     "text_mr": "2. निरीक्षण",
     "text_gu": "2. નિરીક્ષણ"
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
     "text_hi": "साक्ष्य: तिमाही अवलोकन शीट, अनुपालन की रिपोर्ट और कार्रवाई की गई।",
     "text_mr": "पुरावा: त्रैमासिक निरीक्षण शीट्स, अनुपालनाची नोंद केली गेली आणि कारवाई केली गेली.",
     "text_gu": "પુરાવા: ત્રિમાસિક નિરીક્ષણ શીટ્સ, પાલન નોંધાયેલ અને તેના પર પગલાં લેવાયા."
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
     "text_hi": "1. प्राधिकरण",
     "text_mr": "1. अधिकृतता",
     "text_gu": "1. અધિકૃતતા"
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
     "text_hi": "2. अलगाव",
     "text_mr": "2. पृथक्करण",
     "text_gu": "2. અલગતા"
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
     "text_hi": "3. रजिस्टर",
     "text_mr": "3. नोंदवही",
     "text_gu": "3. રજિસ્ટર"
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
     "text_hi": "साक्ष्य: प्राधिकरण, सुविधा प्राप्तियों के साथ मेल खाता रजिस्टर, इस वर्ष प्रशिक्षित कर्मचारी।",
     "text_mr": "पुरावा: अधिकृतता, सुविधेच्या पावत्यांशी नोंदवही जुळवली गेली, या वर्षी कर्मचाऱ्यांना प्रशिक्षण दिले गेले.",
     "text_gu": "પુરાવા: અધિકૃતતા, સુવિધાની રસીદો સાથે મેળ ખાતું રજિસ્ટર, આ વર્ષે તાલીમ પામેલ સ્ટાફ."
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
     "text_hi": "1. साइकिल रिकॉर्ड",
     "text_mr": "1. सायकल नोंद",
     "text_gu": "1. સાયકલ રેકોર્ડ"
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
     "text_hi": "2. जैविक संकेतक",
     "text_mr": "2. जैविक सूचक",
     "text_gu": "2. બાયોલોજિકલ ઇન્ડિકેટર"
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
     "text_hi": "3. रिलीज नियम",
     "text_mr": "3. रिलीज नियम",
     "text_gu": "3. રિલીઝ નિયમ"
    },
    {
     "type": "p",
     "text": "No load leaves CSSD until both indicators pass, or the recall procedure has been followed and documented.",
     "exemplar": true,
     "text_hi": "जब तक दोनों संकेतक पास नहीं हो जाते, या रिकॉल प्रक्रिया का पालन और दस्तावेजीकरण नहीं हो जाता, तब तक CSSD से कोई लोड बाहर नहीं जाता।",
     "text_mr": "जोपर्यंत दोन्ही सूचक पास होत नाहीत, किंवा रिकॉल प्रक्रियेचे पालन आणि दस्तऐवजीकरण केले जात नाही, तोपर्यंत CSSD मधून कोणताही भार बाहेर जात नाही.",
     "text_gu": "જ્યાં સુધી બંને સૂચકાંકો પાસ ન થાય, અથવા રિકોલ પ્રક્રિયાને અનુસરવામાં અને દસ્તાવેજીકૃત કરવામાં ન આવે ત્યાં સુધી CSSD માંથી કોઈ લોડ બહાર જતો નથી."
    },
    {
     "type": "evidence",
     "text": "Evidence: cycle records for a month, indicator results, recall procedure documented.",
     "text_hi": "साक्ष्य: एक महीने के साइकिल रिकॉर्ड, संकेतक परिणाम, रिकॉल प्रक्रिया प्रलेखित।",
     "text_mr": "पुरावा: एका महिन्यासाठी सायकल नोंदी, सूचकाचे निकाल, रिकॉल प्रक्रियेचे दस्तऐवजीकरण.",
     "text_gu": "પુરાવા: એક મહિના માટે સાયકલ રેકોર્ડ્સ, સૂચક પરિણામો, રિકોલ પ્રક્રિયા દસ્તાવેજીકૃત."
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
     "text_hi": "1. नीति",
     "text_mr": "1. धोरण",
     "text_gu": "1. નીતિ"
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
     ],
     "items_mr": [
      "प्रतिबंधित प्रतिजैविकांना नियुक्त प्राधिकरणाची मंजुरी आवश्यक आहे.",
      "रोगप्रतिबंधक उपाय नमूद केलेल्या कालावधीपुरते मर्यादित आहे.",
      "क्लिनिकली शक्य असेल तिथे, सुरू करण्यापूर्वी कल्चर.",
      "वापराचे दर महिन्याला पुनरावलोकन केले जाते आणि अहवाल दिला जातो."
     ],
     "items_gu": [
      "પ્રતિબંધિત એન્ટિબાયોટિક્સ માટે નિયુક્ત સત્તાધિકારીની મંજૂરી જરૂરી છે.",
      "પ્રોફીલેક્સિસ જણાવેલ સમયગાળા સુધી મર્યાદિત છે.",
      "શરૂ કરતા પહેલા કલ્ચર, જ્યાં ક્લિનિકલી શક્ય હોય ત્યાં.",
      "ઉપયોગની દર મહિને સમીક્ષા કરવામાં આવે છે અને રિપોર્ટ કરવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Monitoring",
     "text_hi": "2. निगरानी",
     "text_mr": "2. निरीक्षण",
     "text_gu": "2. મોનિટરિંગ"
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
     "text_hi": "साक्ष्य: अनुमोदन लॉग, मासिक उपयोग रिपोर्ट, जहाँ अनुपालन लक्ष्य से नीचे है वहाँ कार्रवाई।",
     "text_mr": "पुरावा: मंजुरी लॉग, मासिक वापर अहवाल, लक्ष्यपूर्ती कमी असल्यास कारवाई.",
     "text_gu": "પુરાવા: મંજૂરી લોગ, માસિક ઉપયોગ રિપોર્ટ, જ્યાં પાલન લક્ષ્યથી નીચે હોય ત્યાં પગલાં."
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
     "text_hi": "1. उद्देश्य",
     "text_mr": "1. उद्देश",
     "text_gu": "1. હેતુ"
    },
    {
     "type": "p",
     "text": "This manual sets out how {hospital_name} organises quality and patient safety, names who is accountable for each system, and points to the document that describes it.",
     "exemplar": true,
     "text_hi": "यह मैनुअल निर्धारित करता है कि {hospital_name} गुणवत्ता और रोगी सुरक्षा का प्रबंधन कैसे करता है, प्रत्येक प्रणाली के लिए कौन जवाबदेह है यह बताता है, और उस दस्तावेज़ की ओर इशारा करता है जो इसका वर्णन करता है।",
     "text_mr": "हे मॅन्युअल {hospital_name} गुणवत्ता आणि रुग्णांची सुरक्षा कशी आयोजित करते हे मांडते, प्रत्येक प्रणालीसाठी कोण जबाबदार आहे याची नावे सांगते आणि त्याचे वर्णन करणाऱ्या दस्तऐवजाकडे निर्देश करते.",
     "text_gu": "આ મેન્યુઅલ {hospital_name} કેવી રીતે ગુણવત્તા અને દર્દીની સલામતીનું આયોજન કરે છે તે નક્કી કરે છે, દરેક સિસ્ટમ માટે કોણ જવાબદાર છે તેના નામ આપે છે, અને તેનું વર્ણન કરતા દસ્તાવેજ તરફ નિર્દેશ કરે છે."
    },
    {
     "type": "h2",
     "text": "2. Committees",
     "text_hi": "2. समितियाँ",
     "text_mr": "2. समित्या",
     "text_gu": "2. સમિતિઓ"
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
     "text_hi": "3. संकेतक",
     "text_mr": "3. सूचक",
     "text_gu": "3. સૂચકાંકો"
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
     "text_hi": "4. दस्तावेज़ नियंत्रण",
     "text_mr": "4. दस्तऐवज नियंत्रण",
     "text_gu": "4. દસ્તાવેજ નિયંત્રણ"
    },
    {
     "type": "p",
     "text": "Every controlled document carries an identifier, version, issue and review date, and appears in the master document list.",
     "exemplar": true,
     "text_hi": "प्रत्येक नियंत्रित दस्तावेज़ में एक पहचानकर्ता, संस्करण, जारी करने और समीक्षा की तिथि होती है, और यह मास्टर दस्तावेज़ सूची में दिखाई देता है।",
     "text_mr": "प्रत्येक नियंत्रित दस्तऐवजावर एक ओळखकर्ता, आवृत्ती, जारी करण्याची आणि पुनरावलोकनाची तारीख असते आणि तो मास्टर दस्तऐवज सूचीमध्ये दिसतो.",
     "text_gu": "દરેક નિયંત્રિત દસ્તાવેજમાં ઓળખકર્તા, સંસ્કરણ, ઇશ્યૂ અને સમીક્ષા તારીખ હોય છે, અને તે માસ્ટર દસ્તાવેજ સૂચિમાં દેખાય છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: signed quality policy displayed, committee files current, three months of indicator data, master document list.",
     "text_hi": "साक्ष्य: हस्ताक्षरित गुणवत्ता नीति प्रदर्शित, समिति की फाइलें अप-टू-डेट, तीन महीने का संकेतक डेटा, मास्टर दस्तावेज़ सूची।",
     "text_mr": "पुरावा: स्वाक्षरी केलेली गुणवत्ता धोरण प्रदर्शित केले आहे, समितीच्या फाइल्स अद्ययावत आहेत, तीन महिन्यांचा सूचक डेटा, मास्टर दस्तऐवज सूची.",
     "text_gu": "પુરાવા: પ્રદર્શિત સહી કરેલી ગુણવત્તા નીતિ, સમિતિની ફાઇલો વર્તમાન, ત્રણ મહિનાનો સૂચક ડેટા, માસ્ટર દસ્તાવેજ સૂચિ."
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
     "text_hi": "1. रिपोर्ट",
     "text_mr": "1. अहवाल",
     "text_gu": "1. અહેવાલ"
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
     "text_hi": "2. फॉलो-अप",
     "text_mr": "2. फॉलो-अप",
     "text_gu": "2. ફોલો-અપ"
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
     "text_hi": "साक्ष्य: रजिस्टर जिसमें प्रत्येक प्रविष्टि CAPA और समाधान से जुड़ी है, गुणवत्ता समिति द्वारा समीक्षा की गई।",
     "text_mr": "पुरावा: प्रत्येक नोंद CAPA आणि समाप्तीपर्यंत शोधली गेलेली नोंदवही, गुणवत्ता समितीमध्ये पुनरावलोकन केली जाते.",
     "text_gu": "પુરાવા: દરેક એન્ટ્રી CAPA અને ક્લોઝર સાથે ટ્રેસ કરેલ રજિસ્ટર, ગુણવત્તા સમિતિમાં સમીક્ષા કરેલ."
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
     "text_hi": "1. समस्या",
     "text_mr": "1. समस्या",
     "text_gu": "1. સમસ્યા"
    },
    {
     "type": "p",
     "text": "State the problem in one paragraph with the data that shows it is a problem.",
     "exemplar": true,
     "text_hi": "समस्या को एक पैराग्राफ में बताएं, साथ में वह डेटा भी दें जो यह दर्शाता है कि यह एक समस्या है।",
     "text_mr": "समस्या एक परिच्छेदामध्ये सांगा आणि तो एक समस्या असल्याचे दर्शवणारा डेटा समाविष्ट करा.",
     "text_gu": "ડેટા સાથે એક ફકરામાં સમસ્યા જણાવો જે દર્શાવે છે કે તે સમસ્યા છે."
    },
    {
     "type": "h2",
     "text": "2. Root cause",
     "text_hi": "2. मूल कारण",
     "text_mr": "2. मूळ कारण",
     "text_gu": "2. મૂળ કારણ"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Action plan",
     "text_hi": "3. कार्य योजना",
     "text_mr": "3. कृती योजना",
     "text_gu": "3. એક્શન પ્લાન"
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
     "text_hi": "4. प्रभावशीलता",
     "text_mr": "4. परिणामकारकता",
     "text_gu": "4. અસરકારકતા"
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
     "text_hi": "साक्ष्य: कम से कम एक CAPA को प्रभावशीलता जाँच के साथ बंद किया गया, जो कार्रवाई के बाद दर्ज की गई।",
     "text_mr": "पुरावा: कारवाईनंतर परिणामकारकतेची तपासणी नोंदवून किमान एक CAPA बंद केले गेले आहे.",
     "text_gu": "પુરાવા: પગલાં પછી અસરકારકતા તપાસ નોંધાયેલ ઓછામાં ઓછું એક CAPA બંધ."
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
     "text_hi": "1. घटना",
     "text_mr": "1. घटना",
     "text_gu": "1. ઘટના"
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
     "text_hi": "2. समयरेखा",
     "text_mr": "2. टाइमलाइन",
     "text_gu": "2. સમયરેખા"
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
     "text_hi": "3. योगदान देने वाले कारक",
     "text_mr": "3. कारणीभूत घटक",
     "text_gu": "3. ફાળો આપતા પરિબળો"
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
     "text_hi": "4. निष्कर्ष और कार्रवाई",
     "text_mr": "4. निष्कर्ष आणि कृती",
     "text_gu": "4. તારણો અને પગલાં"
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
     "text_hi": "साक्ष्य: प्रत्येक सेंटिनल घटना के लिए RCA, निर्धारित समय के भीतर पूरा हुआ, कार्रवाई को समाधान तक ट्रैक किया गया।",
     "text_mr": "पुरावा: प्रत्येक सेंटिनेल घटनेसाठी RCA, नमूद केलेल्या वेळेत पूर्ण झाले, कृतींचा समाप्तीपर्यंत मागोवा घेतला गेला.",
     "text_gu": "પુરાવા: દરેક સેન્ટિનલ ઇવેન્ટ માટે RCA, જણાવેલ સમયની અંદર પૂર્ણ, પગલાં ક્લોઝર સુધી ટ્રેક કરેલ."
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
     "text_hi": "1. योजना",
     "text_mr": "1. योजना",
     "text_gu": "1. યોજના"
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
     "text_hi": "2. निष्कर्ष",
     "text_mr": "2. निष्कर्ष",
     "text_gu": "2. તારણો"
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
     "text_hi": "साक्ष्य: वर्ष के लिए योजना, प्रति तिमाही एक पूरा किया गया ऑडिट, पिछले निष्कर्षों का समाधान।",
     "text_mr": "पुरावा: वर्षाची योजना, प्रति तिमाही एक पूर्ण झालेला ऑडिट, मागील निष्कर्ष बंद केले.",
     "text_gu": "પુરાવા: વર્ષ માટેની યોજના, દર ત્રિમાસિક દીઠ એક પૂર્ણ ઓડિટ, અગાઉના તારણો બંધ."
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
     "text_hi": "1. संकेतक",
     "text_mr": "1. सूचक",
     "text_gu": "1. સૂચકાંકો"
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
     "text_hi": "2. विश्लेषण",
     "text_mr": "2. विश्लेषण",
     "text_gu": "2. વિશ્લેષણ"
    },
    {
     "type": "p",
     "text": "Where a target is missed for two consecutive months, the reason and the action are recorded against the indicator.",
     "exemplar": true,
     "text_hi": "जहाँ लगातार दो महीनों तक लक्ष्य छूट जाता है, वहाँ संकेतक के विरुद्ध कारण और कार्रवाई दर्ज की जाती है।",
     "text_mr": "जिथे सलग दोन महिने लक्ष्य हुकते, तिथे सूचकाच्या विरुद्ध कारण आणि कृती नोंदवली जाते.",
     "text_gu": "જ્યાં સળંગ બે મહિના માટે લક્ષ્ય ચૂકી જવાય છે, ત્યાં સૂચક સામે કારણ અને પગલાં નોંધવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: twelve months of data, variance explained, action recorded where missed.",
     "text_hi": "साक्ष्य: बारह महीने का डेटा, विचलन का स्पष्टीकरण, जहाँ चूक हुई वहाँ कार्रवाई दर्ज।",
     "text_mr": "पुरावा: बारा महिन्यांचा डेटा, फरकाचे स्पष्टीकरण दिले, हुकले तिथे कृती नोंदवली.",
     "text_gu": "પુરાવા: બાર મહિનાનો ડેટા, વિચલન સમજાવેલ, જ્યાં ચૂકી જવાયું હોય ત્યાં પગલાં નોંધાયેલ."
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
     "text_hi": "1. मानदंड",
     "text_mr": "1. निकष",
     "text_gu": "1. માપદંડો"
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
     "text_hi": "2. नमूना और परिणाम",
     "text_mr": "2. नमुना आणि निकाल",
     "text_gu": "2. નમૂનો અને પરિણામો"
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
     "text_hi": "3. कार्रवाई और पुनः ऑडिट",
     "text_mr": "3. कृती आणि पुन्हा ऑडिट",
     "text_gu": "3. પગલાં અને પુનઃ-ઓડિટ"
    },
    {
     "type": "p",
     "text": "Record the change made, the owner, and the date of the re-audit that will show whether it worked.",
     "exemplar": true,
     "text_hi": "किए गए बदलाव, मालिक, और पुनः ऑडिट की तारीख दर्ज करें जो यह दिखाएगा कि यह काम कर गया या नहीं।",
     "text_mr": "केलेला बदल, मालक आणि पुन्हा ऑडिटची तारीख नोंदवा जी ते काम करत असल्याचे दर्शवेल.",
     "text_gu": "કરવામાં આવેલ ફેરફાર, માલિક અને પુનઃ-ઓડિટની તારીખ નોંધો જે બતાવશે કે તે કામ કરે છે કે નહીં."
    },
    {
     "type": "evidence",
     "text": "Evidence: at least two clinical audits in the year, with a re-audit showing improvement.",
     "text_hi": "साक्ष्य: वर्ष में कम से कम दो नैदानिक ऑडिट, जिसमें पुनः ऑडिट सुधार दिखाता है।",
     "text_mr": "पुरावा: वर्षात किमान दोन क्लिनिकल ऑडिट, ज्यामध्ये पुन्हा ऑडिट सुधारणा दर्शवते.",
     "text_gu": "પુરાવા: વર્ષમાં ઓછામાં ઓછા બે ક્લિનિકલ ઓડિટ, પુનઃ-ઓડિટ સુધારણા દર્શાવે છે."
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
     "text_hi": "1. परिभाषा",
     "text_mr": "1. व्याख्या",
     "text_gu": "1. વ્યાખ્યા"
    },
    {
     "type": "p",
     "text": "An unexpected event involving death or serious harm, not related to the natural course of the patient's illness.",
     "exemplar": true,
     "text_hi": "एक अप्रत्याशित घटना जिसमें मृत्यु या गंभीर नुकसान शामिल हो, जो रोगी की बीमारी के प्राकृतिक कोर्स से संबंधित न हो।",
     "text_mr": "मृत्यू किंवा गंभीर हानीचा समावेश असलेली एक अनपेक्षित घटना, जी रुग्णाच्या आजाराच्या नैसर्गिक मार्गाशी संबंधित नाही.",
     "text_gu": "દર્દીની બીમારીના કુદરતી ક્રમ સાથે સંબંધિત ન હોય તેવી મૃત્યુ અથવા ગંભીર નુકસાન સાથે સંકળાયેલ અણધારી ઘટના."
    },
    {
     "type": "h2",
     "text": "2. Response",
     "text_hi": "2. प्रतिक्रिया",
     "text_mr": "2. प्रतिसाद",
     "text_gu": "2. પ્રતિસાદ"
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
     ],
     "items_mr": [
      "रुग्णाची तात्काळ काळजी आणि कुटुंबाला माहिती देणे.",
      "नमूद केलेल्या वेळेत संस्थेच्या प्रमुखाला सूचित करणे.",
      "नमूद केलेल्या वेळेत मूळ कारण विश्लेषण.",
      "कृतींचा समाप्तीपर्यंत मागोवा घेतला गेला आणि समितीला अहवाल दिला गेला."
     ],
     "items_gu": [
      "દર્દીની તાત્કાલિક સંભાળ અને પરિવારને જાણ કરવી.",
      "જણાવેલ સમયની અંદર સંસ્થાના વડાને જાણ કરવી.",
      "જણાવેલ સમયની અંદર મૂળ કારણ વિશ્લેષણ.",
      "પગલાં ક્લોઝર સુધી ટ્રેક કરેલ અને સમિતિને રિપોર્ટ કરેલ."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: sentinel event register, RCA for each, disclosure documented, actions closed.",
     "text_hi": "साक्ष्य: सेंटिनल इवेंट रजिस्टर, प्रत्येक के लिए RCA, प्रकटीकरण प्रलेखित, कार्रवाई बंद।",
     "text_mr": "पुरावा: सेंटिनेल घटना नोंदवही, प्रत्येकासाठी RCA, माहिती दस्तऐवजीकरण केली, कृती बंद केल्या.",
     "text_gu": "પુરાવા: સેન્ટિનલ ઇવેન્ટ રજિસ્ટર, દરેક માટે RCA, જાહેરાત દસ્તાવેજીકૃત, પગલાં બંધ."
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
     "text_hi": "1. ऑर्गनाग्राम",
     "text_mr": "1. ऑर्गनोग्राम",
     "text_gu": "1. ઓર્ગેનોગ્રામ"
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
     "text_hi": "2. समितियाँ",
     "text_mr": "2. समित्या",
     "text_gu": "2. સમિતિઓ"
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
     "text_hi": "3. संविधान आदेश",
     "text_mr": "3. संविधान आदेश",
     "text_gu": "3. બંધારણ આદેશ"
    },
    {
     "type": "p",
     "text": "Constituted by order of the {superintendent_desig}, {hospital_name}, for a period of two years, with the terms of reference attached.",
     "exemplar": true,
     "text_hi": "{superintendent_desig}, {hospital_name} के आदेश द्वारा दो साल की अवधि के लिए गठित, संदर्भ की शर्तों के साथ संलग्न।",
     "text_mr": "{superintendent_desig} च्या आदेशानुसार {hospital_name} द्वारे दोन वर्षांच्या कालावधीसाठी स्थापन केले, संदर्भ अटी संलग्न आहेत.",
     "text_gu": "{superintendent_desig} ના આદેશ દ્વારા {hospital_name} દ્વારા બે વર્ષના સમયગાળા માટે રચાયેલ, સંદર્ભની શરતો જોડાયેલ છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: signed organogram, constitution orders, minutes at the stated frequency.",
     "text_hi": "साक्ष्य: हस्ताक्षरित ऑर्गनाग्राम, संविधान आदेश, निर्धारित आवृत्ति पर कार्यवृत्त।",
     "text_mr": "पुरावा: स्वाक्षरी केलेला ऑर्गनोग्राम, संविधान आदेश, नमूद केलेल्या वारंवारतेवर कार्यवृत्तांत.",
     "text_gu": "પુરાવા: સહી કરેલ ઓર્ગેનોગ્રામ, બંધારણ આદેશો, જણાવેલ આવર્તન પર મિનિટ્સ."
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
     "text_hi": "1. उपस्थिति",
     "text_mr": "1. उपस्थिती",
     "text_gu": "1. હાજરી"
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
     "text_hi": "2. निर्णय",
     "text_mr": "2. निर्णय",
     "text_gu": "2. નિર્ણયો"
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
     "text_hi": "साक्ष्य: पिछले चार तिमाहियों के लिए कार्यवृत्त, निर्णयों को पूरा होने तक ट्रेस किया गया।",
     "text_mr": "पुरावे: मागील चार तिमाहीच्या कार्यवृत्तांतातील नोंदी, पूर्णत्वापर्यंत पोहोचलेले निर्णय.",
     "text_gu": "પુરાવા: છેલ્લા ચાર ત્રિમાસિક માટેની મિનિટ્સ, પૂર્ણતા સુધી ટ્રેસ કરેલ નિર્ણયો."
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
     "text_hi": "1. रजिस्टर",
     "text_mr": "1. नोंदवही",
     "text_gu": "1. રજિસ્ટર"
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
     "text_hi": "2. अनुशासन",
     "text_mr": "2. शिस्त",
     "text_gu": "2. શિસ્ત"
    },
    {
     "type": "p",
     "text": "Applications are filed at least ninety days before expiry and the filing is confirmed in writing to the head of the institution.",
     "exemplar": true,
     "text_hi": "आवेदन समाप्त होने से कम से कम नब्बे दिन पहले दायर किए जाते हैं और फाइलिंग की पुष्टि संस्थान के प्रमुख को लिखित रूप में की जाती है।",
     "text_mr": "मुदत संपण्यापूर्वी किमान ९० दिवस अर्ज दाखल केले जातात आणि संस्थेच्या प्रमुखांना लेखी स्वरूपात याची पुष्टी दिली जाते.",
     "text_gu": "સમાપ્તિના ઓછામાં ઓછા 90 દિવસ પહેલાં અરજીઓ દાખલ કરવામાં આવે છે અને સંસ્થાના વડાને લેખિતમાં તેની પુષ્ટિ કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: originals on site, none expired, renewals filed inside the lead time.",
     "text_hi": "साक्ष्य: साइट पर मूल प्रतियां, कोई समाप्त नहीं, नवीनीकरण लीड टाइम के भीतर दायर।",
     "text_mr": "पुरावे: मूळ प्रती जागेवर उपलब्ध, कोणतीही मुदत संपलेली नाही, नूतनीकरण वेळेत दाखल केले.",
     "text_gu": "પુરાવા: સાઇટ પર મૂળ નકલો, કોઈની પણ મુદત પૂરી થઈ નથી, નિર્ધારિત સમયમર્યાદામાં રિન્યુઅલ માટે અરજીઓ દાખલ કરવામાં આવી છે."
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
     "text_hi": "1. पर्यावरणीय",
     "text_mr": "1. पर्यावरणीय",
     "text_gu": "1. પર્યાવરણીય"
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
     "text_hi": "2. सामाजिक",
     "text_mr": "2. सामाजिक",
     "text_gu": "2. સામાજિક"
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
     "text_hi": "3. शासन",
     "text_mr": "3. प्रशासन",
     "text_gu": "3. ગવર્નન્સ"
    },
    {
     "type": "p",
     "text": "Board or management review of the above at least annually, with minutes.",
     "exemplar": true,
     "text_hi": "बोर्ड या प्रबंधन द्वारा उपरोक्त की कम से कम वार्षिक समीक्षा, कार्यवृत्त के साथ।",
     "text_mr": "वरील बाबींचा मंडळ किंवा व्यवस्थापनाकडून किमान वार्षिक आढावा घेतला जातो, सोबत कार्यवृत्त.",
     "text_gu": "બોર્ડ અથવા મેનેજમેન્ટ દ્વારા ઉપરોક્ત બાબતોની ઓછામાં ઓછી વાર્ષિક સમીક્ષા, મિનિટ્સ સાથે."
    },
    {
     "type": "evidence",
     "text": "Evidence: baseline measured, targets set, annual review minuted.",
     "text_hi": "साक्ष्य: बेसलाइन मापी गई, लक्ष्य निर्धारित, वार्षिक समीक्षा कार्यवृत्त।",
     "text_mr": "पुरावे: बेसलाइन मोजली, उद्दिष्टे निश्चित केली, वार्षिक आढाव्याचे कार्यवृत्त.",
     "text_gu": "પુરાવા: બેઝલાઇન માપવામાં આવી, લક્ષ્યો નક્કી કરાયા, વાર્ષિક સમીક્ષા મિનિટ્સમાં નોંધાઈ."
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
     "text_hi": "1. रोकथाम",
     "text_mr": "1. प्रतिबंध",
     "text_gu": "1. નિવારણ"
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
     ],
     "items_mr": [
      "कॉरिडॉर आणि पायऱ्या मोकळ्या ठेवल्या जातात.",
      "अग्निसुरक्षा निर्गमने अनलॉक आणि चिन्हांकित केलेली आहेत.",
      "विद्युत भार नियंत्रित, कोणतेही डेझी चेन्स नाहीत.",
      "धूम्रपान निषिद्ध; ऑक्सिजन क्षेत्रे चिन्हांकित."
     ],
     "items_gu": [
      "કોરિડોર અને સીડીઓ સાફ રાખવામાં આવે છે.",
      "ફાયર એક્ઝિટ ખુલ્લા અને સાઇન કરેલા છે.",
      "ઇલેક્ટ્રિકલ લોડ નિયંત્રિત છે, કોઈ ડેઝી ચેઇન નથી.",
      "ધૂમ્રપાન નહીં; ઓક્સિજન વિસ્તારો ચિહ્નિત છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Equipment",
     "text_hi": "2. उपकरण",
     "text_mr": "2. उपकरणे",
     "text_gu": "2. સાધનો"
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
     "text_hi": "3. ड्रिल",
     "text_mr": "3. सराव",
     "text_gu": "3. ડ્રિલ્સ"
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
     "text_hi": "साक्ष्य: फायर NOC, उपकरण रिकॉर्ड, वर्ष में दो ड्रिल अवलोकन पर कार्रवाई के साथ।",
     "text_mr": "पुरावे: अग्निसुरक्षा NOC, उपकरणांच्या नोंदी, वर्षातील दोन सराव आणि निरीक्षणांवर केलेली कारवाई.",
     "text_gu": "પુરાવા: ફાયર NOC, સાધનોનો રેકોર્ડ, વર્ષમાં બે ડ્રિલ અને તેના અવલોકનો પર લેવાયેલી કાર્યવાહી."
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
     "text_hi": "1. रजिस्टर",
     "text_mr": "1. नोंदवही",
     "text_gu": "1. રજિસ્ટર"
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
     "text_hi": "2. ब्रेकडाउन",
     "text_mr": "2. बिघाड",
     "text_gu": "2. બ્રેકડાઉન"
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
     "text_hi": "साक्ष्य: रजिस्टर पूरा, कैलिब्रेशन तिथि के बाद उपयोग में कुछ नहीं, ब्रेकडाउन बंद।",
     "text_mr": "पुरावे: नोंदवही पूर्ण, कॅलिब्रेशन तारखेनंतर कोणतीही वस्तू वापरात नाही, बिघाड सोडवले.",
     "text_gu": "પુરાવા: રજિસ્ટર પૂર્ણ છે, કોઈ પણ સાધન તેની કેલિબ્રેશન તારીખ પછી ઉપયોગમાં નથી, બ્રેકડાઉન બંધ કરાયા છે."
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
     "text_hi": "1. बिजली",
     "text_mr": "1. वीज",
     "text_gu": "1. પાવર"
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
     "text_hi": "2. पानी",
     "text_mr": "2. पाणी",
     "text_gu": "2. પાણી"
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
     "text_hi": "साक्ष्य: जनरेटर लोड टेस्ट, पानी की रिपोर्ट, रेंज से बाहर होने पर सुधारात्मक कार्रवाई।",
     "text_mr": "पुरावे: जनरेटर लोड चाचणी, पाण्याच्या अहवाला, श्रेणीबाहेर असल्यास सुधारात्मक कारवाई.",
     "text_gu": "પુરાવા: જનરેટર લોડ ટેસ્ટ, પાણીના રિપોર્ટ, રેન્જની બહાર હોય ત્યાં સુધારાત્મક પગલાં."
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
     "text_hi": "1. पहुंच",
     "text_mr": "1. प्रवेश",
     "text_gu": "1. એક્સેસ"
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
     "text_hi": "2. घटनाएं",
     "text_mr": "2. घटना",
     "text_gu": "2. ઘટનાઓ"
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
     "text_hi": "साक्ष्य: एक्सेस कंट्रोल देखा गया, सुरक्षा रजिस्टर वर्तमान, घटनाओं की समीक्षा की गई।",
     "text_mr": "पुरावे: प्रवेश नियंत्रण पाहिले, सुरक्षा नोंदवही अद्ययावत, घटनांचा आढावा घेतला.",
     "text_gu": "પુરાવા: એક્સેસ કંટ્રોલનું પાલન જોવા મળ્યું, સુરક્ષા રજિસ્ટર અપડેટ છે, ઘટનાઓની સમીક્ષા કરવામાં આવી."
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
     "text_hi": "1. खतरे की पहचान",
     "text_mr": "1. धोक्याची ओळख",
     "text_gu": "1. જોખમ ઓળખ"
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
     "text_hi": "2. कमांड संरचना",
     "text_mr": "2. कमांड रचना",
     "text_gu": "2. કમાન્ડ સ્ટ્રક્ચર"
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
     "text_hi": "3. ड्रिल",
     "text_mr": "3. सराव",
     "text_gu": "3. ડ્રિલ"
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
     "text_hi": "साक्ष्य: योजना स्वीकृत, संपर्क सूची वर्तमान, वर्ष में एक ड्रिल पाठ रिकॉर्ड किए गए।",
     "text_mr": "पुरावे: योजना मंजूर, संपर्क सूची अद्ययावत, वर्षातील एक सराव आणि त्यातील शिकलेले धडे नोंदवले.",
     "text_gu": "પુરાવા: પ્લાન મંજૂર છે, સંપર્ક સૂચિ અપડેટ છે, વર્ષમાં એક ડ્રિલ અને તેમાંથી મળેલા પાઠ નોંધાયા છે."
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
     "text_hi": "1. सत्यापन",
     "text_mr": "1. पडताळणी",
     "text_gu": "1. ચકાસણી"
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
     "text_hi": "2. विशेषाधिकार",
     "text_mr": "2. विशेषाधिकार",
     "text_gu": "2. વિશેષાધિકારો"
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
     "text_hi": "3. नवीनीकरण",
     "text_mr": "3. नूतनीकरण",
     "text_gu": "3. રિન્યુઅલ"
    },
    {
     "type": "p",
     "text": "Privileges are reviewed annually and immediately after any adverse event or lapse in registration.",
     "exemplar": true,
     "text_hi": "विशेषाधिकारों की वार्षिक समीक्षा की जाती है और किसी भी प्रतिकूल घटना या पंजीकरण में चूक के तुरंत बाद।",
     "text_mr": "विशेषाधिकारांचा दरवर्षी आणि कोणत्याही प्रतिकूल घटनेनंतर किंवा नोंदणीतील त्रुटीनंतर त्वरित आढावा घेतला जातो.",
     "text_gu": "વિશેષાધિકારોની વાર્ષિક સમીક્ષા કરવામાં આવે છે અને કોઈપણ પ્રતિકૂળ ઘટના અથવા નોંધણીમાં ચૂક પછી તરત જ સમીક્ષા થાય છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: file for every clinician, registration current, privileges signed by the head of institution.",
     "text_hi": "साक्ष्य: प्रत्येक चिकित्सक के लिए फ़ाइल, पंजीकरण वर्तमान, संस्थान के प्रमुख द्वारा विशेषाधिकारों पर हस्ताक्षर।",
     "text_mr": "पुरावे: प्रत्येक चिकित्सकाची फाईल, नोंदणी अद्ययावत, संस्थेच्या प्रमुखांनी स्वाक्षरी केलेले विशेषाधिकार.",
     "text_gu": "પુરાવા: દરેક ક્લિનિશિયન માટે ફાઇલ, નોંધણી અપડેટ છે, સંસ્થાના વડા દ્વારા વિશેષાધિકારો પર સહી કરાયેલ છે."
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
     "text_hi": "1. जॉब डिस्क्रिप्शन",
     "text_mr": "1. नोकरीचे वर्णन",
     "text_gu": "1. જોબ ડિસ્ક્રિપ્શન"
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
     "text_hi": "2. इंडक्शन चेकलिस्ट",
     "text_mr": "2. इंडक्शन चेकलिस्ट",
     "text_gu": "2. ઇન્ડક્શન ચેકલિસ્ટ"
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
     "text_hi": "साक्ष्य: कर्मचारी द्वारा जॉब डिस्क्रिप्शन पर हस्ताक्षर, स्वतंत्र अभ्यास से पहले इंडक्शन चेकलिस्ट पूरी।",
     "text_mr": "पुरावे: कर्मचाऱ्याने स्वाक्षरी केलेले नोकरीचे वर्णन, स्वतंत्र सराव करण्यापूर्वी इंडक्शन चेकलिस्ट पूर्ण.",
     "text_gu": "પુરાવા: કર્મચારી દ્વારા જોબ ડિસ્ક્રિપ્શન પર સહી કરાયેલ છે, સ્વતંત્ર પ્રેક્ટિસ પહેલાં ઇન્ડક્શન ચેકલિસ્ટ પૂર્ણ છે."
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
     "text_hi": "1. कैलेंडर",
     "text_mr": "1. दिनदर्शिका",
     "text_gu": "1. કેલેન્ડર"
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
     "text_hi": "2. उपस्थिति",
     "text_mr": "2. उपस्थिती",
     "text_gu": "2. હાજરી"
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
     "text_hi": "3. प्रभावशीलता",
     "text_mr": "3. परिणामकारकता",
     "text_gu": "3. અસરકારકતા"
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
     "text_hi": "साक्ष्य: वर्ष के लिए कैलेंडर, उपस्थिति पत्रक, पूर्व और बाद के स्कोर, एक प्रभावशीलता मूल्यांकन।",
     "text_mr": "पुरावे: वर्षाची दिनदर्शिका, उपस्थिती पत्रके, आधीचे आणि नंतरचे गुण, एक परिणामकारकतेचे मूल्यमापन.",
     "text_gu": "પુરાવા: વર્ષ માટેનું કેલેન્ડર, હાજરીની શીટ્સ, પ્રી અને પોસ્ટ સ્કોર, એક અસરકારકતા મૂલ્યાંકન."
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
     "text_hi": "1. कर्मचारी",
     "text_mr": "1. कर्मचारी",
     "text_gu": "1. કર્મચારી"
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
     "text_hi": "2. मूल्यांकन",
     "text_mr": "2. मूल्यमापन",
     "text_gu": "2. મૂલ્યાંકન"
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
     "text_hi": "3. विकास योजना",
     "text_mr": "3. विकास योजना",
     "text_gu": "3. ડેવલપમેન્ટ પ્લાન"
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
     "text_hi": "साक्ष्य: पिछले वर्ष के लिए प्रत्येक कर्मचारी के लिए मूल्यांकन, दोनों द्वारा हस्ताक्षरित।",
     "text_mr": "पुरावे: मागील वर्षासाठी प्रत्येक कर्मचाऱ्याचे मूल्यमापन, दोघांची स्वाक्षरी.",
     "text_gu": "પુરાવા: છેલ્લા વર્ષ માટે દરેક કર્મચારીનું મૂલ્યાંકન, બંને દ્વારા સહી કરાયેલ છે."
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
     "text_hi": "1. पूर्व-रोजगार",
     "text_mr": "1. रोजगारापूर्वी",
     "text_gu": "1. પ્રી-એમ્પ્લોયમેન્ટ"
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
     "text_hi": "2. पोस्ट-एक्सपोज़र",
     "text_mr": "2. संपर्कानंतर",
     "text_gu": "2. પોસ્ટ-એક્સપોઝર"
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
     "text_hi": "साक्ष्य: सभी नैदानिक कर्मचारियों के लिए स्वास्थ्य रिकॉर्ड, टीकाकरण वर्तमान, पोस्ट-एक्सपोज़र फॉलो-अप पूरा।",
     "text_mr": "पुरावे: सर्व क्लिनिकल कर्मचाऱ्यांचे आरोग्य रेकॉर्ड, लसीकरण अद्ययावत, संपर्कानंतरचे फॉलो-अप पूर्ण.",
     "text_gu": "પુરાવા: તમામ ક્લિનિકલ સ્ટાફ માટે આરોગ્ય રેકોર્ડ, રસીકરણ અપડેટ છે, પોસ્ટ-એક્સપોઝર ફોલો-અપ પૂર્ણ થયું છે."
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
     "text_hi": "1. रोस्टर",
     "text_mr": "1. रोस्टर",
     "text_gu": "1. રોસ્ટર"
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
     "text_hi": "2. हैंडओवर",
     "text_mr": "2. हस्तांतरण",
     "text_gu": "2. હેન્ડઓવર"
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
     "text_hi": "साक्ष्य: रोस्टर प्रदर्शित, प्रत्येक शिफ्ट में हैंडओवर रिकॉर्ड किया गया, स्टाफिंग योजना से मेल खाती है।",
     "text_mr": "पुरावे: रोस्टर प्रदर्शित, प्रत्येक शिफ्टमध्ये हस्तांतरण नोंदवले, कर्मचारी वर्ग योजनेनुसार.",
     "text_gu": "પુરાવા: રોસ્ટર પ્રદર્શિત છે, દરેક શિફ્ટમાં હેન્ડઓવર નોંધાયેલ છે, સ્ટાફિંગ પ્લાન મુજબ છે."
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
     "text_hi": "1. सामग्री",
     "text_mr": "1. आशय",
     "text_gu": "1. સામગ્રી"
    },
    {
     "type": "p",
     "text": "Every record contains identification, assessment, plan, progress notes, investigations, consent and the discharge summary.",
     "exemplar": true,
     "text_hi": "प्रत्येक रिकॉर्ड में पहचान, मूल्यांकन, योजना, प्रगति नोट्स, जांच, सहमति और डिस्चार्ज सारांश शामिल है।",
     "text_mr": "प्रत्येक रेकॉर्डमध्ये ओळख, मूल्यमापन, योजना, प्रगती नोंदी, तपासण्या, संमती आणि डिस्चार्ज सारांश असतो.",
     "text_gu": "દરેક રેકોર્ડમાં ઓળખ, મૂલ્યાંકન, પ્લાન, પ્રગતિ નોંધો, તપાસ, સંમતિ અને ડિસ્ચાર્જ સારાંશ હોય છે."
    },
    {
     "type": "h2",
     "text": "2. Filing",
     "text_hi": "2. फाइलिंग",
     "text_mr": "2. फाईलिंग",
     "text_gu": "2. ફાઇલિંગ"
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
     ],
     "items_mr": [
      "डिस्चार्जच्या नमूद केलेल्या वेळेत दाखल.",
      "मानक क्रमाने एकत्र केलेले आणि त्रुटी सूचीनुसार तपासलेले.",
      "त्रुटी लक्ष्य तारखेसह विभागाकडे परत."
     ],
     "items_gu": [
      "ડિસ્ચાર્જના નિર્ધારિત સમયની અંદર ફાઇલ કરાયેલ છે.",
      "પ્રમાણભૂત ક્રમમાં ગોઠવાયેલ અને ખામીઓની સૂચિ સામે તપાસાયેલ છે.",
      "ખામીઓ લક્ષ્ય તારીખ સાથે વિભાગને પરત કરવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "3. Access",
     "text_hi": "3. पहुंच",
     "text_mr": "3. प्रवेश",
     "text_gu": "3. એક્સેસ"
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
     "text_hi": "4. प्रतिधारण",
     "text_mr": "4. धारणा",
     "text_gu": "4. જાળવણી"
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
     "text_hi": "साक्ष्य: लक्ष्य के भीतर फाइलिंग बैकलॉग, एक्सेस लॉग, प्रतिधारण अनुसूची स्वीकृत, विनाश रजिस्टर।",
     "text_mr": "पुरावे: लक्ष्य वेळेत फाईलिंग बॅकलॉग, प्रवेश लॉग, धारणा वेळापत्रक मंजूर, विनाश नोंदवही.",
     "text_gu": "પુરાવા: લક્ષ્યની અંદર ફાઇલિંગ બેકલોગ, એક્સેસ લોગ, જાળવણી શેડ્યૂલ મંજૂર, વિનાશ રજિસ્ટર."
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
     "text_hi": "1. नियंत्रण",
     "text_mr": "1. नियंत्रणे",
     "text_gu": "1. નિયંત્રણો"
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
     ],
     "items_mr": [
      "रेकॉर्ड्ससाठी भूमिका-आधारित प्रवेश, वार्षिक आढावा.",
      "पासवर्ड सामायिक न करणे; अनुपस्थित असताना स्क्रीन लॉक करणे.",
      "कागदी रेकॉर्ड स्वाक्षरी-बाहेर नोंदवहीत असलेल्या लॉक केलेल्या खोलीत साठवले जातात.",
      "रिस्टोअरसाठी बॅकअपची चाचणी."
     ],
     "items_gu": [
      "રેકોર્ડ્સ માટે રોલ-આધારિત એક્સેસ, વાર્ષિક સમીક્ષા.",
      "પાસવર્ડ શેર કરાતા નથી; જ્યારે કોઈ હાજર ન હોય ત્યારે સ્ક્રીન લૉક હોય છે.",
      "પેપર રેકોર્ડ્સ સહી-આઉટ રજિસ્ટર સાથે લૉક કરેલા રૂમમાં સંગ્રહિત હોય છે.",
      "રિસ્ટોર માટે બેકઅપનું પરીક્ષણ કરાયેલ છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Breach",
     "text_hi": "2. उल्लंघन",
     "text_mr": "2. भंग",
     "text_gu": "2. ભંગ"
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
     "text_hi": "साक्ष्य: एक्सेस सूची वर्तमान, साइनिंग-आउट रजिस्टर का उपयोग, एक रीस्टोर का परीक्षण किया गया, उल्लंघन प्रलेखित।",
     "text_mr": "पुरावे: प्रवेश सूची अद्ययावत, स्वाक्षरी-बाहेर नोंदवही वापरली, एक रिस्टोअर चाचणी, उल्लंघने दस्तऐवजीकरण.",
     "text_gu": "પુરાવા: એક્સેસ સૂચિ અપડેટ છે, સહી-આઉટ રજિસ્ટરનો ઉપયોગ થયો છે, એક રિસ્ટોરનું પરીક્ષણ કરાયું છે, ભંગ દસ્તાવેજીકૃત છે."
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
     "text_hi": "1. नमूना",
     "text_mr": "1. नमुना",
     "text_gu": "1. નમૂનો"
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
     "text_hi": "2. चेकलिस्ट",
     "text_mr": "2. चेकलिस्ट",
     "text_gu": "2. ચેકલિસ્ટ"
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
     "text_hi": "3. स्कोर",
     "text_mr": "3. गुण",
     "text_gu": "3. સ્કોર"
    },
    {
     "type": "p",
     "text": "Record the percentage complete, the commonest deficiency and the action taken with the department.",
     "exemplar": true,
     "text_hi": "पूर्ण प्रतिशत, सबसे आम कमी और विभाग के साथ की गई कार्रवाई रिकॉर्ड करें।",
     "text_mr": "पूर्ण टक्केवारी, सर्वात सामान्य त्रुटी आणि विभागासोबत घेतलेली कारवाई नोंदवा.",
     "text_gu": "પૂર્ણતાની ટકાવારી, સૌથી સામાન્ય ખામી અને વિભાગ સાથે લેવાયેલી કાર્યવાહી નોંધો."
    },
    {
     "type": "evidence",
     "text": "Evidence: monthly audits for a quarter, scores trending, deficiencies fed back.",
     "text_hi": "साक्ष्य: एक तिमाही के लिए मासिक ऑडिट, स्कोर ट्रेंडिंग, कमियां फीडबैक।",
     "text_mr": "पुरावे: तिमाहीसाठी मासिक ऑडिट, गुण ट्रेंडिंग, त्रुटींचा फीडबॅक.",
     "text_gu": "પુરાવા: એક ક્વાર્ટર માટે માસિક ઓડિટ, સ્કોરનો ટ્રેન્ડ, ખામીઓ અંગે ફીડબેક અપાયેલ છે."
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
