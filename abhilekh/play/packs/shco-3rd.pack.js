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
     "text": "1. Purpose",
     "text_hi": "1. उद्देश्य",
     "text_mr": "1. उद्देश",
     "text_gu": "1. હેતુ"
    },
    {
     "type": "p",
     "text": "To admit only those patients the hospital can care for, register them accurately, and complete an initial assessment within the time the hospital sets.",
     "exemplar": true,
     "text_hi": "केवल उन मरीजों को भर्ती करना जिनकी अस्पताल देखभाल कर सकता है, उनका सही ढंग से पंजीकरण करना, और अस्पताल द्वारा तय किए गए समय के भीतर प्रारंभिक मूल्यांकन पूरा करना।",
     "text_mr": "रुग्णालयात फक्त अशाच रुग्णांना दाखल करणे ज्यांची काळजी रुग्णालय घेऊ शकते, त्यांची अचूक नोंद करणे आणि रुग्णालय ठरवून दिलेल्या वेळेत प्राथमिक तपासणी पूर्ण करणे.",
     "text_gu": "માત્ર એવા દર્દીઓને દાખલ કરવા કે જેમની સારવાર હોસ્પિટલ કરી શકે, તેમની સચોટ નોંધણી કરવી, અને હોસ્પિટલ દ્વારા નક્કી કરાયેલા સમયમર્યાદામાં પ્રારંભિક આકારણી પૂર્ણ કરવી."
    },
    {
     "type": "h2",
     "text": "2. Scope",
     "text_hi": "2. दायरा",
     "text_mr": "2. व्याप्ती",
     "text_gu": "2. વ્યાપ"
    },
    {
     "type": "p",
     "text": "All out-patient and in-patient registration at the front office, and every admission through casualty or the ward.",
     "exemplar": true,
     "text_hi": "फ्रंट ऑफिस में सभी आउट-पेशेंट और इन-पेशेंट पंजीकरण, और कैजुअल्टी या वार्ड के माध्यम से हर प्रवेश।",
     "text_mr": "फ्रंट ऑफिसमधील सर्व बाह्यरुग्ण आणि आंतरिकरुग्ण नोंदणी, आणि कॅज्युअल्टी किंवा वॉर्डद्वारे होणारे प्रत्येक प्रवेश.",
     "text_gu": "ફ્રન્ટ ઓફિસ ખાતે તમામ આઉટ-પેશન્ટ અને ઇન-પેશન્ટ નોંધણી, અને કેઝ્યુઅલ્ટી અથવા વોર્ડ દ્વારા થતો દરેક એડમિશન."
    },
    {
     "type": "h2",
     "text": "3. Responsibility",
     "text_hi": "3. जिम्मेदारी",
     "text_mr": "3. जबाबदारी",
     "text_gu": "3. જવાબદારી"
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
     "text": "4. Procedure",
     "text_hi": "4. प्रक्रिया",
     "text_mr": "4. प्रक्रिया",
     "text_gu": "4. પ્રક્રિયા"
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
     "exemplar": true,
     "items_hi": [
      "4.1 फ्रंट ऑफिस कम से कम दो पहचानकर्ताओं का उपयोग करके पहचान रिकॉर्ड करता है और एक अद्वितीय अस्पताल नंबर जारी करता है।",
      "4.2 इलाज करने वाला डॉक्टर तय करता है कि क्या अस्पताल आवश्यक देखभाल प्रदान कर सकता है; यदि नहीं, तो मरीज को रेफरल फॉर्म का उपयोग करके रेफर किया जाता है।",
      "4.3 वार्ड में पहुंचने के बताए गए समय के भीतर नर्सिंग मूल्यांकन पूरा किया जाता है।",
      "4.4 मेडिकल मूल्यांकन पूरा किया जाता है और बताए गए समय के भीतर प्रलेखित किया जाता है।",
      "4.5 मरीज या परिवार को अनंतिम निदान, योजना और अनुमानित लागत बताई जाती है।"
     ],
     "items_mr": [
      "4.1 फ्रंट ऑफिस किमान दोन ओळखचिन्हे वापरून ओळख नोंदवते आणि एक युनिक हॉस्पिटल नंबर जारी करते.",
      "4.2 उपचार करणारे डॉक्टर रुग्णालय आवश्यक ती काळजी देऊ शकते की नाही हे ठरवतात; तसे नसल्यास, रुग्णाला रेफरल फॉर्म वापरून इतरत्र पाठवले जाते.",
      "4.3 वॉर्डमध्ये पोहोचल्यापासून ठरवून दिलेल्या वेळेत नर्सिंग असेसमेंट पूर्ण केले जाते.",
      "4.4 वैद्यकीय असेसमेंट पूर्ण केली जाते आणि ठरवून दिलेल्या वेळेत त्याची नोंद केली जाते.",
      "4.5 रुग्ण किंवा कुटुंबाला प्राथमिक निदान, योजना आणि अपेक्षित खर्चाबद्दल माहिती दिली जाते."
     ],
     "items_gu": [
      "4.1 ફ્રન્ટ ઓફિસ ઓછામાં ઓછા બે ઓળખકર્તાઓનો ઉપયોગ કરીને ઓળખની નોંધ કરે છે અને એક અનોખો હોસ્પિટલ નંબર આપે છે.",
      "4.2 સારવાર કરતા ડૉક્ટર નક્કી કરે છે કે હોસ્પિટલ જરૂરી સારવાર આપી શકે છે કે નહીં; જો નહીં, તો દર્દીને રેફરલ ફોર્મનો ઉપયોગ કરીને અન્ય જગ્યાએ મોકલવામાં આવે છે.",
      "4.3 વોર્ડમાં પહોંચવાના જણાવેલા સમયમર્યાદામાં નર્સિંગ આકારણી પૂર્ણ કરવામાં આવે છે.",
      "4.4 તબીબી આકારણી જણાવેલા સમયમાં પૂર્ણ કરવામાં આવે છે અને તેનું દસ્તાવેજીકરણ કરવામાં આવે છે.",
      "4.5 દર્દી અથવા પરિવારને કામચલાઉ નિદાન, યોજના અને અંદાજિત ખર્ચ વિશે જણાવવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "5. Records",
     "text_hi": "5. रिकॉर्ड",
     "text_mr": "5. नोंदी",
     "text_gu": "5. રેકોર્ડ્સ"
    },
    {
     "type": "p",
     "text": "Registration register, admission record, nursing assessment, medical case record, consent.",
     "exemplar": true,
     "text_hi": "पंजीकरण रजिस्टर, प्रवेश रिकॉर्ड, नर्सिंग मूल्यांकन, मेडिकल केस रिकॉर्ड, सहमति।",
     "text_mr": "नोंदणी रजिस्टर, प्रवेश नोंद, नर्सिंग असेसमेंट, वैद्यकीय केस रेकॉर्ड, संमती.",
     "text_gu": "નોંધણી રજિસ્ટર, એડમિશન રેકોર્ડ, નર્સિંગ આકારણી, મેડિકલ કેસ રેકોર્ડ, સંમતિ."
    },
    {
     "type": "evidence",
     "text": "Evidence: five consecutive case records with dated assessments inside the stated time, and a referral form where a patient was not admitted.",
     "text_hi": "साक्ष्य: बताए गए समय के भीतर दिनांकित मूल्यांकन के साथ पांच लगातार केस रिकॉर्ड, और एक रेफरल फॉर्म जहां मरीज को भर्ती नहीं किया गया था।",
     "text_mr": "पुरावा: ठरवून दिलेल्या वेळेत तारखेसह असेसमेंट असलेल्या सलग पाच केस रेकॉर्ड्स, आणि जिथे रुग्णाला दाखल केले गेले नाही असा एक रेफरल फॉर्म.",
     "text_gu": "પુરાવા: જણાવેલા સમયમર્યાદામાં તારીખવાળી આકારણીઓ સાથેના પાંચ સળંગ કેસ રેકોર્ડ, અને એક રેફરલ ફોર્મ જ્યાં દર્દીને દાખલ કરવામાં આવ્યો ન હતો."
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
     "text": "1. Patient",
     "text_hi": "1. मरीज",
     "text_mr": "1. रुग्ण",
     "text_gu": "1. દર્દી"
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
     "text": "2. Reason for referral",
     "text_hi": "2. रेफरल का कारण",
     "text_mr": "2. रेफरलचे कारण",
     "text_gu": "2. રેફરલનું કારણ"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Clinical summary",
     "text_hi": "3. नैदानिक सारांश",
     "text_mr": "3. क्लिनिकल सारांश",
     "text_gu": "3. ક્લિનિકલ સારાંશ"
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
     "text": "4. Handover",
     "text_hi": "4. हैंडओवर",
     "text_mr": "4. हस्तांतरण",
     "text_gu": "4. હેન્ડઓવર"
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
     "text": "Evidence: referral register, form copies, and confirmation of receipt for transfers.",
     "text_hi": "साक्ष्य: रेफरल रजिस्टर, फॉर्म की प्रतियां, और स्थानांतरण के लिए प्राप्ति की पुष्टि।",
     "text_mr": "पुरावा: रेफरल रजिस्टर, फॉर्मच्या प्रती, आणि हस्तांतरणासाठी मिळाल्याची पुष्टी.",
     "text_gu": "પુરાવા: રેફરલ રજિસ્ટર, ફોર્મની નકલો, અને ટ્રાન્સફર માટેની રસીદની પુષ્ટિ."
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
     "text": "1. Process",
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
    },
    {
     "type": "list",
     "items": [
      "1.1 The treating doctor decides discharge and records the reason.",
      "1.2 The summary is prepared and given to the patient in a language they understand.",
      "1.3 Medication, follow-up date and warning signs are explained and recorded.",
      "1.4 The record is completed and sent to medical records within the stated time."
     ],
     "exemplar": true,
     "items_hi": [
      "1.1 इलाज करने वाला डॉक्टर छुट्टी का निर्णय लेता है और कारण रिकॉर्ड करता है।",
      "1.2 सारांश तैयार किया जाता है और मरीज को उनकी समझ की भाषा में दिया जाता है।",
      "1.3 दवा, फॉलो-अप की तारीख और चेतावनी के संकेतों को समझाया और रिकॉर्ड किया जाता है।",
      "1.4 रिकॉर्ड पूरा किया जाता है और बताए गए समय के भीतर मेडिकल रिकॉर्ड में भेजा जाता है।"
     ],
     "items_mr": [
      "1.1 उपचार करणारे डॉक्टर डिस्चार्ज ठरवतात आणि त्याचे कारण नोंदवतात.",
      "1.2 सारांश तयार केला जातो आणि रुग्णाला समजेल अशा भाषेत दिला जातो.",
      "1.3 औषधे, फॉलो-अपची तारीख आणि धोक्याच्या लक्षणांबद्दल समजावून सांगितले जाते आणि नोंदवले जाते.",
      "1.4 रेकॉर्ड पूर्ण केला जातो आणि ठरवून दिलेल्या वेळेत वैद्यकीय रेकॉर्ड्स विभागाकडे पाठवला जातो."
     ],
     "items_gu": [
      "1.1 સારવાર કરતા ડૉક્ટર ડિસ્ચાર્જ નક્કી કરે છે અને કારણની નોંધ કરે છે.",
      "1.2 સારાંશ તૈયાર કરવામાં આવે છે અને દર્દીને તેમની સમજાય તેવી ભાષામાં આપવામાં આવે છે.",
      "1.3 દવાઓ, ફોલો-અપ તારીખ અને ચેતવણીના ચિહ્નો સમજાવવામાં આવે છે અને તેની નોંધ કરવામાં આવે છે.",
      "1.4 રેકોર્ડ પૂર્ણ કરવામાં આવે છે અને જણાવેલા સમયમર્યાદામાં મેડિકલ રેકોર્ડ્સમાં મોકલવામાં આવે છે."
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
     "text": "Evidence: ten consecutive discharge summaries, signed, with follow-up advice recorded.",
     "text_hi": "साक्ष्य: दस लगातार डिस्चार्ज सारांश, हस्ताक्षरित, फॉलो-अप सलाह रिकॉर्ड की गई।",
     "text_mr": "पुरावा: दहा सलग डिस्चार्ज सारांश, स्वाक्षरी केलेले, ज्यामध्ये फॉलो-अप सल्ला नोंदवलेला आहे.",
     "text_gu": "પુરાવા: દસ સળંગ ડિસ્ચાર્જ સારાંશ, સહી કરેલા, જેમાં ફોલો-અપ સલાહની નોંધ હોય."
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
     "text": "1. Policy",
     "text_hi": "1. नीति",
     "text_mr": "1. धोरण",
     "text_gu": "1. નીતિ"
    },
    {
     "type": "list",
     "items": [
      "1.1 Consent is taken before any procedure, in a language the patient understands.",
      "1.2 A legally acceptable representative consents where the patient cannot.",
      "1.3 The explanation covers the condition, the procedure, the benefits, the risks and the alternatives.",
      "1.4 Consent is recorded on the approved form with date and time."
     ],
     "exemplar": true,
     "items_hi": [
      "1.1 किसी भी प्रक्रिया से पहले सहमति ली जाती है, ऐसी भाषा में जिसे मरीज समझता है।",
      "1.2 जहां मरीज नहीं कर सकता, वहां कानूनी रूप से स्वीकार्य प्रतिनिधि सहमति देता है।",
      "1.3 स्पष्टीकरण में स्थिति, प्रक्रिया, लाभ, जोखिम और विकल्प शामिल हैं।",
      "1.4 सहमति को तारीख और समय के साथ अनुमोदित फॉर्म पर रिकॉर्ड किया जाता है।"
     ],
     "items_mr": [
      "1.1 कोणतीही प्रक्रिया करण्यापूर्वी रुग्णाला समजेल अशा भाषेत संमती घेतली जाते.",
      "1.2 रुग्ण असमर्थ असल्यास कायदेशीरदृष्ट्या स्वीकार्य प्रतिनिधी संमती देतो.",
      "1.3 स्पष्टीकरणात रुग्णाची स्थिती, प्रक्रिया, फायदे, धोके आणि पर्यायांचा समावेश असतो.",
      "1.4 संमती मंजूर फॉर्मवर तारीख आणि वेळेसह नोंदवली जाते."
     ],
     "items_gu": [
      "1.1 કોઈપણ પ્રક્રિયા પહેલાં, દર્દીને સમજાય તેવી ભાષામાં સંમતિ લેવામાં આવે છે.",
      "1.2 જ્યાં દર્દી સંમતિ આપી શકતો નથી ત્યાં કાયદેસર રીતે સ્વીકાર્ય પ્રતિનિધિ સંમતિ આપે છે.",
      "1.3 સમજૂતીમાં સ્થિતિ, પ્રક્રિયા, લાભો, જોખમો અને વિકલ્પોનો સમાવેશ થાય છે.",
      "1.4 સંમતિ મંજૂર ફોર્મ પર તારીખ અને સમય સાથે નોંધવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Consent form",
     "text_hi": "2. सहमति फॉर्म",
     "text_mr": "2. संमती फॉर्म",
     "text_gu": "2. સંમતિ ફોર્મ"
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
     "text": "Evidence: consent in every applicable case record, in the language of explanation.",
     "text_hi": "साक्ष्य: स्पष्टीकरण की भाषा में, हर लागू केस रिकॉर्ड में सहमति।",
     "text_mr": "पुरावा: प्रत्येक लागू केस रेकॉर्डमध्ये, स्पष्टीकरणाच्या भाषेत संमती.",
     "text_gu": "પુરાવા: દરેક લાગુ પડતા કેસ રેકોર્ડમાં, સમજૂતીની ભાષામાં સંમતિ."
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
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
    },
    {
     "type": "list",
     "items": [
      "1.1 Any staff member who finds an unresponsive patient calls code blue and starts basic life support.",
      "1.2 The code blue team attends within the stated time.",
      "1.3 Resuscitation follows the current protocol; drugs and shocks are recorded with times.",
      "1.4 The event is documented and reviewed, and a debrief is held."
     ],
     "exemplar": true,
     "items_hi": [
      "1.1 कोई भी कर्मचारी जिसे कोई अनुत्तरदायी मरीज मिलता है, वह कोड ब्लू बुलाता है और बुनियादी जीवन रक्षक सहायता शुरू करता है।",
      "1.2 कोड ब्लू टीम बताए गए समय के भीतर पहुंचती है।",
      "1.3 पुनर्जीवन वर्तमान प्रोटोकॉल का पालन करता है; दवाओं और झटकों को समय के साथ रिकॉर्ड किया जाता है।",
      "1.4 घटना को प्रलेखित और समीक्षा की जाती है, और एक डिब्रीफ आयोजित किया जाता है।"
     ],
     "items_mr": [
      "1.1 प्रतिसाद न देणारा रुग्ण आढळल्यास कोणताही कर्मचारी कोड ब्लू कॉल करतो आणि बेसिक लाइफ सपोर्ट सुरू करतो.",
      "1.2 कोड ब्लू टीम ठरवून दिलेल्या वेळेत उपस्थित राहते.",
      "1.3 पुनरुज्जीवन सध्याच्या प्रोटोकॉलनुसार केले जाते; औषधे आणि शॉक वेळेसह नोंदवले जातात.",
      "1.4 घटनेची नोंद आणि पुनरावलोकन केले जाते आणि डीब्रीफ आयोजित केला जातो."
     ],
     "items_gu": [
      "1.1 કોઈપણ સ્ટાફ મેમ્બર જે પ્રતિભાવ ન આપતા દર્દીને જુએ છે તે કોડ બ્લુ બોલાવે છે અને બેઝિક લાઇફ સપોર્ટ શરૂ કરે છે.",
      "1.2 કોડ બ્લુ ટીમ જણાવેલા સમયમર્યાદામાં હાજરી આપે છે.",
      "1.3 રિસસિટેશન વર્તમાન પ્રોટોકોલને અનુસરે છે; દવાઓ અને આંચકા સમયની સાથે નોંધવામાં આવે છે.",
      "1.4 ઘટનાનું દસ્તાવેજીકરણ અને સમીક્ષા કરવામાં આવે છે, અને ડિબ્રીફ યોજવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Crash cart checklist",
     "text_hi": "2. क्रैश कार्ट चेकलिस्ट",
     "text_mr": "2. क्रॅश कार्ट चेकलिस्ट",
     "text_gu": "2. ક્રેશ કાર્ટ ચેકલિસ્ટ"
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
     "text": "Evidence: daily crash cart checklist, code blue register, and one reviewed event in the last year.",
     "text_hi": "साक्ष्य: दैनिक क्रैश कार्ट चेकलिस्ट, कोड ब्लू रजिस्टर, और पिछले एक वर्ष में एक समीक्षित घटना।",
     "text_mr": "पुरावा: दैनंदिन क्रॅश कार्ट चेकलिस्ट, कोड ब्लू रजिस्टर, आणि गेल्या वर्षातील एक पुनरावलोकन केलेली घटना.",
     "text_gu": "પુરાવા: દૈનિક ક્રેશ કાર્ટ ચેકલિસ્ટ, કોડ બ્લુ રજિસ્ટર, અને છેલ્લા વર્ષમાં સમીક્ષા કરાયેલ એક ઘટના."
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
     "text": "1. Licensing and staffing",
     "text_hi": "1. लाइसेंसिंग और स्टाफिंग",
     "text_mr": "1. परवाना आणि कर्मचारी",
     "text_gu": "1. લાઇસન્સિંગ અને સ્ટાફિંગ"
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
     "text": "2. Storage",
     "text_hi": "2. भंडारण",
     "text_mr": "2. साठवणूक",
     "text_gu": "2. સંગ્રહ"
    },
    {
     "type": "list",
     "items": [
      "2.1 Storage temperature and humidity are recorded daily.",
      "2.2 Expiry dates are checked monthly and near-expiry stock is separated.",
      "2.3 High-risk and look-alike medicines are stored apart with distinct labelling."
     ],
     "exemplar": true,
     "items_hi": [
      "2.1 भंडारण के तापमान और आर्द्रता को प्रतिदिन रिकॉर्ड किया जाता है।",
      "2.2 समाप्ति तिथियों की मासिक जांच की जाती है और समाप्ति के करीब वाले स्टॉक को अलग किया जाता है।",
      "2.3 उच्च जोखिम और एक जैसे दिखने वाली दवाओं को अलग से अलग लेबलिंग के साथ संग्रहीत किया जाता है।"
     ],
     "items_mr": [
      "2.1 साठवणुकीचे तापमान आणि आर्द्रता दररोज नोंदवली जाते.",
      "2.2 एक्सपायरी तारखा दर महिन्याला तपासल्या जातात आणि मुदत संपत आलेला स्टॉक वेगळा ठेवला जातो.",
      "2.3 उच्च-धोकादायक आणि दिसायला सारखी असलेली औषधे वेगळी ठेवली जातात आणि त्यावर स्पष्ट लेबल लावलेले असते."
     ],
     "items_gu": [
      "2.1 સંગ્રહનું તાપમાન અને ભેજ દરરોજ નોંધવામાં આવે છે.",
      "2.2 એક્સપાયરી તારીખો દર મહિને તપાસવામાં આવે છે અને એક્સપાયરી નજીક હોય તેવા સ્ટોકને અલગ કરવામાં આવે છે.",
      "2.3 ઉચ્ચ-જોખમવાળી અને સમાન દેખાતી દવાઓને અલગ લેબલિંગ સાથે અલગ રાખવામાં આવે છે."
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
      "3.1 Every prescription is screened for legibility, dose and duplication before issue.",
      "3.2 The dispenser records the issue against the prescription.",
      "3.3 Discrepancies are referred to the prescriber the same day and recorded."
     ],
     "exemplar": true,
     "items_hi": [
      "3.1 हर नुस्खे को जारी करने से पहले पठनीयता, खुराक और दोहराव के लिए जांचा जाता है।",
      "3.2 वितरक नुस्खे के खिलाफ वितरण को रिकॉर्ड करता है।",
      "3.3 विसंगतियों को उसी दिन लिखने वाले को भेजा जाता है और रिकॉर्ड किया जाता है।"
     ],
     "items_mr": [
      "3.1 प्रत्येक प्रिस्क्रिप्शन स्पष्टता, डोस आणि डुप्लिकेशनसाठी तपासले जाते.",
      "3.2 वितरक प्रिस्क्रिप्शननुसार औषध दिल्याची नोंद ठेवतो.",
      "3.3 तफावत आढळल्यास त्याच दिवशी प्रिस्क्राइब करणाऱ्याकडे पाठवली जाते आणि नोंदवली जाते."
     ],
     "items_gu": [
      "3.1 દરેક પ્રિસ્ક્રિપ્શન જારી કરતા પહેલા વાંચી શકાય તેવું, ડોઝ અને ડુપ્લિકેશન માટે તપાસવામાં આવે છે.",
      "3.2 ડિસ્પેન્સર પ્રિસ્ક્રિપ્શન સામે જારી કરવાની નોંધ કરે છે.",
      "3.3 વિસંગતતાઓનો સંદર્ભ તે જ દિવસે પ્રિસ્ક્રાઇબરને આપવામાં આવે છે અને તેની નોંધ કરવામાં આવે છે."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: valid licence, daily temperature log, monthly expiry check, dispensing register reconciled to a sample day.",
     "text_hi": "साक्ष्य: वैध लाइसेंस, दैनिक तापमान लॉग, मासिक समाप्ति जांच, नमूना दिन के लिए वितरण रजिस्टर का मिलान।",
     "text_mr": "पुरावा: वैध परवाना, दैनंदिन तापमान लॉग, मासिक एक्सपायरी तपासणी, नमुना दिवसाशी जुळवलेले औषध वितरण रजिस्टर.",
     "text_gu": "પુરાવા: માન્ય લાઇસન્સ, દૈનિક તાપમાન લોગ, માસિક એક્સપાયરી તપાસ, નમૂનારૂપ દિવસ સાથે સુસંગત વિતરણ રજિસ્ટર."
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
     "text": "2. Review",
     "text_hi": "2. समीक्षा",
     "text_mr": "2. पुनरावलोकन",
     "text_gu": "2. સમીક્ષા"
    },
    {
     "type": "p",
     "text": "Every report is reviewed at the pharmacy and therapeutics meeting, and a CAPA number is raised where the error could recur.",
     "exemplar": true,
     "text_hi": "हर रिपोर्ट की फार्मेसी और थेराप्यूटिक्स बैठक में समीक्षा की जाती है, और जहां त्रुटि दोबारा हो सकती है वहां CAPA नंबर उठाया जाता है।",
     "text_mr": "प्रत्येक अहवालाचे फार्मसी आणि थेरप्युटिक्स मीटिंगमध्ये पुनरावलोकन केले जाते, आणि जिथे चूक पुन्हा होऊ शकते तिथे CAPA नंबर दिला जातो.",
     "text_gu": "દરેક રિપોર્ટની ફાર્મસી અને થેરાપ્યુટિક્સ મીટિંગમાં સમીક્ષા કરવામાં આવે છે, અને જ્યાં ભૂલ ફરીથી થઈ શકે ત્યાં CAPA નંબર ઊભો કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: error register with each entry traced to a CAPA, reviewed monthly.",
     "text_hi": "साक्ष्य: त्रुटि रजिस्टर जिसमें प्रत्येक प्रविष्टि को CAPA से जोड़ा गया है, मासिक समीक्षा।",
     "text_mr": "पुरावा: एरर रजिस्टर ज्यातील प्रत्येक नोंद CAPA शी जोडलेली असते, ज्याचे दर महिन्याला पुनरावलोकन केले जाते.",
     "text_gu": "પુરાવા: ભૂલ રજિસ્ટર જેમાં દરેક એન્ટ્રી CAPA સાથે ટ્રેસ કરેલી હોય, દર મહિને સમીક્ષા કરાયેલ."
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
     "text": "Evidence: charter displayed, translated, and staff able to explain it.",
     "text_hi": "साक्ष्य: चार्ट प्रदर्शित, अनुवादित, और कर्मचारी इसे समझाने में सक्षम।",
     "text_mr": "पुरावा: चार्ट प्रदर्शित केलेला, अनुवादित केलेला, आणि कर्मचारी तो समजावून सांगू शकणारे.",
     "text_gu": "પુરાવા: ચાર્ટર પ્રદર્શિત, અનુવાદિત, અને સ્ટાફ તેને સમજાવવામાં સક્ષમ હોય."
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
     "text": "1. Procedure",
     "text_hi": "1. प्रक्रिया",
     "text_mr": "1. प्रक्रिया",
     "text_gu": "1. પ્રક્રિયા"
    },
    {
     "type": "list",
     "items": [
      "1.1 Complaints are received at the front office, through the box, or by phone, and are entered in the register the same day.",
      "1.2 The complaint is acknowledged within the stated time.",
      "1.3 It is investigated by the department concerned and answered in writing.",
      "1.4 Complaints are analysed monthly for patterns and reported to the quality committee."
     ],
     "exemplar": true,
     "items_hi": [
      "1.1 शिकायतें फ्रंट ऑफिस में, बॉक्स के माध्यम से, या फोन द्वारा प्राप्त की जाती हैं, और उसी दिन रजिस्टर में दर्ज की जाती हैं।",
      "1.2 शिकायत को बताए गए समय के भीतर स्वीकार किया जाता है।",
      "1.3 इसकी जांच संबंधित विभाग द्वारा की जाती है और लिखित में उत्तर दिया जाता है।",
      "1.4 पैटर्न के लिए शिकायतों का मासिक विश्लेषण किया जाता है और गुणवत्ता समिति को रिपोर्ट किया जाता है।"
     ],
     "items_mr": [
      "1.1 तक्रारी फ्रंट ऑफिसमध्ये, बॉक्सद्वारे किंवा फोनद्वारे प्राप्त केल्या जातात आणि त्याच दिवशी रजिस्टरमध्ये नोंदवल्या जातात.",
      "1.2 तक्रारीची ठरवून दिलेल्या वेळेत पावती दिली जाते.",
      "1.3 संबंधित विभागाद्वारे चौकशी केली जाते आणि लेखी उत्तर दिले जाते.",
      "1.4 तक्रारींचे दर महिन्याला पॅटर्नसाठी विश्लेषण केले जाते आणि क्वालिटी कमिटीला अहवाल दिला जातो."
     ],
     "items_gu": [
      "1.1 ફરિયાદો ફ્રન્ટ ઓફિસ ખાતે, બોક્સ દ્વારા, અથવા ફોન દ્વારા પ્રાપ્ત થાય છે, અને તે જ દિવસે રજિસ્ટરમાં દાખલ કરવામાં આવે છે.",
      "1.2 જણાવેલા સમયમર્યાદામાં ફરિયાદનો સ્વીકાર કરવામાં આવે છે.",
      "1.3 સંબંધિત વિભાગ દ્વારા તેની તપાસ કરવામાં આવે છે અને લેખિતમાં જવાબ આપવામાં આવે છે.",
      "1.4 પેટર્ન માટે ફરિયાદોનું દર મહિને વિશ્લેષણ કરવામાં આવે છે અને ગુણવત્તા સમિતિને રિપોર્ટ કરવામાં આવે છે."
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
     "text": "Evidence: register current, at least one complaint traced end to end, closure time within target.",
     "text_hi": "साक्ष्य: रजिस्टर वर्तमान, कम से कम एक शिकायत अंत से अंत तक पता लगाई गई, लक्ष्य के भीतर समापन समय।",
     "text_mr": "पुरावा: रजिस्टर अद्ययावत, किमान एक तक्रार सुरुवातीपासून शेवटपर्यंत शोधलेली, क्लोजर वेळ लक्ष्याच्या आत.",
     "text_gu": "પુરાવા: રજિસ્ટર અપ-ટુ-ડેટ, ઓછામાં ઓછી એક ફરિયાદ છેક અંત સુધી ટ્રેસ કરેલી હોય, લક્ષ્ય સમયની અંદર ક્લોઝર સમય."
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
     "text": "1. Programme",
     "text_hi": "1. कार्यक्रम",
     "text_mr": "1. कार्यक्रम",
     "text_gu": "1. પ્રોગ્રામ"
    },
    {
     "type": "p",
     "text": "The hospital runs a coordinated infection prevention programme led by the infection control committee, with a designated infection control officer and nurse.",
     "exemplar": true,
     "text_hi": "अस्पताल संक्रमण नियंत्रण समिति के नेतृत्व में एक समन्वित संक्रमण रोकथाम कार्यक्रम चलाता है, जिसमें एक नामित संक्रमण नियंत्रण अधिकारी और नर्स होती है।",
     "text_mr": "रुग्णालय इन्फेक्शन कंट्रोल कमिटीच्या नेतृत्वाखाली समन्वित संसर्ग प्रतिबंधक कार्यक्रम चालवते, ज्यामध्ये नियुक्त इन्फेक्शन कंट्रोल ऑफिसर आणि नर्स असतात.",
     "text_gu": "હોસ્પિટલ ચેપ નિયંત્રણ સમિતિ દ્વારા સંચાલિત સંકલિત ચેપ નિવારણ કાર્યક્રમ ચલાવે છે, જેમાં નિયુક્ત ચેપ નિયંત્રણ અધિકારી અને નર્સ હોય છે."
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
     "text": "3. Standard precautions",
     "text_hi": "3. मानक सावधानियां",
     "text_mr": "3. मानक खबरदारी",
     "text_gu": "3. પ્રમાણભૂત સાવચેતીઓ"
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
     "exemplar": true,
     "items_hi": [
      "पांच क्षणों पर हाथ की स्वच्छता।",
      "कार्य के लिए उपयुक्त व्यक्तिगत सुरक्षा उपकरण।",
      "नुकीली वस्तुओं की सुरक्षित हैंडलिंग और स्रोत पर निपटान।",
      "मरीजों के बीच उपकरणों की सफाई और कीटाणुशोधन।",
      "स्पिल किट के साथ स्पिल प्रबंधन।"
     ],
     "items_mr": [
      "पाच क्षणांवर हात स्वच्छ करणे.",
      "कामासाठी योग्य वैयक्तिक संरक्षक उपकरणे.",
      "तीक्ष्ण वस्तू सुरक्षितपणे हाताळणे आणि तिथेच विल्हेवाट लावणे.",
      "रुग्णांच्या दरम्यान उपकरणांची स्वच्छता आणि निर्जंतुकीकरण.",
      "स्पिल किटसह स्पिल व्यवस्थापन."
     ],
     "items_gu": [
      "પાંચ ક્ષણો વખતે હાથની સ્વચ્છતા.",
      "કાર્યને અનુરૂપ વ્યક્તિગત રક્ષણાત્મક સાધનો.",
      "તીક્ષ્ણ સાધનોનું સુરક્ષિત સંચાલન અને સ્ત્રોત પર નિકાલ.",
      "દર્દીઓ વચ્ચે સાધનોની સફાઈ અને જીવાણુમુક્તકરણ.",
      "સ્પિલ કિટ સાથે સ્પિલ મેનેજમેન્ટ."
     ]
    },
    {
     "type": "h2",
     "text": "4. Surveillance",
     "text_hi": "4. निगरानी",
     "text_mr": "4. पाळत ठेवणे",
     "text_gu": "4. દેખરેખ"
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
     "text": "Evidence: committee minutes, surveillance data for the last three months, hand hygiene observation sheets.",
     "text_hi": "साक्ष्य: समिति के कार्यवृत्त, पिछले तीन महीनों के लिए निगरानी डेटा, हाथ की स्वच्छता अवलोकन शीट।",
     "text_mr": "पुरावा: समितीच्या कार्यवृत्तांत, गेल्या तीन महिन्यांचा पाळत ठेवण्याचा डेटा, हात स्वच्छ करण्याच्या निरीक्षण शीट्स.",
     "text_gu": "પુરાવા: સમિતિની મિનિટ્સ, છેલ્લા ત્રણ મહિના માટેનો દેખરેખ ડેટા, હાથની સ્વચ્છતા અવલોકન શીટ્સ."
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
     "text": "1. The five moments",
     "text_hi": "1. पांच क्षण",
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
      "मरीज को छूने से पहले।",
      "स्वच्छ या एसेप्टिक प्रक्रिया से पहले।",
      "शरीर के तरल पदार्थ के जोखिम के संपर्क के बाद।",
      "मरीज को छूने के बाद।",
      "मरीज के परिवेश को छूने के बाद।"
     ],
     "items_mr": [
      "रुग्णाला स्पर्श करण्यापूर्वी.",
      "स्वच्छ किंवा असेप्टिक प्रक्रियेपूर्वी.",
      "शरीरातील द्रव संपर्काच्या धोक्यानंतर.",
      "रुग्णाला स्पर्श केल्यानंतर.",
      "रुग्णाच्या परिसराला स्पर्श केल्यानंतर."
     ],
     "items_gu": [
      "દર્દીને સ્પર્શ કરતા પહેલા.",
      "સ્વચ્છ અથવા એસેપ્ટિક પ્રક્રિયા પહેલાં.",
      "શરીરના પ્રવાહીના સંપર્કના જોખમ પછી.",
      "દર્દીને સ્પર્શ કર્યા પછી.",
      "દર્દીની આસપાસની વસ્તુઓને સ્પર્શ કર્યા પછી."
     ]
    },
    {
     "type": "h2",
     "text": "2. Technique and duration",
     "text_hi": "2. तकनीक और अवधि",
     "text_mr": "2. तंत्र आणि कालावधी",
     "text_gu": "2. તકનીક અને સમયગાળો"
    },
    {
     "type": "p",
     "text": "Alcohol-based hand rub for the stated contact time; soap and water where hands are visibly soiled.",
     "exemplar": true,
     "text_hi": "बताए गए संपर्क समय के लिए अल्कोहल आधारित हैंड रब; जहां हाथ स्पष्ट रूप से गंदे हों वहां साबुन और पानी।",
     "text_mr": "ठरवून दिलेल्या संपर्काच्या वेळेसाठी अल्कोहोल-आधारित हँड रब; जिथे हात स्पष्टपणे मळलेले आहेत तिथे साबण आणि पाणी.",
     "text_gu": "જણાવેલ સંપર્ક સમય માટે આલ્કોહોલ-આધારિત હેન્ડ રબ; જ્યાં હાથ દેખીતી રીતે ગંદા હોય ત્યાં સાબુ અને પાણી."
    },
    {
     "type": "h2",
     "text": "3. Observation",
     "text_hi": "3. अवलोकन",
     "text_mr": "3. निरीक्षण",
     "text_gu": "3. અવલોકન"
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
     "text": "Evidence: observation sheets for the last quarter, compliance reported to the committee.",
     "text_hi": "साक्ष्य: पिछले तिमाही के लिए अवलोकन शीट, समिति को अनुपालन की रिपोर्ट।",
     "text_mr": "पुरावा: शेवटच्या तिमाहीच्या निरीक्षण शीट्स, समितीला कळवलेली अनुपालने.",
     "text_gu": "પુરાવા: છેલ્લા ક્વાર્ટર માટેની અવલોકન શીટ્સ, સમિતિને પાલનનો રિપોર્ટ."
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
     "text_mr": "2. वर्गीकरण",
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
     "text": "3. Register",
     "text_hi": "3. रजिस्टर",
     "text_mr": "3. रजिस्टर",
     "text_gu": "3. રજિસ્ટર"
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
     "text": "Evidence: valid authorisation, register reconciled to the common facility's receipts, staff trained this year.",
     "text_hi": "साक्ष्य: वैध प्राधिकरण, सामान्य सुविधा की प्राप्तियों के लिए रजिस्टर का मिलान, इस वर्ष प्रशिक्षित कर्मचारी।",
     "text_mr": "पुरावा: वैध अधिकृतता, कॉमन फॅसिलिटीच्या पावत्यांशी जुळवलेले रजिस्टर, या वर्षी प्रशिक्षित कर्मचारी.",
     "text_gu": "પુરાવા: માન્ય અધિકૃતતા, સામાન્ય સુવિધાની રસીદો સાથે સુસંગત રજિસ્ટર, આ વર્ષે તાલીમ પામેલ સ્ટાફ."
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
     "text": "1. Cycle record",
     "text_hi": "1. चक्र रिकॉर्ड",
     "text_mr": "1. सायकल रेकॉर्ड",
     "text_gu": "1. સાયકલ રેકોર્ડ"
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
     "text": "2. Biological indicator log",
     "text_hi": "2. जैविक संकेतक लॉग",
     "text_mr": "2. बायोलॉजिकल इंडिकेटर लॉग",
     "text_gu": "2. બાયોલોજિકલ ઇન્ડિકેટર લોગ"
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
     "text": "3. Load release",
     "text_hi": "3. लोड रिलीज",
     "text_mr": "3. लोड रिलीज",
     "text_gu": "3. લોડ રિલીઝ"
    },
    {
     "type": "p",
     "text": "No load is released to the wards until the chemical indicator and the biological indicator have passed, or the recall procedure has been followed.",
     "exemplar": true,
     "text_hi": "किसी भी लोड को वार्ड में तब तक जारी नहीं किया जाता है जब तक कि रासायनिक संकेतक और जैविक संकेतक पास न हो जाएं, या रिकॉल प्रक्रिया का पालन न किया गया हो।",
     "text_mr": "केमिकल इंडिकेटर आणि बायोलॉजिकल इंडिकेटर पास होईपर्यंत, किंवा रिकॉल प्रक्रिया पाळली जाईपर्यंत वॉर्डमध्ये कोणताही लोड रिलीज केला जात नाही.",
     "text_gu": "જ્યાં સુધી રાસાયણિક સૂચક અને જૈવિક સૂચક પાસ ન થાય, અથવા રિકોલ પ્રક્રિયાને અનુસરવામાં ન આવે ત્યાં સુધી વોર્ડમાં કોઈ લોડ છોડવામાં આવતો નથી."
    },
    {
     "type": "evidence",
     "text": "Evidence: cycle records for the last month, indicator results, recall procedure documented.",
     "text_hi": "साक्ष्य: पिछले महीने के लिए चक्र रिकॉर्ड, संकेतक परिणाम, रिकॉल प्रक्रिया प्रलेखित।",
     "text_mr": "पुरावा: गेल्या महिन्याचे सायकल रेकॉर्ड्स, इंडिकेटर निकाल, नोंदवलेली रिकॉल प्रक्रिया.",
     "text_gu": "પુરાવા: છેલ્લા મહિના માટેના સાયકલ રેકોર્ડ, સૂચક પરિણામો, દસ્તાવેજીકૃત રિકોલ પ્રક્રિયા."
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
     "text": "1. Purpose",
     "text_hi": "1. उद्देश्य",
     "text_mr": "1. उद्देश",
     "text_gu": "1. હેતુ"
    },
    {
     "type": "p",
     "text": "This manual sets out how {hospital_name} organises quality and patient safety, names who is accountable for each system, and points to the document that describes it.",
     "exemplar": true,
     "text_hi": "यह मैनुअल निर्धारित करता है कि {hospital_name} गुणवत्ता और रोगी सुरक्षा को कैसे व्यवस्थित करता है, प्रत्येक प्रणाली के लिए कौन जवाबदेह है उसके नाम बताता है, और उस दस्तावेज़ की ओर इशारा करता है जो इसका वर्णन करता है।",
     "text_mr": "हे मॅन्युअल {hospital_name} गुणवत्ता आणि रुग्णांची सुरक्षा कशी आयोजित करते हे स्पष्ट करते, प्रत्येक प्रणालीसाठी कोण जबाबदार आहे याची नावे देते आणि त्याचे वर्णन करणाऱ्या दस्तऐवजाकडे निर्देश करते.",
     "text_gu": "આ મેન્યુઅલ {hospital_name} ગુણવત્તા અને દર્દીની સલામતી કેવી રીતે ગોઠવે છે તે નક્કી કરે છે, દરેક સિસ્ટમ માટે કોણ જવાબદાર છે તેના નામ આપે છે, અને તેનું વર્ણન કરતા દસ્તાવેજ તરફ નિર્દેશ કરે છે."
    },
    {
     "type": "h2",
     "text": "2. Quality policy",
     "text_hi": "2. गुणवत्ता नीति",
     "text_mr": "2. गुणवत्ता धोरण",
     "text_gu": "2. ગુણવત્તા નીતિ"
    },
    {
     "type": "p",
     "text": "Issued separately, signed by the head of the institution, displayed at the reception and in each ward.",
     "exemplar": true,
     "text_hi": "अलग से जारी, संस्थान के प्रमुख द्वारा हस्ताक्षरित, रिसेप्शन पर और प्रत्येक वार्ड में प्रदर्शित।",
     "text_mr": "स्वतंत्रपणे जारी केलेले, संस्थेच्या प्रमुखाची स्वाक्षरी असलेले, रिसेप्शनवर आणि प्रत्येक वॉर्डमध्ये प्रदर्शित केलेले.",
     "text_gu": "અલગથી જારી કરાયેલ, સંસ્થાના વડા દ્વારા સહી કરેલ, રિસેપ્શન પર અને દરેક વોર્ડમાં પ્રદર્શિત."
    },
    {
     "type": "h2",
     "text": "3. Committees",
     "text_hi": "3. समितियां",
     "text_mr": "3. समित्या",
     "text_gu": "3. સમિતિઓ"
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
     "text": "4. Indicators",
     "text_hi": "4. संकेतक",
     "text_mr": "4. सूचक",
     "text_gu": "4. સૂચકાંકો"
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
     "text": "5. Document control",
     "text_hi": "5. दस्तावेज़ नियंत्रण",
     "text_mr": "5. दस्तऐवज नियंत्रण",
     "text_gu": "5. દસ્તાવેજ નિયંત્રણ"
    },
    {
     "type": "p",
     "text": "Every controlled document carries an identifier, version, issue date and review date, and is listed in the master document list.",
     "exemplar": true,
     "text_hi": "हर नियंत्रित दस्तावेज़ में एक पहचानकर्ता, संस्करण, जारी करने की तारीख और समीक्षा की तारीख होती है, और मास्टर दस्तावेज़ सूची में सूचीबद्ध होता है।",
     "text_mr": "प्रत्येक नियंत्रित दस्तऐवजावर एक ओळख, आवृत्ती, जारी करण्याची तारीख आणि पुनरावलोकन तारीख असते आणि तो मास्टर दस्तऐवज सूचीमध्ये सूचीबद्ध केलेला असतो.",
     "text_gu": "દરેક નિયંત્રિત દસ્તાવેજમાં એક ઓળખકર્તા, સંસ્કરણ, જારી કર્યાની તારીખ અને સમીક્ષાની તારીખ હોય છે, અને તે માસ્ટર દસ્તાવેજ સૂચિમાં સૂચિબદ્ધ હોય છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: signed policy displayed, committee files current, indicator data for three months, master document list.",
     "text_hi": "साक्ष्य: हस्ताक्षरित नीति प्रदर्शित, समिति की फाइलें अद्यतित, तीन महीने का संकेतक डेटा, मास्टर दस्तावेज़ सूची।",
     "text_mr": "पुरावा: प्रदर्शित केलेले स्वाक्षरी केलेले धोरण, अद्ययावत समिती फाइल्स, तीन महिन्यांचा सूचक डेटा, मास्टर दस्तऐवज सूची.",
     "text_gu": "પુરાવા: પ્રદર્શિત સહી કરેલી નીતિ, સમિતિની ફાઇલો વર્તમાન, ત્રણ મહિના માટે સૂચક ડેટા, માસ્ટર દસ્તાવેજ સૂચિ."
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
     "text": "1. Incident",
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
     "text_hi": "2. अनुवर्ती कार्रवाई",
     "text_mr": "2. पाठपुरावा",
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
     "text": "Evidence: register with every entry traced to a CAPA and a closure date, reviewed at the quality committee.",
     "text_hi": "साक्ष्य: रजिस्टर जिसमें प्रत्येक प्रविष्टि को CAPA और समापन तिथि से जोड़ा गया है, गुणवत्ता समिति द्वारा समीक्षा की गई।",
     "text_mr": "पुरावा: नोंदवही ज्यातील प्रत्येक नोंद CAPA आणि समाप्ती तारखेसह शोधता येते, गुणवत्ता समितीद्वारे पुनरावलोकन केलेले.",
     "text_gu": "પુરાવા: રજિસ્ટર જેમાં દરેક એન્ટ્રીને CAPA અને સમાપ્તિની તારીખ સાથે ટ્રેસ કરવામાં આવી હોય, ગુણવત્તા સમિતિ દ્વારા સમીક્ષા કરવામાં આવી હોય."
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
     "text": "1. Problem",
     "text_hi": "1. समस्या",
     "text_mr": "1. समस्या",
     "text_gu": "1. સમસ્યા"
    },
    {
     "type": "p",
     "text": "State the problem in one paragraph with the data that shows it is a problem.",
     "exemplar": true,
     "text_hi": "समस्या को एक पैराग्राफ में बताएं, साथ में वह डेटा दें जो यह दर्शाता है कि यह एक समस्या है।",
     "text_mr": "ती समस्या असल्याचे दर्शविणाऱ्या डेटासह एका परिच्छेदात समस्येचे वर्णन करा.",
     "text_gu": "સમસ્યાને એક ફકરામાં જણાવો, સાથે એવો ડેટા આપો જે દર્શાવે છે કે તે એક સમસ્યા છે."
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
     "text_gu": "3. કાર્ય યોજના"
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
     "text": "4. Effectiveness check",
     "text_hi": "4. प्रभावशीलता जांच",
     "text_mr": "4. परिणामकारकतेची तपासणी",
     "text_gu": "4. અસરકારકતા તપાસ"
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
     "text_hi": "साक्ष्य: कम से कम एक CAPA बंद किया गया है, जिसमें कार्रवाई के बाद प्रभावशीलता जांच दर्ज की गई है।",
     "text_mr": "पुरावा: कृतीनंतर परिणामकारकतेची तपासणी नोंदवलेली किमान एक CAPA बंद केलेली.",
     "text_gu": "પુરાવા: ઓછામાં ઓછો એક CAPA બંધ કરવામાં આવ્યો હોય અને ક્રિયા પછી અસરકારકતા તપાસ નોંધવામાં આવી હોય."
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
     "text": "Evidence: plan for the year, one completed audit per quarter, previous findings closed.",
     "text_hi": "साक्ष्य: वर्ष की योजना, प्रति तिमाही एक पूर्ण ऑडिट, पिछले निष्कर्ष बंद।",
     "text_mr": "पुरावा: वर्षाची योजना, दर तिमाहीत एक पूर्ण झालेले ऑडिट, मागील निष्कर्ष बंद केलेले.",
     "text_gu": "પુરાવા: વર્ષ માટેની યોજના, દર ત્રિમાસિકમાં એક પૂર્ણ થયેલ ઓડિટ, અગાઉના તારણો બંધ."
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
     "text_hi": "जहां लगातार दो महीनों तक लक्ष्य चूक जाता है, वहां संकेतक के विरुद्ध कारण और कार्रवाई दर्ज की जाती है।",
     "text_mr": "जिथे सलग दोन महिने लक्ष्य गाठले जात नाही, तिथे कारण आणि कृती सूचकाविरुद्ध नोंदवली जाते.",
     "text_gu": "જ્યાં સળંગ બે મહિના માટે લક્ષ્ય ચૂકી જવાયું હોય, ત્યાં સૂચક સામે કારણ અને ક્રિયા નોંધવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: twelve months of data, variance explained, action recorded where the target was missed.",
     "text_hi": "साक्ष्य: बारह महीने का डेटा, विचलन का स्पष्टीकरण, जहां लक्ष्य चूक गया वहां कार्रवाई दर्ज।",
     "text_mr": "पुरावा: बारा महिन्यांचा डेटा, फरकाचे स्पष्टीकरण, लक्ष्य चुकीला तिथे नोंदवलेली कृती.",
     "text_gu": "પુરાવા: બાર મહિનાનો ડેટા, ભિન્નતાની સમજૂતી, જ્યાં લક્ષ્ય ચૂકી જવાયું હોય ત્યાં નોંધાયેલી ક્રિયા."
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
     "text": "1. Organogram",
     "text_hi": "1. संगठन चार्ट",
     "text_mr": "1. संस्थाचित्र",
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
     "text": "2. Committee constitution",
     "text_hi": "2. समिति का गठन",
     "text_mr": "2. समितीची रचना",
     "text_gu": "2. સમિતિની રચના"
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
     "text_hi": "3. गठन आदेश",
     "text_mr": "3. रचना आदेश",
     "text_gu": "3. બંધારણ આદેશ"
    },
    {
     "type": "p",
     "text": "Constituted by order of the {superintendent_desig}, {hospital_name}, with effect from the date shown, for a period of two years.",
     "exemplar": true,
     "text_hi": "{superintendent_desig}, {hospital_name} के आदेश द्वारा गठित, प्रदर्शित तिथि से प्रभावी, दो वर्ष की अवधि के लिए।",
     "text_mr": "{superintendent_desig}, {hospital_name} च्या आदेशानुसार, दर्शविलेल्या तारखेपासून लागू होऊन, दोन वर्षांच्या कालावधीसाठी गठित.",
     "text_gu": "{superintendent_desig}, {hospital_name} ના અધિક્ષકના આદેશ દ્વારા, દર્શાવેલ તારીખથી અમલમાં આવે તે રીતે, બે વર્ષના સમયગાળા માટે રચવામાં આવેલ."
    },
    {
     "type": "evidence",
     "text": "Evidence: signed organogram, constitution order for each committee, minutes showing the stated frequency.",
     "text_hi": "साक्ष्य: हस्ताक्षरित ऑर्गेनोग्राम, प्रत्येक समिति के लिए गठन आदेश, बैठक की बताई गई आवृत्ति को दर्शाने वाले मिनट्स।",
     "text_mr": "पुरावा: स्वाक्षरी केलेले संस्थाचित्र, प्रत्येक समितीसाठी रचना आदेश, नमूद केलेली वारंवारता दर्शविणाऱ्या इतिवृत्ताच्या प्रती.",
     "text_gu": "પુરાવા: સહી કરેલ ઓર્ગેનોગ્રામ, દરેક સમિતિ માટે બંધારણ આદેશ, દર્શાવેલ આવર્તન દર્શાવતી મિનિટ્સ."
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
     "text": "2. Agenda and decisions",
     "text_hi": "2. कार्यसूची और निर्णय",
     "text_mr": "2. अजेंडा आणि निर्णय",
     "text_gu": "2. એજન્ડા અને નિર્ણયો"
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
     "text": "Evidence: minutes for the last four quarters, decisions traced to completion.",
     "text_hi": "साक्ष्य: पिछले चार तिमाहियों के मिनट्स, निर्णयों को पूर्णता तक ट्रैक किया गया।",
     "text_mr": "पुरावा: गेल्या चार तिमाहीतील इतिवृत्त, पूर्णत्वापर्यंत शोधता येणारे निर्णय.",
     "text_gu": "પુરાવા: છેલ્લા ચાર ત્રિમાસિક માટેની મિનિટ્સ, નિર્ણયો પૂર્ણતા સુધી ટ્રેસ કરેલ."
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
     "text": "1. Prevention",
     "text_hi": "1. रोकथाम",
     "text_mr": "1. प्रतिबंध",
     "text_gu": "1. નિવારણ"
    },
    {
     "type": "list",
     "items": [
      "No storage in corridors or staircases.",
      "Fire exits unlocked and signed.",
      "Electrical load checked and no daisy chains.",
      "No smoking inside; oxygen areas marked."
     ],
     "exemplar": true,
     "items_hi": [
      "गलियारों या सीढ़ियों में कोई भंडारण नहीं।",
      "फायर एग्जिट अनलॉक और साइनेज लगे।",
      "इलेक्ट्रिकल लोड की जांच और कोई डैज़ी चेन नहीं।",
      "अंदर धूम्रपान नहीं; ऑक्सीजन क्षेत्रों को चिह्नित किया गया।"
     ],
     "items_mr": [
      "कॉरिडॉर किंवा पायऱ्यांमध्ये साठवणूक नाही.",
      "अग्निसुरक्षा निर्गमने अनलॉक केलेली आणि चिन्हांकित.",
      "विद्युत भार तपासलेला आणि डेझी चेन नसलेली.",
      "आतमध्ये धूम्रपान नाही; ऑक्सिजन क्षेत्रे चिन्हांकित."
     ],
     "items_gu": [
      "કોરિડોર અથવા સીડીમાં કોઈ સંગ્રહ નહીં.",
      "ફાયર એક્ઝિટ અનલૉક અને સાઇન કરેલ.",
      "ઇલેક્ટ્રિકલ લોડ તપાસેલ અને કોઈ ડેઝી ચેઇન નહીં.",
      "અંદર ધૂમ્રપાન નહીં; ઓક્સિજન વિસ્તારો ચિહ્નિત."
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
     "text": "3. Drill record",
     "text_hi": "3. ड्रिल रिकॉर्ड",
     "text_mr": "3. सराव नोंद",
     "text_gu": "3. ડ્રિલ રેકોર્ડ"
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
     "text": "Evidence: fire NOC, equipment check records, at least two drills in the last year with observations acted on.",
     "text_hi": "साक्ष्य: फायर NOC, उपकरण जांच रिकॉर्ड, पिछले वर्ष में कम से कम दो ड्रिल जिनमें अवलोकनों पर कार्रवाई की गई।",
     "text_mr": "पुरावा: अग्निसुरक्षा NOC, उपकरण तपासणी नोंदी, गेल्या वर्षात किमान दोन सराव ज्यातील निरीक्षणांवर कारवाई केलेली.",
     "text_gu": "પુરાવા: ફાયર NOC, સાધનો તપાસ રેકોર્ડ, છેલ્લા વર્ષમાં ઓછામાં ઓછી બે ડ્રિલ જેમાં અવલોકનો પર કાર્યવાહી કરવામાં આવી હોય."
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
     "text": "2. Breakdown",
     "text_hi": "2. खराबी",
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
     "text": "Evidence: register complete, no device in use past its calibration due date, breakdowns closed.",
     "text_hi": "साक्ष्य: रजिस्टर पूर्ण, कोई भी उपकरण अपनी कैलिब्रेशन देय तिथि के बाद उपयोग में नहीं, खराबी के मामले बंद।",
     "text_mr": "पुरावा: नोंदवही पूर्ण, कॅलिब्रेशनच्या देय तारखेनंतर कोणतेही उपकरण वापरात नसलेले, बंद केलेले बिघाड.",
     "text_gu": "પુરાવા: રજિસ્ટર પૂર્ણ, તેના કેલિબ્રેશન બાકી તારીખ પછી કોઈ ઉપકરણ ઉપયોગમાં નહીં, બ્રેકડાઉન બંધ."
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
     "text": "Evidence: generator load test record, water testing reports, corrective action where out of range.",
     "text_hi": "साक्ष्य: जनरेटर लोड टेस्ट रिकॉर्ड, पानी परीक्षण रिपोर्ट, रेंज से बाहर होने पर सुधारात्मक कार्रवाई।",
     "text_mr": "पुरावा: जनरेटर भार चाचणी नोंद, पाणी चाचणी अहवाल, श्रेणीबाहेर असल्यास सुधारात्मक कृती.",
     "text_gu": "પુરાવા: જનરેટર લોડ ટેસ્ટ રેકોર્ડ, પાણી પરીક્ષણ અહેવાલો, રેન્જની બહાર હોય ત્યાં સુધારાત્મક ક્રિયા."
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
     "text": "1. Verification",
     "text_hi": "1. सत्यापन",
     "text_mr": "1. पडताळणी",
     "text_gu": "1. ચકાસણી"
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
     "text": "2. Privileges granted",
     "text_hi": "2. दिए गए विशेषाधिकार",
     "text_mr": "2. दिलेले विशेषाधिकार",
     "text_gu": "2. આપવામાં આવેલા વિશેષાધિકારો"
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
     "text_gu": "3. નવીકરણ"
    },
    {
     "type": "p",
     "text": "Privileges are reviewed annually, and immediately on any adverse event or lapse in registration.",
     "exemplar": true,
     "text_hi": "विशेषाधिकारों की वार्षिक समीक्षा की जाती है, और किसी भी प्रतिकूल घटना या पंजीकरण में चूक होने पर तुरंत समीक्षा की जाती है।",
     "text_mr": "विशेषाधिकारांचे वार्षिक पुनरावलोकन केले जाते आणि कोणत्याही प्रतिकूल घटनेवर किंवा नोंदणीतील त्रुटीवर त्वरित पुनरावलोकन केले जाते.",
     "text_gu": "વિશેષાધિકારોની વાર્ષિક સમીક્ષા કરવામાં આવે છે, અને કોઈપણ પ્રતિકૂળ ઘટના અથવા નોંધણીમાં ચૂક થાય તો તરત જ સમીક્ષા થાય છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: file for every clinician, registration current, privileges signed by the head of institution.",
     "text_hi": "साक्ष्य: प्रत्येक चिकित्सक के लिए फाइल, पंजीकरण अद्यतित, संस्थान के प्रमुख द्वारा हस्ताक्षरित विशेषाधिकार।",
     "text_mr": "पुरावा: प्रत्येक चिकित्सकाची फाईल, अद्ययावत नोंदणी, संस्थेच्या प्रमुखाची स्वाक्षरी असलेले विशेषाधिकार.",
     "text_gu": "પુરાવા: દરેક ક્લિનિશિયન માટે ફાઇલ, નોંધણી વર્તમાન, સંસ્થાના વડા દ્વારા વિશેષાધિકારો પર સહી કરેલ."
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
     "text": "1. Calendar",
     "text_hi": "1. कैलेंडर",
     "text_mr": "1. दिनदर्शिका",
     "text_gu": "1. કૅલેન્ડર"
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
     "text": "2. Attendance and scores",
     "text_hi": "2. उपस्थिति और स्कोर",
     "text_mr": "2. उपस्थिती आणि गुण",
     "text_gu": "2. હાજરી અને સ્કોર"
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
     "text": "3. Effectiveness",
     "text_hi": "3. प्रभावशीलता",
     "text_mr": "3. परिणामकारकता",
     "text_gu": "3. અસરકારકતા"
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
     "text": "Evidence: calendar for the year, attendance sheets, pre and post scores, one effectiveness evaluation.",
     "text_hi": "साक्ष्य: वर्ष का कैलेंडर, उपस्थिति शीट, प्री और पोस्ट स्कोर, एक प्रभावशीलता मूल्यांकन।",
     "text_mr": "पुरावा: वर्षाची दिनदर्शिका, उपस्थिती पत्रके, आधीचे आणि नंतरचे गुण, एक परिणामकारकतेचे मूल्यांकन.",
     "text_gu": "પુરાવા: વર્ષ માટેનું કૅલેન્ડર, હાજરી શીટ્સ, પ્રી અને પોસ્ટ સ્કોર, એક અસરકારકતા મૂલ્યાંકન."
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
     "text": "3. Development plan",
     "text_hi": "3. विकास योजना",
     "text_mr": "3. विकास योजना",
     "text_gu": "3. વિકાસ યોજના"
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
     "text": "Evidence: appraisal for every employee for the last year, signed by both, with the plan followed up.",
     "text_hi": "साक्ष्य: पिछले वर्ष के लिए प्रत्येक कर्मचारी का मूल्यांकन, दोनों द्वारा हस्ताक्षरित, योजना का अनुवर्ती कार्रवाई।",
     "text_mr": "पुरावा: गेल्या वर्षासाठी प्रत्येक कर्मचाऱ्याचे मूल्यमापन, दोघांची स्वाक्षरी असलेले, योजनेचा पाठपुरावा केलेला.",
     "text_gu": "પુરાવા: છેલ્લા વર્ષ માટે દરેક કર્મચારી માટે મૂલ્યાંકન, બંને દ્વારા સહી કરેલ, યોજનાનું ફોલો-અપ કરવામાં આવેલ."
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
     "text": "1. Content",
     "text_hi": "1. सामग्री",
     "text_mr": "1. आशय",
     "text_gu": "1. સામગ્રી"
    },
    {
     "type": "p",
     "text": "Every medical record contains the identification, the assessment, the plan, the progress notes, the investigations, the consent and the discharge summary.",
     "exemplar": true,
     "text_hi": "प्रत्येक चिकित्सा रिकॉर्ड में पहचान, मूल्यांकन, योजना, प्रगति नोट्स, जांच, सहमति और डिस्चार्ज सारांश शामिल है।",
     "text_mr": "प्रत्येक वैद्यकीय नोंदीमध्ये ओळख, मूल्यांकन, योजना, प्रगती नोंदी, तपासण्या, संमती आणि डिस्चार्ज सारांश असतो.",
     "text_gu": "દરેક તબીબી રેકોર્ડમાં ઓળખ, મૂલ્યાંકન, યોજના, પ્રગતિ નોંધો, તપાસ, સંમતિ અને ડિસ્ચાર્જ સારાંશ હોય છે."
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
      "Records are filed within the stated time of discharge.",
      "Each record is assembled in the standard order and checked against the deficiency list.",
      "Missing entries are sent back to the department with a target date."
     ],
     "exemplar": true,
     "items_hi": [
      "रिकॉर्ड डिस्चार्ज के बताए गए समय के भीतर फाइल किए जाते हैं।",
      "प्रत्येक रिकॉर्ड को मानक क्रम में असेंबल किया जाता है और कमी सूची के विरुद्ध जांचा जाता है।",
      "गायब प्रविष्टियों को लक्ष्य तिथि के साथ विभाग को वापस भेज दिया जाता है।"
     ],
     "items_mr": [
      "डिस्चार्जच्या नमूद केलेल्या वेळेत नोंदी फाईल केल्या जातात.",
      "प्रत्येक नोंद प्रमाणित क्रमाने एकत्र केली जाते आणि त्रुटी सूचीनुसार तपासली जाते.",
      "गहाळ नोंदी लक्ष्य तारखेसह विभागाकडे परत पाठवल्या जातात."
     ],
     "items_gu": [
      "ડિસ્ચાર્જના જણાવેલ સમયની અંદર રેકોર્ડ ફાઇલ કરવામાં આવે છે.",
      "દરેક રેકોર્ડ પ્રમાણભૂત ક્રમમાં એસેમ્બલ કરવામાં આવે છે અને ઉણપની સૂચિ સામે તપાસવામાં આવે છે.",
      "ખૂટતી એન્ટ્રીઓ લક્ષ્ય તારીખ સાથે વિભાગને પાછી મોકલવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "3. Access and confidentiality",
     "text_hi": "3. पहुंच और गोपनीयता",
     "text_mr": "3. प्रवेश आणि गोपनीयता",
     "text_gu": "3. ઍક્સેસ અને ગોપનીયતા"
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
     "text_hi": "साक्ष्य: लक्ष्य के भीतर फाइलिंग बैकलॉग, एक्सेस लॉग, प्रतिधारण कार्यक्रम अनुमोदित, विनाश रजिस्टर।",
     "text_mr": "पुरावा: लक्ष्यात फाईलिंग बॅकलॉग, प्रवेश लॉग, मंजूर धारणा वेळापत्रक, विनाश नोंदवही.",
     "text_gu": "પુરાવા: લક્ષ્યની અંદર ફાઇલિંગ બેકલોગ, ઍક્સેસ લોગ, જાળવણી શેડ્યૂલ મંજૂર, વિનાશ રજિસ્ટર."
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
     "text": "1. Sample",
     "text_hi": "1. नमूना",
     "text_mr": "1. नमुना",
     "text_gu": "1. નમૂનો"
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
     "text": "2. Checklist per record",
     "text_hi": "2. प्रति रिकॉर्ड चेकलिस्ट",
     "text_mr": "2. प्रत्येक नोंदीसाठी तपासणी सूची",
     "text_gu": "2. દરેક રેકોર્ડ દીઠ ચેકલિસ્ટ"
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
     "text": "3. Score and action",
     "text_hi": "3. स्कोर और कार्रवाई",
     "text_mr": "3. गुण आणि कृती",
     "text_gu": "3. સ્કોર અને ક્રિયા"
    },
    {
     "type": "p",
     "text": "Record the percentage complete, the commonest deficiency, and the action taken with the department.",
     "exemplar": true,
     "text_hi": "पूर्ण प्रतिशत, सबसे आम कमी, और विभाग के साथ की गई कार्रवाई को दर्ज करें।",
     "text_mr": "पूर्ण झालेले टक्केवारी, सर्वात सामान्य त्रुटी आणि विभागासोबत घेतलेली कृती नोंदवा.",
     "text_gu": "પૂર્ણતાની ટકાવારી, સૌથી સામાન્ય ઉણપ અને વિભાગ સાથે લેવાયેલી ક્રિયા નોંધો."
    },
    {
     "type": "evidence",
     "text": "Evidence: monthly audit for the last quarter, scores trending, deficiencies fed back.",
     "text_hi": "साक्ष्य: पिछले तिमाही के लिए मासिक ऑडिट, स्कोर ट्रेंडिंग, कमियों पर फीडबैक।",
     "text_mr": "पुरावा: गेल्या तिमाहीसाठी मासिक ऑडिट, ट्रेंडिंग गुण, त्रुटींचा अभिप्राय दिलेला.",
     "text_gu": "પુરાવા: છેલ્લા ત્રિમાસિક માટે માસિક ઓડિટ, સ્કોર ટ્રેન્ડિંગ, ઉણપોનો પ્રતિસાદ આપવામાં આવ્યો."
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
     "text": "2. Renewal discipline",
     "text_hi": "2. नवीनीकरण अनुशासन",
     "text_mr": "2. नूतनीकरण शिस्त",
     "text_gu": "2. નવીકરણ શિસ્ત"
    },
    {
     "type": "p",
     "text": "An application is filed at least ninety days before expiry, and the filing is confirmed in writing to the head of the institution.",
     "exemplar": true,
     "text_hi": "समाप्ति से कम से कम 90 दिन पहले आवेदन दायर किया जाता है, और फाइलिंग की पुष्टि संस्थान के प्रमुख को लिखित रूप में दी जाती है।",
     "text_mr": "मुदत संपण्यापूर्वी किमान ९० दिवसांपूर्वी अर्ज दाखल केला जातो आणि संस्थेच्या प्रमुखाला लेखी स्वरूपात फाईलिंगची पुष्टी केली जाते.",
     "text_gu": "સમાપ્તિના ઓછામાં ઓછા 90 દિવસ પહેલાં અરજી ફાઇલ કરવામાં આવે છે, અને ફાઇલિંગની પુષ્ટિ સંસ્થાના વડાને લેખિતમાં કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: originals on site, none expired, renewal filed inside the lead time.",
     "text_hi": "साक्ष्य: साइट पर मूल प्रतियां, कोई भी समाप्त नहीं हुई, नवीनीकरण लीड टाइम के भीतर दायर किया गया।",
     "text_mr": "पुरावा: मूळ प्रती जागेवर, कोणतीही मुदत संपलेली नाही, निर्धारित वेळेत नूतनीकरण दाखल केलेले.",
     "text_gu": "પુરાવા: સાઇટ પર મૂળ નકલો, કોઈની સમાપ્તિ નથી, નવીકરણ લીડ સમયની અંદર ફાઇલ કરવામાં આવ્યું."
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
