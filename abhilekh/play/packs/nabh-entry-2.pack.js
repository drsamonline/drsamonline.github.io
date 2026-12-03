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
     "text": "1. Scope",
     "text_hi": "1. दायरा",
     "text_mr": "1. व्याप्ती",
     "text_gu": "1. વ્યાપ"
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
     "text": "2. Admission",
     "text_hi": "2. प्रवेश",
     "text_mr": "2. प्रवेश",
     "text_gu": "2. પ્રવેશ"
    },
    {
     "type": "list",
     "items": [
      "Patients within the scope are admitted.",
      "Patients outside the scope receive first aid and are referred on the referral form.",
      "The admission decision is recorded with the reason."
     ],
     "exemplar": true,
     "items_hi": [
      "दायरे के भीतर के मरीजों को भर्ती किया जाता है।",
      "दायरे से बाहर के मरीजों को प्राथमिक उपचार दिया जाता है और रेफरल फॉर्म पर रेफर किया जाता है।",
      "प्रवेश के निर्णय को कारण सहित दर्ज किया जाता है।"
     ],
     "items_mr": [
      "व्याप्तीच्या अंतर्गत असलेल्या रुग्णांना दाखल केले जाते.",
      "व्याप्तीच्या बाहेरील रुग्णांना प्रथम उपचार दिले जातात आणि संदर्भ फॉर्मद्वारे पुढील उपचारांसाठी पाठवले जाते.",
      "प्रवेशाचा निर्णय कारणासह नोंदवला जातो."
     ],
     "items_gu": [
      "વ્યાપમાં આવતા દર્દીઓને દાખલ કરવામાં આવે છે.",
      "વ્યાપની બહારના દર્દીઓને પ્રાથમિક સારવાર આપવામાં આવે છે અને રેફરલ ફોર્મ પર રેફર કરવામાં આવે છે.",
      "પ્રવેશનો નિર્ણય કારણ સાથે નોંધવામાં આવે છે."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: scope displayed, admission register with reasons, referral forms for out-of-scope patients.",
     "text_hi": "साक्ष्य: प्रदर्शित दायरा, कारणों के साथ प्रवेश रजिस्टर, दायरे से बाहर के मरीजों के लिए रेफरल फॉर्म।",
     "text_mr": "पुरावा: व्याप्ती प्रदर्शित केलेली, कारणांसह प्रवेश नोंदवही, व्याप्तीच्या बाहेरील रुग्णांसाठी संदर्भ फॉर्म.",
     "text_gu": "પુરાવા: દર્શાવેલ વ્યાપ, કારણો સાથે પ્રવેશ રજિસ્ટર, વ્યાપ બહારના દર્દીઓ માટે રેફરલ ફોર્મ."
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
     "text": "1. Time frames",
     "text_hi": "1. समय-सीमा",
     "text_mr": "1. कालमर्यादा",
     "text_gu": "1. સમયમર્યાદા"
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
     "text": "2. Content",
     "text_hi": "2. सामग्री",
     "text_mr": "2. आशय",
     "text_gu": "2. વિષયવસ્તુ"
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
     "exemplar": true,
     "items_hi": [
      "वर्तमान शिकायत और इतिहास।",
      "वाइटल्स के साथ जांच।",
      "दर्द और पोषण स्क्रीनिंग।",
      "गिरने और दबाव के अल्सर का जोखिम।",
      "योजना दर्ज की गई और समझाई गई।"
     ],
     "items_mr": [
      "मुख्य तक्रार आणि इतिहास.",
      "जीवनदायी लक्षणांसह तपासणी.",
      "वेदना आणि पोषण तपासणी.",
      "पडण्याचा आणि प्रेशर अल्सरचा धोका.",
      "योजना नोंदवली आणि समजावून सांगितली."
     ],
     "items_gu": [
      "રજૂ થતી ફરિયાદ અને ઇતિહાસ.",
      "વાઇટલ્સ સાથે તપાસ.",
      "પીડા અને પોષણ તપાસ.",
      "પડવાનું અને પ્રેશર અલ્સરનું જોખમ.",
      "યોજના નોંધવામાં આવી છે અને સમજાવવામાં આવી છે."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: records showing assessment inside the stated time and re-assessment at the stated frequency.",
     "text_hi": "साक्ष्य: बताए गए समय के भीतर मूल्यांकन और बताए गए अंतराल पर पुनः मूल्यांकन दिखाने वाले रिकॉर्ड।",
     "text_mr": "पुरावा: नमूद केलेल्या वेळेत तपासणी आणि नमूद केलेल्या वारंवारतेनुसार पुनर्मूल्यांकन दर्शविणारे रेकॉर्ड.",
     "text_gu": "પુરાવા: દર્શાવેલ સમયની અંદર મૂલ્યાંકન અને દર્શાવેલ આવર્તન પર પુનઃમૂલ્યાંકન દર્શાવતા રેકોર્ડ્સ."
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
     "text": "1. Form",
     "text_hi": "1. फॉर्म",
     "text_mr": "1. स्वरूप",
     "text_gu": "1. ફોર્મ"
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
     "text": "Evidence: referral register and completed forms.",
     "text_hi": "साक्ष्य: रेफरल रजिस्टर और भरे गए फॉर्म।",
     "text_mr": "पुरावा: संदर्भ नोंदवही आणि पूर्ण केलेले फॉर्म.",
     "text_gu": "પુરાવા: રેફરલ રજિસ્ટર અને ભરેલા ફોર્મ."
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
     "text": "1. Process",
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
    },
    {
     "type": "list",
     "items": [
      "Discharge decided by the treating doctor and recorded.",
      "Summary given to the patient in a language they understand.",
      "Medication, follow-up and warning signs explained and recorded."
     ],
     "exemplar": true,
     "items_hi": [
      "इलाज करने वाले डॉक्टर द्वारा डिस्चार्ज का निर्णय लिया जाता है और दर्ज किया जाता है।",
      "मरीज को उनकी समझ में आने वाली भाषा में सारांश दिया जाता है।",
      "दवा, फॉलो-अप और चेतावनी के संकेतों को समझाया और दर्ज किया जाता है।"
     ],
     "items_mr": [
      "उपचार करणाऱ्या डॉक्टरांनी डिस्चार्जचा निर्णय घेतला आणि तो नोंदवला.",
      "रुग्णाला समजेल अशा भाषेत सारांश दिला जातो.",
      "औषधे, फॉलो-अप आणि धोक्याची लक्षणे समजावून सांगितली आणि नोंदवली जातात."
     ],
     "items_gu": [
      "સારવાર કરતા ડૉક્ટર દ્વારા ડિસ્ચાર્જનો નિર્ણય લેવામાં આવે છે અને નોંધવામાં આવે છે.",
      "દર્દીને તેઓ સમજી શકે તેવી ભાષામાં સારાંશ આપવામાં આવે છે.",
      "દવાઓ, ફોલો-અપ અને ચેતવણીના ચિહ્નો સમજાવવામાં આવ્યા છે અને નોંધવામાં આવ્યા છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Summary",
     "text_hi": "2. सारांश",
     "text_mr": "2. सारांश",
     "text_gu": "2. સારાંશ"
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
     "text": "Evidence: summaries complete and signed; patient able to state follow-up.",
     "text_hi": "साक्ष्य: सारांश पूर्ण और हस्ताक्षरित; मरीज फॉलो-अप बताने में सक्षम।",
     "text_mr": "पुरावा: सारांश पूर्ण आणि स्वाक्षरी केलेले; रुग्ण फॉलो-अप सांगण्यास सक्षम.",
     "text_gu": "પુરાવા: સારાંશ સંપૂર્ણ અને સહી કરેલા; દર્દી ફોલો-અપ જણાવી શકે છે."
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
     "text": "Evidence: consent in every applicable record.",
     "text_hi": "साक्ष्य: हर लागू रिकॉर्ड में सहमति।",
     "text_mr": "पुरावा: प्रत्येक लागू होणाऱ्या रेकॉर्डमध्ये संमती.",
     "text_gu": "પુરાવા: દરેક લાગુ પડતા રેકોર્ડમાં સંમતિ."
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
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
    },
    {
     "type": "list",
     "items": [
      "Code blue called and basic life support started.",
      "Team attends within the stated time.",
      "Event documented and reviewed."
     ],
     "exemplar": true,
     "items_hi": [
      "कोड ब्लू कॉल किया गया और बेसिक लाइफ सपोर्ट शुरू किया गया।",
      "टीम बताए गए समय के भीतर पहुंचती है।",
      "घटना का दस्तावेजीकरण और समीक्षा की गई।"
     ],
     "items_mr": [
      "कोड ब्लू बोलावला आणि मूलभूत जीवनरक्षक उपाय सुरू केले.",
      "नमूद केलेल्या वेळेत टीम उपस्थित राहते.",
      "घटनेचे दस्तऐवजीकरण आणि पुनरावलोकन केले."
     ],
     "items_gu": [
      "કોડ બ્લુ બોલાવવામાં આવ્યો અને બેઝિક લાઇફ સપોર્ટ શરૂ કરવામાં આવ્યો.",
      "ટીમ દર્શાવેલ સમયમાં હાજરી આપે છે.",
      "ઘટના દસ્તાવેજીકૃત અને સમીક્ષા કરવામાં આવી છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Crash cart",
     "text_hi": "2. क्रैश कार्ट",
     "text_mr": "2. क्रॅश कार्ट",
     "text_gu": "2. ક્રેશ કાર્ટ"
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
     "text": "Evidence: daily checklist and code blue register.",
     "text_hi": "साक्ष्य: दैनिक चेकलिस्ट और कोड ब्लू रजिस्टर।",
     "text_mr": "पुरावा: दैनंदिन चेकलिस्ट आणि कोड ब्लू नोंदवही.",
     "text_gu": "પુરાવા: દૈનિક ચેકલિસ્ટ અને કોડ બ્લુ રજિસ્ટર."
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
     "text": "1. Storage",
     "text_hi": "1. भंडारण",
     "text_mr": "1. साठवणूक",
     "text_gu": "1. સંગ્રહ"
    },
    {
     "type": "list",
     "items": [
      "Temperature and humidity recorded.",
      "Expiry checked monthly.",
      "High-alert medicines stored apart."
     ],
     "exemplar": true,
     "items_hi": [
      "तापमान और आर्द्रता दर्ज की गई।",
      "मासिक रूप से एक्सपायरी जांची गई।",
      "हाई-अलर्ट दवाएं अलग रखी गई।"
     ],
     "items_mr": [
      "तापमान आणि आर्द्रता नोंदवली.",
      "दरमहा मुदत संपण्याची तपासणी.",
      "उच्च-धोक्याची औषधे वेगळी ठेवली."
     ],
     "items_gu": [
      "તાપમાન અને ભેજ નોંધવામાં આવ્યા છે.",
      "દર મહિને એક્સપાયરી તપાસવામાં આવે છે.",
      "હાઈ-એલર્ટ દવાઓ અલગ રાખવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Prescribing and administration",
     "text_hi": "2. पर्ची लिखना और प्रशासन",
     "text_mr": "2. प्रिस्क्रिप्शन आणि प्रशासन",
     "text_gu": "2. પ્રિસ્ક્રાઇબિંગ અને વહીવટ"
    },
    {
     "type": "list",
     "items": [
      "Prescriptions legible, dated and signed.",
      "Screened before dispensing.",
      "Administered dose recorded at the time.",
      "Errors reported on the incident form."
     ],
     "exemplar": true,
     "items_hi": [
      "पर्ची पढ़ने योग्य, दिनांकित और हस्ताक्षरित।",
      "दवा देने से पहले जांच की गई।",
      "दी गई खुराक उसी समय दर्ज की गई।",
      "घटना फॉर्म पर त्रुटियों की रिपोर्ट की गई।"
     ],
     "items_mr": [
      "प्रिस्क्रिप्शन वाचनीय, दिनांकित आणि स्वाक्षरी केलेले.",
      "औषध देण्यापूर्वी तपासणी.",
      "दिलेल्या डोसची नोंद त्याच वेळी केली.",
      "घटनेच्या फॉर्मवर त्रुटी नोंदवल्या."
     ],
     "items_gu": [
      "પ્રિસ્ક્રિપ્શન વાંચી શકાય તેવા, તારીખવાળા અને સહી કરેલા છે.",
      "વિતરણ કરતા પહેલા તપાસવામાં આવે છે.",
      "તે સમયે આપવામાં આવેલ ડોઝ નોંધવામાં આવ્યો છે.",
      "ઘટના ફોર્મ પર ભૂલો નોંધવામાં આવી છે."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: temperature log, expiry check, dispensing register, medication records signed.",
     "text_hi": "साक्ष्य: तापमान लॉग, एक्सपायरी जांच, डिस्पेंसिंग रजिस्टर, हस्ताक्षरित दवा रिकॉर्ड।",
     "text_mr": "पुरावा: तापमान लॉग, मुदत समाप्ती तपासणी, औषध वितरण नोंदवही, स्वाक्षरी केलेले औषध रेकॉर्ड.",
     "text_gu": "પુરાવા: તાપમાન લોગ, એક્સપાયરી તપાસ, વિતરણ રજિસ્ટર, સહી કરેલા દવાઓના રેકોર્ડ."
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
     "text": "Evidence: charter displayed and translated.",
     "text_hi": "साक्ष्य: चार्ट प्रदर्शित और अनुवादित।",
     "text_mr": "पुरावा: सनद प्रदर्शित केलेली आणि अनुवादित.",
     "text_gu": "પુરાવા: ચાર્ટર પ્રદર્શિત અને અનુવાદિત."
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
     "text": "Evidence: register current, one complaint traced end to end.",
     "text_hi": "साक्ष्य: रजिस्टर अद्यतित, एक शिकायत शुरू से अंत तक खोजी गई।",
     "text_mr": "पुरावा: नोंदवही अद्ययावत, एक तक्रार सुरुवातीपासून शेवटपर्यंत तपासली.",
     "text_gu": "પુરાવા: રજિસ્ટર વર્તમાન, એક ફરિયાદ શરૂઆતથી અંત સુધી ટ્રેસ કરવામાં આવી છે."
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
     "text": "1. Hand hygiene",
     "text_hi": "1. हाथ की स्वच्छता",
     "text_mr": "1. हात स्वच्छतेची काळजी",
     "text_gu": "1. હાથની સ્વચ્છતા"
    },
    {
     "type": "p",
     "text": "Five moments, alcohol rub or soap and water, observed monthly.",
     "exemplar": true,
     "text_hi": "पांच क्षण, अल्कोहल रब या साबुन और पानी, मासिक रूप से देखे गए।",
     "text_mr": "पाच क्षण, अल्कोहोल रब किंवा साबण आणि पाणी, दरमहा निरीक्षण.",
     "text_gu": "પાંચ ક્ષણો, આલ્કોહોલ રબ અથવા સાબુ અને પાણી, દર મહિને જોવામાં આવે છે."
    },
    {
     "type": "h2",
     "text": "2. Waste",
     "text_hi": "2. कचरा",
     "text_mr": "2. कचरा",
     "text_gu": "2. કચરો"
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
     "text": "3. Cleaning",
     "text_hi": "3. सफाई",
     "text_mr": "3. स्वच्छता",
     "text_gu": "3. સફાઈ"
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
     "text": "Evidence: hand hygiene observations, waste register, cleaning log.",
     "text_hi": "साक्ष्य: हाथ की स्वच्छता अवलोकन, कचरा रजिस्टर, सफाई लॉग।",
     "text_mr": "पुरावा: हात स्वच्छतेचे निरीक्षण, कचरा नोंदवही, स्वच्छता लॉग.",
     "text_gu": "પુરાવા: હાથની સ્વચ્છતા અવલોકનો, કચરાનું રજિસ્ટર, સફાઈ લોગ."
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
     "text": "1. Report",
     "text_hi": "1. रिपोर्ट",
     "text_mr": "1. अहवाल",
     "text_gu": "1. રિપોર્ટ"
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
     "text": "2. Follow-up",
     "text_hi": "2. फॉलो-अप",
     "text_mr": "2. फॉलो-अप",
     "text_gu": "2. ફોલો-અપ"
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
     "text": "Evidence: register with entries traced to a CAPA and closure.",
     "text_hi": "साक्ष्य: CAPA और समापन तक प्रविष्टियों वाला रजिस्टर।",
     "text_mr": "पुरावा: CAPA आणि समाप्तीपर्यंत तपासलेल्या नोंदी असलेली नोंदवही.",
     "text_gu": "પુરાવા: CAPA અને ક્લોઝર સુધી ટ્રેસ કરેલી એન્ટ્રીઓ સાથેનું રજિસ્ટર."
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
     "text": "1. Problem and cause",
     "text_hi": "1. समस्या और कारण",
     "text_mr": "1. समस्या आणि कारण",
     "text_gu": "1. સમસ્યા અને કારણ"
    },
    {
     "type": "p",
     "text": "State the problem with the data, then the cause identified.",
     "exemplar": true,
     "text_hi": "डेटा के साथ समस्या बताएं, फिर पहचाना गया कारण।",
     "text_mr": "डेटासह समस्या सांगा, नंतर ओळखलेले कारण.",
     "text_gu": "ડેટા સાથે સમસ્યા જણાવો, પછી કારણ ઓળખવામાં આવ્યું છે."
    },
    {
     "type": "h2",
     "text": "2. Action",
     "text_hi": "2. कार्रवाई",
     "text_mr": "2. कृती",
     "text_gu": "2. પગલાં"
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
     "text": "3. Effectiveness",
     "text_hi": "3. प्रभावशीलता",
     "text_mr": "3. परिणामकारकता",
     "text_gu": "3. અસરકારકતા"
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
     "text": "Evidence: one CAPA closed with an effectiveness check.",
     "text_hi": "साक्ष्य: प्रभावशीलता जांच के साथ एक CAPA बंद।",
     "text_mr": "पुरावा: परिणामकारकतेच्या तपासणीसह एक CAPA बंद केले.",
     "text_gu": "પુરાવા: અસરકારકતા તપાસ સાથે એક CAPA બંધ કરવામાં આવ્યું છે."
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
     "text": "1. Audit",
     "text_hi": "1. ऑडिट",
     "text_mr": "1. ऑडिट",
     "text_gu": "1. ઓડિટ"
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
     "text": "2. Indicators",
     "text_hi": "2. संकेतक",
     "text_mr": "2. सूचक",
     "text_gu": "2. સૂચકાંકો"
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
     "text": "Evidence: at least one audit per quarter and three months of indicator data.",
     "text_hi": "साक्ष्य: प्रति तिमाही कम से कम एक ऑडिट और तीन महीने का संकेतक डेटा।",
     "text_mr": "पुरावा: दर तिमाहीत किमान एक ऑडिट आणि तीन महिन्यांचा सूचक डेटा.",
     "text_gu": "પુરાવા: દર ત્રિમાસિકે ઓછામાં ઓછો એક ઓડિટ અને ત્રણ મહિનાનો સૂચક ડેટા."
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
     "text": "1. Organogram",
     "text_hi": "1. संगठन चार्ट",
     "text_mr": "1. रचना",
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
     "text": "2. Committees",
     "text_hi": "2. समितियां",
     "text_mr": "2. समित्या",
     "text_gu": "2. સમિતિઓ"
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
     "text": "Evidence: organogram displayed, constitution orders, minutes at the stated frequency.",
     "text_hi": "साक्ष्य: प्रदर्शित संगठन चार्ट, संविधान आदेश, बताए गए अंतराल पर कार्यवृत्त।",
     "text_mr": "पुरावा: रचना प्रदर्शित केलेली, संविधान आदेश, नमूद केलेल्या वारंवारतेनुसार इतिवृत्त.",
     "text_gu": "પુરાવા: ઓર્ગેનોગ્રામ પ્રદર્શિત, બંધારણના આદેશો, દર્શાવેલ આવર્તન પર મિનિટ્સ."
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
     "text": "1. Register",
     "text_hi": "1. रजिस्टर",
     "text_mr": "1. नोंदवही",
     "text_gu": "1. રજિસ્ટર"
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
     "text": "Evidence: originals on site, none expired.",
     "text_hi": "साक्ष्य: मूल प्रतियां साइट पर, कोई भी एक्सपायर नहीं।",
     "text_mr": "पुरावा: मूळ प्रती साइटवर, कोणतीही मुदत संपलेली नाही.",
     "text_gu": "પુરાવા: મૂળ નકલો સાઇટ પર, કોઈની એક્સપાયરી નથી."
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
     "text": "1. Checks",
     "text_hi": "1. जांच",
     "text_mr": "1. तपासणी",
     "text_gu": "1. તપાસ"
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
     "text": "2. Drill",
     "text_hi": "2. ड्रिल",
     "text_mr": "2. सराव",
     "text_gu": "2. ડ્રિલ"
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
     "text": "Evidence: fire NOC, check records, one drill in the year.",
     "text_hi": "साक्ष्य: फायर NOC, जांच रिकॉर्ड, वर्ष में एक ड्रिल।",
     "text_mr": "पुरावा: अग्निशमन NOC, तपासणी रेकॉर्ड, वर्षात एक सराव.",
     "text_gu": "પુરાવા: ફાયર NOC, તપાસ રેકોર્ડ, વર્ષમાં એક ડ્રિલ."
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
     "text": "1. File",
     "text_hi": "1. फाइल",
     "text_mr": "1. फाईल",
     "text_gu": "1. ફાઇલ"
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
     "text": "2. Induction",
     "text_hi": "2. इंडक्शन",
     "text_mr": "2. इंडक्शन",
     "text_gu": "2. ઇન્ડક્શન"
    },
    {
     "type": "list",
     "items": [
      "Fire and evacuation.",
      "Infection control.",
      "Patient rights.",
      "Incident reporting."
     ],
     "exemplar": true,
     "items_hi": [
      "आग और निकासी।",
      "संक्रमण नियंत्रण।",
      "मरीज के अधिकार।",
      "घटना रिपोर्टिंग।"
     ],
     "items_mr": [
      "आग आणि स्थलांतर.",
      "संसर्ग नियंत्रण.",
      "रुग्णांचे अधिकार.",
      "घटनेची नोंद."
     ],
     "items_gu": [
      "અગ્નિ અને સ્થળાંતર.",
      "ચેપ નિયંત્રણ.",
      "દર્દીના અધિકારો.",
      "ઘટના રિપોર્ટિંગ."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: file for every clinical staff member, induction signed before independent work.",
     "text_hi": "साक्ष्य: हर क्लिनिकल स्टाफ सदस्य के लिए फाइल, स्वतंत्र कार्य से पहले इंडक्शन पर हस्ताक्षर।",
     "text_mr": "पुरावा: प्रत्येक क्लिनिकल कर्मचारी सदस्यासाठी फाईल, स्वतंत्र कामापूर्वी इंडक्शनवर स्वाक्षरी.",
     "text_gu": "પુરાવા: દરેક ક્લિનિકલ સ્ટાફ સભ્ય માટે ફાઇલ, સ્વતંત્ર કાર્ય પહેલાં ઇન્ડક્શન પર સહી."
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
     "text": "1. Register",
     "text_hi": "1. रजिस्टर",
     "text_mr": "1. नोंदवही",
     "text_gu": "1. રજિસ્ટર"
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
     "text": "2. Effectiveness",
     "text_hi": "2. प्रभावशीलता",
     "text_mr": "2. परिणामकारकता",
     "text_gu": "2. અસરકારકતા"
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
     "text": "Evidence: attendance sheets and one effectiveness evaluation.",
     "text_hi": "साक्ष्य: उपस्थिति शीट और एक प्रभावशीलता मूल्यांकन।",
     "text_mr": "पुरावा: उपस्थिती पत्रके आणि एक परिणामकारकतेचे मूल्यांकन.",
     "text_gu": "પુરાવા: હાજરી શીટ્સ અને એક અસરકારકતા મૂલ્યાંકન."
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
     "text": "1. Content",
     "text_hi": "1. सामग्री",
     "text_mr": "1. आशय",
     "text_gu": "1. વિષયવસ્તુ"
    },
    {
     "type": "p",
     "text": "Identification, assessment, plan, progress notes, investigations, consent and discharge summary.",
     "exemplar": true,
     "text_hi": "पहचान, मूल्यांकन, योजना, प्रगति नोट्स, जांच, सहमति और डिस्चार्ज सारांश।",
     "text_mr": "ओळख, मूल्यांकन, योजना, प्रगती नोट्स, तपासण्या, संमती आणि डिस्चार्ज सारांश.",
     "text_gu": "ઓળખ, મૂલ્યાંકન, યોજના, પ્રગતિ નોંધો, તપાસ, સંમતિ અને ડિસ્ચાર્જ સારાંશ."
    },
    {
     "type": "h2",
     "text": "2. Access",
     "text_hi": "2. पहुंच",
     "text_mr": "2. प्रवेश",
     "text_gu": "2. ઍક્સેસ"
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
     "text": "3. Retention",
     "text_hi": "3. प्रतिधारण",
     "text_mr": "3. धारणा",
     "text_gu": "3. જાળવણી"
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
     "text": "Evidence: records filed within target, access controlled, retention approved.",
     "text_hi": "साक्ष्य: लक्ष्य के भीतर दर्ज रिकॉर्ड, नियंत्रित पहुंच, स्वीकृत प्रतिधारण।",
     "text_mr": "पुरावा: लक्ष्य वेळेत रेकॉर्ड फाईल केले, प्रवेश नियंत्रित, धारणा मंजूर.",
     "text_gu": "પુરાવા: લક્ષ્યની અંદર ફાઇલ કરેલા રેકોર્ડ્સ, નિયંત્રિત ઍક્સેસ, મંજૂર જાળવણી."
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
