/* homoeopathy-nch.pack.js — the NCH MES document pack.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * A script, not a JSON file, because fetch() is blocked on file:// and this app
 * has to open by double-click on a hospital PC with no server.
 * Node can require() it; the browser gets it as window.ABHILEKH_PACK.
 */
(function (root) {
  var PACK = {
 "id": "homoeopathy-nch",
 "name": "Homoeopathy — NCH MES",
 "short": "Homoeopathy",
 "standard": "NCH (Minimum Essential Standards for Homoeopathic Colleges and Attached Hospitals) Regulations, 2024",
 "effective": "11 March 2024",
 "note": "Requirement summaries are written in our own words. Purchase the regulation for the notified text. Staffing and bed requirements carry annual relaxation orders — record the order you are relying on in the compliance file. Hindi is provided for the patient-facing charter only; every other block falls back to English and the export gate lists what is missing.",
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
   "id": "quality-manual",
   "code": "QM",
   "title": "Quality Manual",
   "category": "Manual",
   "chapter": "Governance",
   "summary": "Master document tying every policy, SOP and record together, with cross-references and a document control list.",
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
     "text": "This manual sets out how {hospital_name} organises quality, patient safety and compliance with the standards it is assessed against. It names the person accountable for each system and points to the document that describes it.",
     "exemplar": true,
     "text_hi": "यह मैनुअल बताता है कि {hospital_name} अपनी गुणवत्ता, मरीज़ सुरक्षा और उन मानकों के अनुपालन का प्रबंधन कैसे करता है जिनके आधार पर उसका मूल्यांकन किया जाता है। यह प्रत्येक प्रणाली के लिए जवाबदेह व्यक्ति का नाम बताता है और उस दस्तावेज़ की ओर इशारा करता है जो इसका वर्णन करता है।",
     "text_mr": "{hospital_name} गुणवत्ता, रुग्णांची सुरक्षा आणि ज्या मानकांनुसार त्यांचे मूल्यमापन केले जाते, त्या मानकांचे पालन कसे करते, हे या मॅन्युअलमध्ये स्पष्ट केले आहे. प्रत्येक प्रणालीसाठी जबाबदार असलेल्या व्यक्तीचे नाव आणि त्या प्रणालीचे वर्णन करणाऱ्या दस्तऐवजाचा संदर्भ यात दिला आहे.",
     "text_gu": "આ માર્ગદર્શિકા {hospital_name} ગુણવત્તા, દર્દીની સલામતી અને તે જે ધોરણો સામે મૂલ્યાંકન થાય છે તેનું પાલન કેવી રીતે ગોઠવે છે તે દર્શાવે છે. તે દરેક સિસ્ટમ માટે જવાબદાર વ્યક્તિનું નામ આપે છે અને તેનું વર્ણન કરતા દસ્તાવેજ તરફ નિર્દેશ કરે છે."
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
     "text": "It applies to every department, every shift and every category of staff, including those on contract, and to the attached hospital and its teaching functions.",
     "exemplar": true,
     "text_hi": "यह हर विभाग, हर शिफ्ट और अनुबंध पर काम करने वाले कर्मचारियों सहित हर श्रेणी के कर्मचारियों पर, और संलग्न अस्पताल और उसके शिक्षण कार्यों पर लागू होता है।",
     "text_mr": "हे प्रत्येक विभाग, प्रत्येक शिफ्ट आणि कंत्राटी कर्मचाऱ्यांसह प्रत्येक श्रेणीतील कर्मचाऱ्यांना, तसेच संलग्न रुग्णालय आणि त्याच्या अध्यापन कार्यांना लागू होते.",
     "text_gu": "તે દરેક વિભાગ, દરેક શિફ્ટ અને કરાર પર રહેલા સ્ટાફ સહિત દરેક શ્રેણીના સ્ટાફને અને જોડાયેલ હોસ્પિટલ અને તેના શૈક્ષણિક કાર્યોને લાગુ પડે છે."
    },
    {
     "type": "h2",
     "text": "3. Quality policy and objectives",
     "text_hi": "3. गुणवत्ता नीति और उद्देश्य",
     "text_mr": "3. गुणवत्ता धोरण आणि उद्दिष्टे",
     "text_gu": "3. ગુણવત્તા નીતિ અને ઉદ્દેશ્યો"
    },
    {
     "type": "p",
     "text": "The quality policy is issued separately and displayed at the reception and in each ward. Measurable objectives for the year are set in the annual quality calendar and reviewed at the quality and safety committee.",
     "exemplar": true,
     "text_hi": "गुणवत्ता नीति अलग से जारी की जाती है और रिसेप्शन तथा प्रत्येक वार्ड में प्रदर्शित की जाती है। वर्ष के लिए मापने योग्य उद्देश्य वार्षिक गुणवत्ता कैलेंडर में निर्धारित किए जाते हैं और गुणवत्ता एवं सुरक्षा समिति द्वारा उनकी समीक्षा की जाती है।",
     "text_mr": "गुणवत्ता धोरण स्वतंत्रपणे जारी केले जाते आणि रिसेप्शनमध्ये व प्रत्येक वॉर्डमध्ये प्रदर्शित केले जाते. वर्षासाठी मोजता येण्याजोगी उद्दिष्टे वार्षिक गुणवत्ता कॅलेंडरमध्ये निश्चित केली जातात आणि गुणवत्ता व सुरक्षा समितीद्वारे त्यांचे पुनरावलोकन केले जाते.",
     "text_gu": "ગુણવત્તા નીતિ અલગથી બહાર પાડવામાં આવે છે અને રિસેપ્શન પર તથા દરેક વોર્ડમાં પ્રદર્શિત કરવામાં આવે છે. વર્ષ માટેના માપી શકાય તેવા ઉદ્દેશ્યો વાર્ષિક ગુણવત્તા કેલેન્ડરમાં નક્કી કરવામાં આવે છે અને ગુણવત્તા અને સલામતી સમિતિમાં તેની સમીક્ષા કરવામાં આવે છે."
    },
    {
     "type": "h2",
     "text": "4. Organisation and accountability",
     "text_hi": "4. संगठन और जवाबदेही",
     "text_mr": "4. संस्थात्मक रचना आणि जबाबदारी",
     "text_gu": "4. સંગઠન અને જવાબદારી"
    },
    {
     "type": "p",
     "text": "The organisational chart is issued as a controlled document. The quality manager coordinates the quality programme; department heads are accountable for compliance within their departments.",
     "exemplar": true,
     "text_hi": "संगठनात्मक चार्ट एक नियंत्रित दस्तावेज़ के रूप में जारी किया जाता है। गुणवत्ता प्रबंधक गुणवत्ता कार्यक्रम का समन्वय करता है; विभाग प्रमुख अपने विभागों के भीतर अनुपालन के लिए जवाबदेह होते हैं।",
     "text_mr": "संस्थात्मक तक्ता नियंत्रित दस्तऐवज म्हणून जारी केला जातो. गुणवत्ता व्यवस्थापक गुणवत्ता कार्यक्रमाचे समन्वय साधतात; विभाग प्रमुख त्यांच्या विभागातील पालनासाठी जबाबदार असतात.",
     "text_gu": "સંસ્થાકીય ચાર્ટ નિયંત્રિત દસ્તાવેજ તરીકે બહાર પાડવામાં આવે છે. ગુણવત્તા મેનેજર ગુણવત્તા કાર્યક્રમનું સંકલન કરે છે; વિભાગના વડાઓ તેમના વિભાગોમાં પાલન માટે જવાબદાર છે."
    },
    {
     "type": "table",
     "cols": [
      "Function",
      "Accountable post",
      "Document that describes it"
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
     "text": "5. Document and record control",
     "text_hi": "5. दस्तावेज़ और रिकॉर्ड नियंत्रण",
     "text_mr": "5. दस्तऐवज आणि रेकॉर्ड नियंत्रण",
     "text_gu": "5. દસ્તાવેજ અને રેકોર્ડ નિયંત્રણ"
    },
    {
     "type": "p",
     "text": "All controlled documents are listed in the master document list with an identifier, version, issue date and review date. Obsolete versions are withdrawn from use and archived.",
     "exemplar": true,
     "text_hi": "सभी नियंत्रित दस्तावेज़ों को मास्टर दस्तावेज़ सूची में एक पहचानकर्ता, संस्करण, जारी करने की तिथि और समीक्षा तिथि के साथ सूचीबद्ध किया जाता है। पुराने संस्करणों को उपयोग से हटा दिया जाता है और संग्रहीत कर लिया जाता है।",
     "text_mr": "सर्व नियंत्रित दस्तऐवज मास्टर दस्तऐवज सूचीमध्ये ओळख क्रमांक, आवृत्ती, जारी तारीख आणि पुनरावलोकन तारखेसह सूचीबद्ध केलेले असतात. कालबाह्य आवृत्त्या वापरातून काढून घेतल्या जातात आणि संग्रहित केल्या जातात.",
     "text_gu": "તમામ નિયંત્રિત દસ્તાવેજો માસ્ટર દસ્તાવેજ સૂચિમાં ઓળખકર્તા, આવૃત્તિ, ઇશ્યૂ તારીખ અને સમીક્ષા તારીખ સાથે સૂચિબદ્ધ છે. જૂના થઈ ગયેલી આવૃત્તિઓને ઉપયોગમાંથી પાછી ખેંચી લેવામાં આવે છે અને આર્કાઇવ કરવામાં આવે છે."
    },
    {
     "type": "h2",
     "text": "6. Committees",
     "text_hi": "6. समितियां",
     "text_mr": "6. समित्या",
     "text_gu": "6. સમિતિઓ"
    },
    {
     "type": "p",
     "text": "The committees required by the standards, their terms of reference and their reporting lines are listed below. Each committee maintains a file containing its constitution order, meeting notices, agenda, minutes, action taken report and attendance sheets.",
     "exemplar": true,
     "text_hi": "मानकों द्वारा आवश्यक समितियां, उनके संदर्भ की शर्तें और उनकी रिपोर्टिंग लाइनें नीचे सूचीबद्ध हैं। प्रत्येक समिति एक फ़ाइल बनाए रखती है जिसमें उसका गठन आदेश, बैठक के नोटिस, एजेंडा, कार्यवृत्त, की गई कार्रवाई की रिपोर्ट और उपस्थिति शीट शामिल होती है।",
     "text_mr": "मानकांनुसार आवश्यक असलेल्या समित्या, त्यांचे संदर्भ अटी आणि त्यांच्या अहवाल देण्याच्या साखळ्या खाली सूचीबद्ध केल्या आहेत. प्रत्येक समिती आपल्या संविधान आदेश, बैठकीच्या सूचना, अजेंडा, इतिवृत्त, कारवाई अहवाल आणि उपस्थिती पत्रके असलेली फाईल ठेवते.",
     "text_gu": "ધોરણો દ્વારા જરૂરી સમિતિઓ, તેમના સંદર્ભની શરતો અને તેમની રિપોર્ટિંગ લાઇનો નીચે સૂચિબદ્ધ છે. દરેક સમિતિ તેની બંધારણ આદેશ, મીટિંગની નોટિસ, એજન્ડા, મિનિટ્સ, લેવાયેલ પગલાંનો અહેવાલ અને હાજરી પત્રકો ધરાવતી ફાઇલ જાળવે છે."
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
     "text": "7. Clinical governance",
     "text_hi": "7. नैदानिक शासन",
     "text_mr": "7. क्लिनिकल प्रशासन",
     "text_gu": "7. ક્લિનિકલ ગવર્નન્સ"
    },
    {
     "type": "p",
     "text": "Clinical care follows the documented case-taking and prescription formats. Adverse events, remedy reactions and medication errors are reported on the incident form and reviewed at the medical audit and mortality meeting.",
     "exemplar": true,
     "text_hi": "नैदानिक देखभाल प्रलेखित केस-टेकिंग और प्रिस्क्रिप्शन प्रारूपों का पालन करती है। प्रतिकूल घटनाओं, उपचार प्रतिक्रियाओं और दवा त्रुटियों की रिपोर्ट घटना फॉर्म पर की जाती है और चिकित्सा ऑडिट और मृत्यु दर बैठक में उनकी समीक्षा की जाती है।",
     "text_mr": "क्लिनिकल काळजी दस्तऐवजीकृत केस-टेकिंग आणि प्रिस्क्रिप्शन फॉरमॅट्सचे पालन करते. प्रतिकूल घटना, उपचारांच्या प्रतिक्रिया आणि औषधांच्या चुकांची नोंद घटना फॉर्मवर केली जाते आणि वैद्यकीय ऑडिट व मृत्यूदर बैठकीत त्यांचे पुनरावलोकन केले जाते.",
     "text_gu": "ક્લિનિકલ કેર દસ્તાવેજીકૃત કેસ-ટેકિંગ અને પ્રિસ્ક્રિપ્શન ફોર્મેટને અનુસરે છે. પ્રતિકૂળ ઘટનાઓ, ઉપાયની પ્રતિક્રિયાઓ અને દવાની ભૂલોની જાણ ઇન્સિડન્ટ ફોર્મ પર કરવામાં આવે છે અને તબીબી ઓડિટ અને મૃત્યુદર મીટિંગમાં તેની સમીક્ષા કરવામાં આવે છે."
    },
    {
     "type": "h2",
     "text": "8. Patient rights and responsibilities",
     "text_hi": "8. मरीज़ के अधिकार और जिम्मेदारियां",
     "text_mr": "8. रुग्णांचे हक्क आणि जबाबदाऱ्या",
     "text_gu": "8. દર્દીના અધિકારો અને જવાબદારીઓ"
    },
    {
     "type": "p",
     "text": "The patient charter is displayed in the waiting area in the languages spoken locally. Complaints are received through the grievance box, the front office and the hospital helpline, and are closed within the stated turnaround time.",
     "exemplar": true,
     "text_hi": "मरीज़ चार्ट स्थानीय रूप से बोली जाने वाली भाषाओं में प्रतीक्षा क्षेत्र में प्रदर्शित किया जाता है। शिकायतें ग्रीवांस बॉक्स, फ्रंट ऑफिस और अस्पताल हेल्पलाइन के माध्यम से प्राप्त की जाती हैं, और बताए गए समय के भीतर बंद कर दी जाती हैं।",
     "text_mr": "रुग्ण सनद स्थानिक भाषेत प्रतीक्षा क्षेत्रात प्रदर्शित केली जाते. तक्रारी ग्रीव्हान्स बॉक्स, फ्रंट ऑफिस आणि हॉस्पिटल हेल्पलाइनद्वारे प्राप्त केल्या जातात आणि नमूद केलेल्या वेळेत त्यांचे निराकरण केले जाते.",
     "text_gu": "દર્દી ચાર્ટર સ્થાનિક રીતે બોલાતી ભાષાઓમાં રાહ જોવાના વિસ્તારમાં પ્રદર્શિત કરવામાં આવે છે. ફરિયાદો ગ્રીવન્સ બોક્સ, ફ્રન્ટ ઓફિસ અને હોસ્પિટલ હેલ્પલાઇન દ્વારા પ્રાપ્ત થાય છે, અને જણાવેલ ટર્નઅરાઉન્ડ સમયની અંદર બંધ કરવામાં આવે છે."
    },
    {
     "type": "h2",
     "text": "9. Monitoring and improvement",
     "text_hi": "9. निगरानी और सुधार",
     "text_mr": "9. निरीक्षण आणि सुधारणा",
     "text_gu": "9. દેખરેખ અને સુધારો"
    },
    {
     "type": "p",
     "text": "Indicators are collected monthly, reviewed against the previous quarter and escalated when a target is missed for two consecutive months. Corrective action is recorded on the CAPA form.",
     "exemplar": true,
     "text_hi": "संकेतकों को मासिक रूप से एकत्र किया जाता है, पिछली तिमाही के आधार पर उनकी समीक्षा की जाती है और जब लगातार दो महीनों तक लक्ष्य चूक जाता है तो मामला ऊपर भेजा जाता है। सुधारात्मक कार्रवाई CAPA फॉर्म पर दर्ज की जाती है।",
     "text_mr": "निर्देशके मासिक गोळा केली जातात, मागील तिमाहीच्या तुलनेत त्यांचे पुनरावलोकन केले जाते आणि सलग दोन महिने लक्ष्य चुकल्यास प्रकरण पुढे पाठवले जाते. सुधारात्मक कारवाई CAPA फॉर्मवर नोंदवली जाते.",
     "text_gu": "સૂચકાંકો દર મહિને એકત્રિત કરવામાં આવે છે, અગાઉના ક્વાર્ટર સામે તેની સમીક્ષા કરવામાં આવે છે અને જ્યારે સળંગ બે મહિના માટે લક્ષ્ય ચૂકી જવાય ત્યારે તેને આગળ વધારવામાં આવે છે. સુધારાત્મક પગલાં CAPA ફોર્મ પર નોંધવામાં આવે છે."
    },
    {
     "type": "h2",
     "text": "10. Reference documents",
     "text_hi": "10. संदर्भ दस्तावेज़",
     "text_mr": "10. संदर्भ दस्तऐवज",
     "text_gu": "10. સંદર્ભ દસ્તાવેજો"
    },
    {
     "type": "table",
     "cols": [
      "Document ID",
      "Title",
      "Version"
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
     "text": "Evidence: signed quality policy displayed on site, master document list, committee files for the current year, minutes of the last three quality and safety meetings.",
     "text_hi": "साक्ष्य: साइट पर प्रदर्शित हस्ताक्षरित गुणवत्ता नीति, मास्टर दस्तावेज़ सूची, वर्तमान वर्ष के लिए समिति की फाइलें, पिछली तीन गुणवत्ता और सुरक्षा बैठकों के कार्यवृत्त।",
     "text_mr": "पुरावे: साइटवर प्रदर्शित स्वाक्षरी केलेले गुणवत्ता धोरण, मास्टर दस्तऐवज सूची, चालू वर्षासाठी समितीच्या फाईल्स, शेवटच्या तीन गुणवत्ता आणि सुरक्षा बैठकांचे इतिवृत्त.",
     "text_gu": "પુરાવા: સાઇટ પર પ્રદર્શિત સહી કરેલી ગુણવત્તા નીતિ, માસ્ટર દસ્તાવેજ સૂચિ, વર્તમાન વર્ષ માટે સમિતિની ફાઇલો, છેલ્લી ત્રણ ગુણવત્તા અને સલામતી મીટિંગ્સની મિનિટ્સ."
    }
   ]
  },
  {
   "id": "quality-policy",
   "code": "QP",
   "title": "Quality Policy and Objectives",
   "category": "Policy",
   "chapter": "Governance",
   "summary": "One-page policy statement with the year's measurable objectives.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Policy statement",
     "text_hi": "1. नीति वक्तव्य",
     "text_mr": "1. धोरण विधान",
     "text_gu": "1. નીતિ નિવેદન"
    },
    {
     "type": "p",
     "text": "{hospital_name} is committed to providing homoeopathic care that is safe, effective, patient-centred and delivered with dignity. We will meet the standards we are assessed against, comply with the law, and improve what we measure.",
     "exemplar": true,
     "text_hi": "{hospital_name} होम्योपैथिक देखभाल प्रदान करने के लिए प्रतिबद्ध है जो सुरक्षित, प्रभावी, मरीज़-केंद्रित और गरिमा के साथ प्रदान की जाती है। हम उन मानकों को पूरा करेंगे जिनके आधार पर हमारा मूल्यांकन किया जाता है, कानून का पालन करेंगे, और जो हम मापते हैं उसमें सुधार करेंगे।",
     "text_mr": "{hospital_name} सुरक्षित, प्रभावी, रुग्ण-केंद्रित आणि सन्मानाने प्रदान केली जाणारी होमिओपॅथिक काळजी देण्यासाठी वचनबद्ध आहे. आमचे मूल्यमापन ज्या मानकांनुसार केले जाते ते आम्ही पूर्ण करू, कायद्याचे पालन करू आणि आम्ही जे मोजतो त्यात सुधारणा करू.",
     "text_gu": "{hospital_name} સલામત, અસરકારક, દર્દી-કેન્દ્રિત અને સન્માન સાથે પૂરી પાડવામાં આવતી હોમિયોપેથિક સંભાળ પૂરી પાડવા માટે પ્રતિબદ્ધ છે. અમે જે ધોરણો સામે મૂલ્યાંકન થાય છે તેને પૂર્ણ કરીશું, કાયદાનું પાલન કરીશું અને અમે જે માપીએ છીએ તેમાં સુધારો કરીશું."
    },
    {
     "type": "h2",
     "text": "2. What this means in practice",
     "text_hi": "2. व्यवहार में इसका क्या अर्थ है",
     "text_mr": "2. व्यवहारात याचा अर्थ काय",
     "text_gu": "2. વ્યવહારમાં આનો અર્થ શું છે"
    },
    {
     "type": "list",
     "items": [
      "Every patient is assessed by a qualified practitioner before treatment begins.",
      "Every prescription is legible, dated, signed and traceable to a potency and batch.",
      "Every adverse event is reported, investigated and acted upon.",
      "Every member of staff is oriented, trained and assessed for competence.",
      "Every complaint is acknowledged and answered within the stated time."
     ],
     "exemplar": true,
     "items_hi": [
      "उपचार शुरू होने से पहले प्रत्येक मरीज़ का मूल्यांकन एक योग्य चिकित्सक द्वारा किया जाता है।",
      "प्रत्येक प्रिस्क्रिप्शन सुपाठ्य, दिनांकित, हस्ताक्षरित और क्षमता तथा बैच तक पता लगाने योग्य है।",
      "प्रत्येक प्रतिकूल घटना की रिपोर्ट की जाती है, जांच की जाती है और उस पर कार्रवाई की जाती है।",
      "प्रत्येक कर्मचारी को उन्मुखीकरण, प्रशिक्षण और क्षमता के लिए मूल्यांकन दिया जाता है।",
      "प्रत्येक शिकायत को स्वीकार किया जाता है और बताए गए समय के भीतर उत्तर दिया जाता है।"
     ],
     "items_mr": [
      "उपचार सुरू होण्यापूर्वी प्रत्येक रुग्णाचे मूल्यांकन पात्र व्यावसायिकाद्वारे केले जाते.",
      "प्रत्येक प्रिस्क्रिप्शन वाचनीय, दिनांकित, स्वाक्षरी केलेले आणि क्षमतेसह बॅचपर्यंत शोधण्यायोग्य असते.",
      "प्रत्येक प्रतिकूल घटनेची नोंद केली जाते, तपासणी केली जाते आणि कारवाई केली जाते.",
      "प्रत्येक कर्मचारी सदस्याला अभिमुखता दिली जाते, प्रशिक्षण दिले जाते आणि क्षमतेसाठी त्यांचे मूल्यांकन केले जाते.",
      "प्रत्येक तक्रारीची दखल घेतली जाते आणि नमूद केलेल्या वेळेत उत्तर दिले जाते."
     ],
     "items_gu": [
      "સારવાર શરૂ થાય તે પહેલાં દરેક દર્દીનું મૂલ્યાંકન લાયક પ્રેક્ટિશનર દ્વારા કરવામાં આવે છે.",
      "દરેક પ્રિસ્ક્રિપ્શન વાંચી શકાય તેવું, તારીખવાળું, સહી કરેલું અને ક્ષમતા તથા બેચ સુધી શોધી શકાય તેવું હોય છે.",
      "દરેક પ્રતિકૂળ ઘટનાની જાણ કરવામાં આવે છે, તપાસ કરવામાં આવે છે અને તેના પર પગલાં લેવામાં આવે છે.",
      "સ્ટાફના દરેક સભ્યને ઓરિએન્ટ કરવામાં આવે છે, તાલીમ આપવામાં આવે છે અને યોગ્યતા માટે મૂલ્યાંકન કરવામાં આવે છે.",
      "દરેક ફરિયાદનો સ્વીકાર કરવામાં આવે છે અને જણાવેલ સમયમર્યાદામાં જવાબ આપવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "3. Objectives for the current year",
     "text_hi": "3. वर्तमान वर्ष के लिए उद्देश्य",
     "text_mr": "3. चालू वर्षासाठी उद्दिष्टे",
     "text_gu": "3. વર્તમાન વર્ષ માટેના ઉદ્દેશ્યો"
    },
    {
     "type": "table",
     "cols": [
      "Objective",
      "Indicator",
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
     "type": "evidence",
     "text": "Evidence: policy signed by the head of the institution and displayed, objectives tracked monthly on the indicator sheet.",
     "text_hi": "साक्ष्य: संस्थान के प्रमुख द्वारा हस्ताक्षरित और प्रदर्शित नीति, संकेतक शीट पर मासिक रूप से ट्रैक किए गए उद्देश्य।",
     "text_mr": "पुरावे: संस्थेच्या प्रमुखांनी स्वाक्षरी केलेले आणि प्रदर्शित केलेले धोरण, निर्देशक पत्रकावर मासिक मागोवा घेतलेली उद्दिष्टे.",
     "text_gu": "પુરાવા: સંસ્થાના વડા દ્વારા સહી કરેલી અને પ્રદર્શિત નીતિ, સૂચક શીટ પર દર મહિને ઉદ્દેશ્યોને ટ્રેક કરવામાં આવે છે."
    }
   ]
  },
  {
   "id": "committee-file",
   "code": "CF",
   "title": "Committee File — Constitution, Minutes, Action Taken",
   "category": "Committee Record",
   "chapter": "Governance",
   "summary": "Complete file for one committee: terms of reference, constitution order, notice, agenda, minutes, action taken report and attendance.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Terms of reference",
     "text_hi": "1. संदर्भ की शर्तें",
     "text_mr": "1. संदर्भ अटी",
     "text_gu": "1. સંદર્ભની શરતો"
    },
    {
     "type": "p",
     "text": "Committee: {committee_name}. Chairperson: {committee_chair}. Member secretary: {committee_secretary}.",
     "exemplar": true,
     "text_hi": "समिति: {committee_name}. अध्यक्ष: {committee_chair}. सदस्य सचिव: {committee_secretary}.",
     "text_mr": "समिती: {committee_name}. अध्यक्ष: {committee_chair}. सदस्य सचिव: {committee_secretary}.",
     "text_gu": "સમિતિ: {committee_name}. અધ્યક્ષ: {committee_chair}. સભ્ય સચિવ: {committee_secretary}."
    },
    {
     "type": "p",
     "text": "The committee is constituted to review and advise on the matters listed below, and reports to the head of the institution.",
     "exemplar": true,
     "text_hi": "समिति का गठन नीचे सूचीबद्ध मामलों की समीक्षा और सलाह देने के लिए किया गया है, और यह संस्थान के प्रमुख को रिपोर्ट करती है।",
     "text_mr": "खाली सूचीबद्ध केलेल्या बाबींचे पुनरावलोकन आणि सल्ला देण्यासाठी समितीची स्थापना केली आहे आणि ती संस्थेच्या प्रमुखांना अहवाल देते.",
     "text_gu": "સમિતિની રચના નીચે સૂચિબદ્ધ બાબતોની સમીક્ષા કરવા અને સલાહ આપવા માટે કરવામાં આવી છે, અને તે સંસ્થાના વડાને રિપોર્ટ કરે છે."
    },
    {
     "type": "list",
     "items": [
      "To meet at the stated frequency and record attendance.",
      "To review the indicators and incidents placed before it.",
      "To record every decision with an owner and a target date.",
      "To follow up open actions at the next meeting."
     ],
     "exemplar": true,
     "items_hi": [
      "बताए गए अंतराल पर बैठक करना और उपस्थिति दर्ज करना।",
      "अपने सामने रखे गए संकेतकों और घटनाओं की समीक्षा करना।",
      "प्रत्येक निर्णय को एक मालिक और लक्षित तिथि के साथ दर्ज करना।",
      "अगली बैठक में खुली कार्रवाइयों का अनुवर्ती करना।"
     ],
     "items_mr": [
      "नमूद केलेल्या वारंवारतेनुसार भेटणे आणि उपस्थिती नोंदवणे.",
      "आपल्यासमोर ठेवलेल्या निर्देशकांचे आणि घटनांचे पुनरावलोकन करणे.",
      "प्रत्येक निर्णय मालक आणि लक्ष्य तारखेसह नोंदवणे.",
      "पुढील बैठकीत खुल्या कृतींचा पाठपुरावा करणे."
     ],
     "items_gu": [
      "જણાવેલ આવર્તન પર મળવા અને હાજરી નોંધવા માટે.",
      "તેની સમક્ષ મૂકવામાં આવેલા સૂચકાંકો અને ઘટનાઓની સમીક્ષા કરવા માટે.",
      "દરેક નિર્ણયને માલિક અને લક્ષ્ય તારીખ સાથે નોંધવા માટે.",
      "આગામી મીટિંગમાં ખુલ્લા પગલાંનું ફોલોઅપ કરવા માટે."
     ]
    },
    {
     "type": "h2",
     "text": "2. Constitution order",
     "text_hi": "2. गठन आदेश",
     "text_mr": "2. संविधान आदेश",
     "text_gu": "2. બંધારણ આદેશ"
    },
    {
     "type": "p",
     "text": "Constituted by order of the {superintendent_desig}, {hospital_name}, to constitute the {committee_name} with effect from the date shown below.",
     "exemplar": true,
     "text_hi": "{superintendent_desig}, {hospital_name} के आदेश द्वारा, नीचे दिखाई गई तिथि से प्रभावी {committee_name} के गठन के लिए गठित किया गया।",
     "text_mr": "खाली दर्शविलेल्या तारखेपासून {committee_name} स्थापन करण्यासाठी {superintendent_desig}, {hospital_name} च्या आदेशानुसार स्थापन केले.",
     "text_gu": "{superintendent_desig}, {hospital_name} ના આદેશ દ્વારા, નીચે દર્શાવેલ તારીખથી અમલમાં આવે તે રીતે {committee_name} ની રચના કરવા માટે."
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Role in committee",
      "Signature"
     ],
     "rows": [],
     "repeat": "committee_members"
    },
    {
     "type": "h2",
     "text": "3. Meeting notice and agenda",
     "text_hi": "3. बैठक का नोटिस और एजेंडा",
     "text_mr": "3. बैठकीची सूचना आणि अजेंडा",
     "text_gu": "3. મીટિંગની નોટિસ અને એજન્ડા"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Subject for discussion",
      "Presented by"
     ],
     "rows": [
      [
       "1",
       "Confirmation of previous minutes",
       ""
      ],
      [
       "2",
       "Review of open actions",
       ""
      ],
      [
       "3",
       "",
       ""
      ],
      [
       "4",
       "Any other matter",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Minutes of meeting",
     "text_hi": "4. बैठक का कार्यवृत्त",
     "text_mr": "4. बैठकीचे इतिवृत्त",
     "text_gu": "4. મીટિંગની મિનિટ્સ"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Issues discussed",
      "Action to be initiated",
      "Responsibility",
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
      ],
      [
       "4",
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
     "text": "5. Action taken report",
     "text_hi": "5. की गई कार्रवाई की रिपोर्ट",
     "text_mr": "5. कारवाई अहवाल",
     "text_gu": "5. લેવાયેલ પગલાંનો અહેવાલ"
    },
    {
     "type": "table",
     "cols": [
      "Action from meeting dated",
      "Action",
      "Owner",
      "Completed on",
      "Verified by"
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
     "text": "6. Attendance",
     "text_hi": "6. उपस्थिति",
     "text_mr": "6. उपस्थिती",
     "text_gu": "6. હાજરી"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Role in committee",
      "Signature"
     ],
     "rows": [],
     "repeat": "committee_members"
    },
    {
     "type": "evidence",
     "text": "Evidence: one file per committee for the current and previous year, with minutes signed by the chairperson and member secretary.",
     "text_hi": "साक्ष्य: वर्तमान और पिछले वर्ष के लिए प्रति समिति एक फ़ाइल, जिसमें अध्यक्ष और सदस्य सचिव द्वारा हस्ताक्षरित कार्यवृत्त हों।",
     "text_mr": "पुरावे: चालू आणि मागील वर्षासाठी प्रति समिती एक फाईल, अध्यक्ष आणि सदस्य सचिवाने स्वाक्षरी केलेले इतिवृत्त.",
     "text_gu": "પુરાવા: વર્તમાન અને અગાઉના વર્ષ માટે સમિતિ દીઠ એક ફાઇલ, જેમાં અધ્યક્ષ અને સભ્ય સચિવ દ્વારા સહી કરેલી મિનિટ્સ હોય."
    }
   ]
  },
  {
   "id": "document-control-sop",
   "code": "SOP-DC",
   "title": "SOP — Document and Record Control",
   "category": "SOP",
   "chapter": "Governance",
   "summary": "How documents are written, numbered, approved, issued, revised and withdrawn.",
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
     "text": "To ensure that only current, approved documents are in use, and that records are legible, retrievable and retained for the required period.",
     "exemplar": true,
     "text_hi": "यह सुनिश्चित करना कि केवल वर्तमान, अनुमोदित दस्तावेज़ उपयोग में हैं, और रिकॉर्ड सुपाठ्य, पुनर्प्राप्त करने योग्य और आवश्यक अवधि के लिए बरकरार रखे गए हैं।",
     "text_mr": "केवळ चालू, मंजूर दस्तऐवज वापरात आहेत आणि रेकॉर्ड वाचनीय, पुनर्प्राप्त करण्यायोग्य आणि आवश्यक कालावधीसाठी जतन केले आहेत याची खात्री करणे.",
     "text_gu": "એ સુનિશ્ચિત કરવા માટે કે માત્ર વર્તમાન, મંજૂર દસ્તાવેજો જ ઉપયોગમાં છે, અને રેકોર્ડ્સ વાંચી શકાય તેવા, પુનઃપ્રાપ્ત કરી શકાય તેવા અને જરૂરી સમયગાળા માટે જાળવી રાખવામાં આવે છે."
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
     "text": "All policies, SOPs, formats, registers, checklists and manuals issued by the institution.",
     "exemplar": true,
     "text_hi": "संस्थान द्वारा जारी सभी नीतियां, SOPs, प्रारूप, रजिस्टर, चेकलिस्ट और मैनुअल।",
     "text_mr": "संस्थेने जारी केलेली सर्व धोरणे, SOPs, फॉरमॅट्स, रजिस्टर, चेकलिस्ट आणि मॅन्युअल्स.",
     "text_gu": "સંસ્થા દ્વારા બહાર પાડવામાં આવેલી તમામ નીતિઓ, SOPs, ફોર્મેટ્સ, રજિસ્ટર, ચેકલિસ્ટ અને માર્ગદર્શિકાઓ."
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
      "Activity",
      "Responsible",
      "Accountable"
     ],
     "rows": [
      [
       "Drafting",
       "",
       ""
      ],
      [
       "Review",
       "",
       ""
      ],
      [
       "Approval",
       "",
       ""
      ],
      [
       "Issue and distribution",
       "",
       ""
      ],
      [
       "Withdrawal of obsolete copies",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Procedure",
     "text_hi": "4. प्रक्रिया",
     "text_mr": "4. कार्यपद्धती",
     "text_gu": "4. પ્રક્રિયા"
    },
    {
     "type": "list",
     "items": [
      "4.1 A new or revised document is drafted by the owning department on the approved format.",
      "4.2 The document is reviewed by the quality manager for consistency with other documents and with the applicable standard.",
      "4.3 It is approved by the designated authority and given a document identifier from the master list.",
      "4.4 The identifier, version, issue date and review date are recorded in the master document list.",
      "4.5 Copies are issued to the departments named in the distribution list; the previous version is stamped superseded and withdrawn.",
      "4.6 Every controlled document is reviewed at least once in twelve months, or earlier if the standard, the law or the organisation changes."
     ],
     "exemplar": true,
     "items_hi": [
      "4.1 एक नया या संशोधित दस्तावेज़ स्वामित्व वाले विभाग द्वारा अनुमोदित प्रारूप पर तैयार किया जाता है।",
      "4.2 दस्तावेज़ की समीक्षा गुणवत्ता प्रबंधक द्वारा अन्य दस्तावेज़ों और लागू मानक के साथ निरंतरता के लिए की जाती है।",
      "4.3 इसे नामित प्राधिकरण द्वारा अनुमोदित किया जाता है और मास्टर सूची से एक दस्तावेज़ पहचानकर्ता दिया जाता है।",
      "4.4 पहचानकर्ता, संस्करण, जारी करने की तिथि और समीक्षा तिथि मास्टर दस्तावेज़ सूची में दर्ज की जाती है।",
      "4.5 वितरण सूची में नामित विभागों को प्रतियां जारी की जाती हैं; पिछले संस्करण पर सुपरसीडेड मुहर लगाकर वापस ले लिया जाता है।",
      "4.6 प्रत्येक नियंत्रित दस्तावेज़ की बारह महीनों में कम से कम एक बार समीक्षा की जाती है, या मानक, कानून या संगठन में बदलाव होने पर उससे पहले।"
     ],
     "items_mr": [
      "4.1 मंजूर फॉरमॅटवर मालकी विभागद्वारे नवीन किंवा सुधारित दस्तऐवजाचा मसुदा तयार केला जातो.",
      "4.2 दस्तऐवजाचे पुनरावलोकन गुणवत्ता व्यवस्थापकाद्वारे इतर दस्तऐवज आणि लागू मानकांसह सुसंगततेसाठी केले जाते.",
      "4.3 हे नियुक्त प्राधिकरणाद्वारे मंजूर केले जाते आणि मास्टर सूचीतून दस्तऐवज ओळख क्रमांक दिला जातो.",
      "4.4 ओळख क्रमांक, आवृत्ती, जारी तारीख आणि पुनरावलोकन तारीख मास्टर दस्तऐवज सूचीमध्ये नोंदवली जाते.",
      "4.5 वितरण सूचीमध्ये नमूद केलेल्या विभागांना प्रती जारी केल्या जातात; मागील आवृत्तीवर सुपरसीडेड अशी शिक्का मारून ती काढून घेतली जाते.",
      "4.6 प्रत्येक नियंत्रित दस्तऐवजाचे बारा महिन्यांतून किमान एकदा पुनरावलोकन केले जाते, किंवा मानक, कायदा किंवा संस्था बदलल्यास त्यापूर्वी."
     ],
     "items_gu": [
      "4.1 મંજૂર ફોર્મેટ પર માલિકી વિભાગ દ્વારા નવો અથવા સુધારેલ દસ્તાવેજ તૈયાર કરવામાં આવે છે.",
      "4.2 દસ્તાવેજની અન્ય દસ્તાવેજો અને લાગુ પડતા ધોરણ સાથે સુસંગતતા માટે ગુણવત્તા મેનેજર દ્વારા સમીક્ષા કરવામાં આવે છે.",
      "4.3 તેને નિયુક્ત સત્તા દ્વારા મંજૂર કરવામાં આવે છે અને માસ્ટર સૂચિમાંથી દસ્તાવેજ ઓળખકર્તા આપવામાં આવે છે.",
      "4.4 ઓળખકર્તા, આવૃત્તિ, ઇશ્યૂ તારીખ અને સમીક્ષા તારીખ માસ્ટર દસ્તાવેજ સૂચિમાં નોંધવામાં આવે છે.",
      "4.5 વિતરણ સૂચિમાં નામવાળા વિભાગોને નકલો આપવામાં આવે છે; અગાઉની આવૃત્તિ પર સુપરસીડેડનો સિક્કો મારીને તેને પાછી ખેંચી લેવામાં આવે છે.",
      "4.6 દરેક નિયંત્રિત દસ્તાવેજની બાર મહિનામાં ઓછામાં ઓછી એક વાર સમીક્ષા કરવામાં આવે છે, અથવા જો ધોરણ, કાયદો અથવા સંસ્થામાં ફેરફાર થાય તો વહેલા કરવામાં આવે છે."
     ]
    },
    {
     "type": "h2",
     "text": "5. Numbering convention",
     "text_hi": "5. नंबरिंग कन्वेंशन",
     "text_mr": "5. क्रमांक पद्धत",
     "text_gu": "5. નંબરિંગ કન્વેન્શન"
    },
    {
     "type": "table",
     "cols": [
      "Element",
      "Meaning",
      "Example"
     ],
     "rows": [
      [
       "Prefix",
       "Institution",
       "{hospital_short_name}"
      ],
      [
       "Category",
       "Document type",
       "SOP"
      ],
      [
       "Serial",
       "Running number",
       "012"
      ],
      [
       "Version",
       "Revision",
       "1.0"
      ]
     ]
    },
    {
     "type": "h2",
     "text": "6. Records",
     "text_hi": "6. रिकॉर्ड",
     "text_mr": "6. रेकॉर्ड",
     "text_gu": "6. રેકોર્ડ્સ"
    },
    {
     "type": "p",
     "text": "Master document list, distribution list, superseded copy archive, and the record retention schedule.",
     "exemplar": true,
     "text_hi": "मास्टर दस्तावेज़ सूची, वितरण सूची, सुपरसीडेड कॉपी आर्काइव, और रिकॉर्ड प्रतिधारण अनुसूची।",
     "text_mr": "मास्टर दस्तऐवज सूची, वितरण सूची, सुपरसीडेड कॉपी आर्काइव्ह आणि रेकॉर्ड धारणा वेळापत्रक.",
     "text_gu": "માસ્ટર દસ્તાવેજ સૂચિ, વિતરણ સૂચિ, સુપરસીડેડ કોપી આર્કાઇવ અને રેકોર્ડ રિટેન્શન શેડ્યૂલ."
    },
    {
     "type": "evidence",
     "text": "Evidence: master document list current within the last month, at least one superseded document in the archive, distribution list signed.",
     "text_hi": "साक्ष्य: मास्टर दस्तावेज़ सूची पिछले एक महीने के भीतर वर्तमान, आर्काइव में कम से कम एक सुपरसीडेड दस्तावेज़, हस्ताक्षरित वितरण सूची।",
     "text_mr": "पुरावे: गेल्या महिन्यातील चालू मास्टर दस्तऐवज सूची, संग्रहातील किमान एक सुपरसीडेड दस्तऐवज, स्वाक्षरी केलेली वितरण सूची.",
     "text_gu": "પુરાવા: છેલ્લા મહિનાની અંદર વર્તમાન માસ્ટર દસ્તાવેજ સૂચિ, આર્કાઇવમાં ઓછામાં ઓછો એક સુપરસીડેડ દસ્તાવેજ, સહી કરેલી વિતરણ સૂચિ."
    }
   ]
  },
  {
   "id": "incident-form",
   "code": "FRM-INC",
   "title": "Incident Reporting Form",
   "category": "Form",
   "chapter": "Governance",
   "summary": "Single form for clinical and non-clinical incidents, including near misses.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Incident details",
     "text_hi": "1. घटना का विवरण",
     "text_mr": "1. घटनेचे तपशील",
     "text_gu": "1. ઘટનાની વિગતો"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date and time of incident",
       ""
      ],
      [
       "Location / department",
       ""
      ],
      [
       "Patient name and IPD / OPD number (if applicable)",
       ""
      ],
      [
       "Reported by (name, designation)",
       ""
      ],
      [
       "Date and time reported",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Type and severity",
     "text_hi": "2. प्रकार और गंभीरता",
     "text_mr": "2. प्रकार आणि तीव्रता",
     "text_gu": "2. પ્રકાર અને ગંભીરતા"
    },
    {
     "type": "table",
     "cols": [
      "Classification",
      "Tick"
     ],
     "rows": [
      [
       "Near miss (no harm)",
       ""
      ],
      [
       "No harm",
       ""
      ],
      [
       "Minor harm",
       ""
      ],
      [
       "Moderate harm",
       ""
      ],
      [
       "Severe harm / sentinel event",
       ""
      ],
      [
       "Death",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Description of what happened",
     "text_hi": "3. क्या हुआ उसका विवरण",
     "text_mr": "3. काय घडले याचे वर्णन",
     "text_gu": "3. શું થયું તેનું વર્ણન"
    },
    {
     "type": "p",
     "text": "State the facts in sequence. Do not record opinions or names of staff in this section.",
     "exemplar": true,
     "text_hi": "तथ्यों को क्रम में बताएं। इस खंड में राय या कर्मचारियों के नाम दर्ज न करें।",
     "text_mr": "तथ्ये क्रमाने सांगा. या विभागात मते किंवा कर्मचाऱ्यांची नावे नोंदवू नका.",
     "text_gu": "હકીકતોને ક્રમમાં જણાવો. આ વિભાગમાં અભિપ્રાયો અથવા સ્ટાફના નામ નોંધશો નહીં."
    },
    {
     "type": "h2",
     "text": "4. Immediate action taken",
     "text_hi": "4. तत्काल की गई कार्रवाई",
     "text_mr": "4. तात्काळ कारवाई",
     "text_gu": "4. લેવાયેલ તાત્કાલિક પગલાં"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "5. Root cause analysis required?",
     "text_hi": "5. मूल कारण विश्लेषण की आवश्यकता है?",
     "text_mr": "5. मूळ कारण विश्लेषण आवश्यक आहे का?",
     "text_gu": "5. મૂળ કારણ વિશ્લેષણ જરૂરી છે?"
    },
    {
     "type": "table",
     "cols": [
      "Decision",
      "By whom",
      "Date"
     ],
     "rows": [
      [
       "Yes / No",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "6. CAPA reference",
     "text_hi": "6. CAPA संदर्भ",
     "text_mr": "6. CAPA संदर्भ",
     "text_gu": "6. CAPA સંદર્ભ"
    },
    {
     "type": "table",
     "cols": [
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
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: incident register with every entry traced to a CAPA number and a closure date, reviewed at the quality and safety committee.",
     "text_hi": "साक्ष्य: घटना रजिस्टर जिसमें प्रत्येक प्रविष्टि को CAPA नंबर और समापन तिथि से जोड़ा गया हो, जिसकी गुणवत्ता और सुरक्षा समिति द्वारा समीक्षा की जाती है।",
     "text_mr": "पुरावे: प्रत्येक नोंद CAPA क्रमांक आणि बंद करण्याच्या तारखेसह जोडलेली घटना रजिस्टर, गुणवत्ता आणि सुरक्षा समितीद्वारे पुनरावलोकन केले.",
     "text_gu": "પુરાવા: દરેક એન્ટ્રી CAPA નંબર અને ક્લોઝર તારીખ સાથે ટ્રેસ કરેલી ઇન્સિડન્ટ રજિસ્ટર, ગુણવત્તા અને સલામતી સમિતિમાં તેની સમીક્ષા કરવામાં આવે છે."
    }
   ]
  },
  {
   "id": "capa-form",
   "code": "FRM-CAPA",
   "title": "CAPA Form and Register",
   "category": "Form",
   "chapter": "Governance",
   "summary": "Corrective and preventive action, with effectiveness check.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Source",
     "text_hi": "1. स्रोत",
     "text_mr": "1. स्रोत",
     "text_gu": "1. સ્ત્રોત"
    },
    {
     "type": "table",
     "cols": [
      "Source",
      "Reference number",
      "Date"
     ],
     "rows": [
      [
       "Incident / audit / complaint / review",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Problem statement",
     "text_hi": "2. समस्या कथन",
     "text_mr": "2. समस्या विधान",
     "text_gu": "2. સમસ્યાનું નિવેદન"
    },
    {
     "type": "p",
     "text": "Describe the problem in one paragraph, with the data that shows it is a problem.",
     "exemplar": true,
     "text_hi": "समस्या का वर्णन एक पैराग्राफ में करें, उस डेटा के साथ जो दिखाता है कि यह एक समस्या है।",
     "text_mr": "ही समस्या आहे हे दर्शवणाऱ्या डेटासह, एका परिच्छेदात समस्येचे वर्णन करा.",
     "text_gu": "એક ફકરામાં સમસ્યાનું વર્ણન કરો, જેમાં તે સમસ્યા છે તે દર્શાવતો ડેટા સામેલ હોય."
    },
    {
     "type": "h2",
     "text": "3. Root cause",
     "text_hi": "3. मूल कारण",
     "text_mr": "3. मूळ कारण",
     "text_gu": "3. મૂળ કારણ"
    },
    {
     "type": "p",
     "text": "State the cause identified by the analysis, not the symptom.",
     "exemplar": true,
     "text_hi": "विश्लेषण द्वारा पहचाने गए कारण को बताएं, लक्षण को नहीं।",
     "text_mr": "विश्लेषणाद्वारे ओळखले गेलेले कारण सांगा, लक्षण नाही.",
     "text_gu": "વિશ્લેષણ દ્વારા ઓળખવામાં આવેલ કારણ જણાવો, લક્ષણ નહીં."
    },
    {
     "type": "h2",
     "text": "4. Action plan",
     "text_hi": "4. कार्य योजना",
     "text_mr": "4. कृती योजना",
     "text_gu": "4. કાર્ય યોજના"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Action",
      "Type (corrective / preventive)",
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
     "text": "5. Effectiveness check",
     "text_hi": "5. प्रभावशीलता की जाँच",
     "text_mr": "5. परिणामकारकता तपासणी",
     "text_gu": "5. અસરકારકતા તપાસ"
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
     "text": "Evidence: CAPA register showing at least one closed loop in the last six months, with an effectiveness check recorded after the action.",
     "text_hi": "साक्ष्य: CAPA रजिस्टर जो पिछले छह महीनों में कम से कम एक बंद लूप दिखाता हो, जिसमें कार्रवाई के बाद प्रभावशीलता की जाँच दर्ज हो।",
     "text_mr": "पुरावा: CAPA रजिस्टर ज्यामध्ये गेल्या सहा महिन्यांतील किमान एक क्लोज्ड लूप दिसत आहे, आणि कृतीनंतर परिणामकारकता तपासणी नोंदवली गेली आहे.",
     "text_gu": "પુરાવા: CAPA રજિસ્ટર જે છેલ્લા છ મહિનામાં ઓછામાં ઓછો એક બંધ લૂપ દર્શાવે છે, જેમાં ક્રિયા પછી અસરકારકતા તપાસ નોંધાયેલ છે."
    }
   ]
  },
  {
   "id": "internal-audit",
   "code": "AUD-INT",
   "title": "Internal Audit Plan and Report",
   "category": "Audit Tool",
   "chapter": "Governance",
   "summary": "Annual audit plan, audit checklist, findings and closure.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Annual audit plan",
     "text_hi": "1. वार्षिक ऑडिट योजना",
     "text_mr": "1. वार्षिक ऑडिट योजना",
     "text_gu": "1. વાર્ષિક ઓડિટ યોજના"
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
     "text": "2. Audit details",
     "text_hi": "2. ऑडिट विवरण",
     "text_mr": "2. ऑडिट तपशील",
     "text_gu": "2. ઓડિટ વિગતો"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Area audited",
       ""
      ],
      [
       "Date",
       ""
      ],
      [
       "Auditor",
       ""
      ],
      [
       "Departments covered",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Findings",
     "text_hi": "3. निष्कर्ष",
     "text_mr": "3. निष्कर्ष",
     "text_gu": "3. તારણો"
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
     "type": "h2",
     "text": "4. Summary",
     "text_hi": "4. सारांश",
     "text_mr": "4. सारांश",
     "text_gu": "4. સારાંશ"
    },
    {
     "type": "p",
     "text": "Record the number of findings by grade, the areas with repeated findings, and whether the previous audit's actions were closed.",
     "exemplar": true,
     "text_hi": "ग्रेड के अनुसार निष्कर्षों की संख्या, बार-बार आने वाले निष्कर्षों वाले क्षेत्र, और यह दर्ज करें कि क्या पिछले ऑडिट की कार्रवाइयाँ बंद की गई थीं।",
     "text_mr": "ग्रेडनुसार निष्कर्षांची संख्या, वारंवार निष्कर्ष येणारी क्षेत्रे आणि मागील ऑडिटच्या कृती पूर्ण झाल्या आहेत की नाही याची नोंद करा.",
     "text_gu": "ગ્રેડ મુજબ તારણોની સંખ્યા, વારંવાર તારણો ધરાવતા ક્ષેત્રો અને અગાઉના ઓડિટની ક્રિયાઓ બંધ કરવામાં આવી હતી કે કેમ તે નોંધો."
    },
    {
     "type": "evidence",
     "text": "Evidence: audit plan for the year, at least one completed audit report per quarter, closure evidence for the previous audit.",
     "text_hi": "साक्ष्य: वर्ष के लिए ऑडिट योजना, प्रति तिमाही कम से कम एक पूरा ऑडिट रिपोर्ट, पिछले ऑडिट के बंद होने का साक्ष्य।",
     "text_mr": "पुरावा: वर्षाची ऑडिट योजना, प्रत्येक तिमाहीत किमान एक पूर्ण झालेला ऑडिट अहवाल, मागील ऑडिटच्या समाप्तीचा पुरावा.",
     "text_gu": "પુરાવા: વર્ષ માટેની ઓડિટ યોજના, દર ત્રિમાસિક ગાળામાં ઓછામાં ઓછો એક પૂર્ણ થયેલ ઓડિટ રિપોર્ટ, અગાઉના ઓડિટ માટે ક્લોઝર પુરાવા."
    }
   ]
  },
  {
   "id": "opd-case-record",
   "code": "CLN-OPD",
   "title": "OPD Case Record — Classical Case Taking",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Full homoeopathic case record: complaint with chronology, generals, particulars, constitution, miasm, repertorisation, prescription.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient particulars",
     "text_hi": "1. मरीज़ की जानकारी",
     "text_mr": "1. रुग्णाची माहिती",
     "text_gu": "1. દર્દીની વિગતો"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "OPD number",
       ""
      ],
      [
       "Name",
       ""
      ],
      [
       "Age / sex",
       ""
      ],
      [
       "Occupation",
       ""
      ],
      [
       "Address and phone",
       ""
      ],
      [
       "Referred by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Presenting complaint with chronology",
     "text_hi": "2. कालक्रम के साथ वर्तमान शिकायत",
     "text_mr": "2. कालक्रमानुसार सध्याची तक्रार",
     "text_gu": "2. કાલક્રમ સાથે રજૂ થતી ફરિયાદ"
    },
    {
     "type": "table",
     "cols": [
      "Complaint",
      "Duration",
      "Onset",
      "Progress",
      "Modalities (better / worse)"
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
     "text": "3. History of present illness",
     "text_hi": "3. वर्तमान बीमारी का इतिहास",
     "text_mr": "3. सध्याच्या आजाराचा इतिहास",
     "text_gu": "3. વર્તમાન બીમારીનો ઇતિહાસ"
    },
    {
     "type": "p",
     "text": "Record the evolution of the complaint in the patient's own words, in sequence, with treatment taken so far and its effect.",
     "exemplar": true,
     "text_hi": "मरीज़ की अपनी बातों में, क्रमवार, अब तक ली गई दवा और उसके प्रभाव के साथ शिकायत के विकास को दर्ज करें।",
     "text_mr": "रुग्णाच्या स्वतःच्या शब्दांत, क्रमाने, आतापर्यंत घेतलेली उपचारपद्धती आणि त्याचा परिणाम यासह तक्रारीची उत्क्रांती नोंदवा.",
     "text_gu": "અત્યાર સુધી લીધેલી સારવાર અને તેની અસર સાથે, દર્દીના પોતાના શબ્દોમાં, ક્રમશઃ ફરિયાદની ઉત્ક્રાંતિ નોંધો."
    },
    {
     "type": "h2",
     "text": "4. Past, family, personal and treatment history",
     "text_hi": "4. अतीत, पारिवारिक, व्यक्तिगत और उपचार का इतिहास",
     "text_mr": "4. भूतकाळातील, कौटुंबिक, वैयक्तिक आणि उपचारांचा इतिहास",
     "text_gu": "4. ભૂતકાળનો, કૌટુંબિક, વ્યક્તિગત અને સારવારનો ઇતિહાસ"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Details"
     ],
     "rows": [
      [
       "Past illnesses and surgeries",
       ""
      ],
      [
       "Family history",
       ""
      ],
      [
       "Personal history (diet, sleep, bowel, bladder, menses)",
       ""
      ],
      [
       "Treatment history, including potencies and response",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Generals",
     "text_hi": "5. सामान्य बातें",
     "text_mr": "5. सर्वसाधारण",
     "text_gu": "5. સામાન્ય બાબતો"
    },
    {
     "type": "table",
     "cols": [
      "Mental generals",
      "Physical generals"
     ],
     "rows": [
      [
       "",
       ""
      ],
      [
       "",
       ""
      ],
      [
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "6. Particulars",
     "text_hi": "6. विवरण",
     "text_mr": "6. तपशील",
     "text_gu": "6. વિગતો"
    },
    {
     "type": "table",
     "cols": [
      "System",
      "Symptoms",
      "Modalities"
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
     "text": "7. Constitutional and miasmatic analysis",
     "text_hi": "7. संवैधानिक और मिआस्मैटिक विश्लेषण",
     "text_mr": "7. घटनात्मक आणि मिआझमॅटिक विश्लेषण",
     "text_gu": "7. બંધારણીય અને મિયાસ્મેટિક વિશ્લેષણ"
    },
    {
     "type": "table",
     "cols": [
      "Finding",
      "Entry"
     ],
     "rows": [
      [
       "Constitution / temperament",
       ""
      ],
      [
       "Predominant miasm",
       ""
      ],
      [
       "Miasmatic analysis",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "8. Physical examination and investigations",
     "text_hi": "8. शारीरिक जाँच और परीक्षण",
     "text_mr": "8. शारीरिक तपासणी आणि चाचण्या",
     "text_gu": "8. શારીરિક તપાસ અને તપાસો"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Observation"
     ],
     "rows": [
      [
       "General examination",
       ""
      ],
      [
       "Systemic examination",
       ""
      ],
      [
       "Investigations advised",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "9. Repertorisation and remedy selection",
     "text_hi": "9. रेपरटराइजेशन और दवा का चयन",
     "text_mr": "9. रेपरटरायझेशन आणि औषध निवड",
     "text_gu": "9. રેપોર્ટરાઇઝેશન અને ઉપાયની પસંદગી"
    },
    {
     "type": "table",
     "cols": [
      "Rubric",
      "Grade",
      "Remedy 1",
      "Remedy 2",
      "Remedy 3"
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
     "type": "p",
     "text": "Total score, remedy selected, and the reasoning for it.",
     "exemplar": true,
     "text_hi": "कुल स्कोर, चुनी गई दवा, और उसके कारण।",
     "text_mr": "एकूण गुण, निवडलेले औषध आणि त्यामागचे कारण.",
     "text_gu": "કુલ સ્કોર, પસંદ કરેલ ઉપાય અને તેના માટેનું તર્ક."
    },
    {
     "type": "h2",
     "text": "10. Prescription",
     "text_hi": "10. पर्ची",
     "text_mr": "10. प्रिस्क्रिप्शन",
     "text_gu": "10. પ્રિસ્ક્રિપ્શન"
    },
    {
     "type": "table",
     "cols": [
      "Remedy",
      "Potency",
      "Dose",
      "Repetition",
      "Dispensed by"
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
     "text": "11. Advice and follow-up date",
     "text_hi": "11. सलाह और फॉलो-अप की तारीख",
     "text_mr": "11. सल्ला आणि फॉलो-अप तारीख",
     "text_gu": "11. સલાહ અને ફોલો-અપ તારીખ"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: case records signed and dated by the practitioner, with the prescription traceable to the dispensing register.",
     "text_hi": "साक्ष्य: प्रैक्टिशनर द्वारा हस्ताक्षरित और दिनांकित केस रिकॉर्ड, जिसमें पर्ची डिस्पेंसिंग रजिस्टर से पता लगाई जा सके।",
     "text_mr": "पुरावा: प्रॅक्टिशनरने स्वाक्षरी केलेले आणि दिनांकित केस रेकॉर्ड्स, ज्यामध्ये प्रिस्क्रिप्शन डिस्पेन्सिंग रजिस्टरशी जोडता येईल.",
     "text_gu": "પુરાવા: પ્રેક્ટિશનર દ્વારા સહી કરેલ અને તારીખ સાથે કેસ રેકોર્ડ્સ, જેમાં પ્રિસ્ક્રિપ્શન ડિસ્પેન્સિંગ રજિસ્ટર સાથે ટ્રેસ કરી શકાય તેવું હોય."
    }
   ]
  },
  {
   "id": "follow-up",
   "code": "CLN-FU",
   "title": "Follow-up Record — Response and Direction of Cure",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Tracks response, aggravation and amelioration, potency change and the reason for it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "OPD / IPD number",
       ""
      ],
      [
       "Name",
       ""
      ],
      [
       "Follow-up number",
       ""
      ],
      [
       "Date",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Response since last visit",
     "text_hi": "2. पिछली मुलाकात के बाद से प्रतिक्रिया",
     "text_mr": "2. शेवटच्या भेटीपासूनचा प्रतिसाद",
     "text_gu": "2. છેલ્લી મુલાકાત પછીનો પ્રતિભાવ"
    },
    {
     "type": "table",
     "cols": [
      "Observation",
      "Entry"
     ],
     "rows": [
      [
       "Change in the presenting complaint",
       ""
      ],
      [
       "Aggravation — when, how long, what followed",
       ""
      ],
      [
       "Amelioration",
       ""
      ],
      [
       "New symptoms",
       ""
      ],
      [
       "Direction of cure (inside out, above down, reverse order)",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Assessment",
     "text_hi": "3. मूल्यांकन",
     "text_mr": "3. मूल्यांकन",
     "text_gu": "3. મૂલ્યાંકન"
    },
    {
     "type": "p",
     "text": "State whether the response is as expected, and the evidence for that judgement.",
     "exemplar": true,
     "text_hi": "बताएं कि प्रतिक्रिया उम्मीद के मुताबिक है या नहीं, और इस निर्णय का साक्ष्य दें।",
     "text_mr": "प्रतिसाद अपेक्षेप्रमाणे आहे की नाही ते सांगा आणि त्या निर्णयाचा पुरावा द्या.",
     "text_gu": "પ્રતિભાવ અપેક્ષા મુજબ છે કે કેમ તે જણાવો, અને તે નિર્ણય માટેનો પુરાવો આપો."
    },
    {
     "type": "h2",
     "text": "4. Plan",
     "text_hi": "4. योजना",
     "text_mr": "4. योजना",
     "text_gu": "4. યોજના"
    },
    {
     "type": "table",
     "cols": [
      "Decision",
      "Detail"
     ],
     "rows": [
      [
       "Continue / change potency / change remedy / stop",
       ""
      ],
      [
       "Reason for the decision",
       ""
      ],
      [
       "Next follow-up date",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: follow-up entries in date order, with the reason for each potency change recorded.",
     "text_hi": "साक्ष्य: तारीख के क्रम में फॉलो-अप प्रविष्टियाँ, जिसमें प्रत्येक पोटेंसी बदलने का कारण दर्ज हो।",
     "text_mr": "पुरावा: तारखेनुसार फॉलो-अप नोंदी, ज्यामध्ये प्रत्येक पॉटेन्सी बदलाचे कारण नोंदवले आहे.",
     "text_gu": "પુરાવા: તારીખ ક્રમમાં ફોલો-અપ એન્ટ્રીઓ, જેમાં દરેક પોટન્સી ફેરફારનું કારણ નોંધાયેલ હોય."
    }
   ]
  },
  {
   "id": "discharge-summary",
   "code": "CLN-DS",
   "title": "Discharge Summary",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Summary of the admission, treatment given, outcome and advice.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "IPD number",
       ""
      ],
      [
       "Name, age, sex",
       ""
      ],
      [
       "Date of admission",
       ""
      ],
      [
       "Date of discharge",
       ""
      ],
      [
       "Consultant",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Diagnosis on admission",
     "text_hi": "2. भर्ती के समय निदान",
     "text_mr": "2. दाखल करतानाचे निदान",
     "text_gu": "2. પ્રવેશ સમયે નિદાન"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "h2",
     "text": "3. Course in hospital",
     "text_hi": "3. अस्पताल में कोर्स",
     "text_mr": "3. रुग्णालयातील कालावधी",
     "text_gu": "3. હોસ્પિટલમાં કોર્સ"
    },
    {
     "type": "p",
     "text": "Record the treatment given, the potencies used, the response and any adverse event.",
     "exemplar": true,
     "text_hi": "दी गई दवा, इस्तेमाल की गई पोटेंसी, प्रतिक्रिया और किसी भी प्रतिकूल घटना को दर्ज करें।",
     "text_mr": "दिलेले उपचार, वापरलेली पॉटेन्सी, प्रतिसाद आणि कोणतीही प्रतिकूल घटना नोंदवा.",
     "text_gu": "આપેલી સારવાર, ઉપયોગમાં લેવાયેલી પોટન્સી, પ્રતિભાવ અને કોઈપણ પ્રતિકૂળ ઘટના નોંધો."
    },
    {
     "type": "h2",
     "text": "4. Condition at discharge",
     "text_hi": "4. छुट्टी के समय स्थिति",
     "text_mr": "4. डिस्चार्जच्या वेळी स्थिती",
     "text_gu": "4. ડિસ્ચાર્જ વખતે સ્થિતિ"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Observation"
     ],
     "rows": [
      [
       "General condition",
       ""
      ],
      [
       "Vitals",
       ""
      ],
      [
       "Investigations",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Advice on discharge",
     "text_hi": "5. छुट्टी पर सलाह",
     "text_mr": "5. डिस्चार्जवरील सल्ला",
     "text_gu": "5. ડિસ્ચાર્જ અંગેની સલાહ"
    },
    {
     "type": "table",
     "cols": [
      "Remedy",
      "Potency",
      "Dose",
      "Duration"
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
     "type": "p",
     "text": "Diet, activity, follow-up date and when to return urgently.",
     "exemplar": true,
     "text_hi": "आहार, गतिविधि, फॉलो-अप की तारीख और कब तुरंत वापस आना है।",
     "text_mr": "आहार, हालचाल, फॉलो-अप तारीख आणि तातडीने कधी परत यावे.",
     "text_gu": "આહાર, પ્રવૃત્તિ, ફોલો-અપ તારીખ અને તાત્કાલિક ક્યારે પાછા આવવું."
    },
    {
     "type": "evidence",
     "text": "Evidence: discharge summary signed by the treating practitioner and countersigned where required, copy given to the patient.",
     "text_hi": "साक्ष्य: इलाज करने वाले प्रैक्टिशनर द्वारा हस्ताक्षरित डिस्चार्ज सारांश और जहाँ आवश्यक हो वहाँ प्रतिहस्ताक्षरित, मरीज़ को एक कॉपी दी गई हो।",
     "text_mr": "पुरावा: उपचार करणाऱ्या प्रॅक्टिशनरने स्वाक्षरी केलेला डिस्चार्ज सारांश आणि आवश्यकतेनुसार प्रतिस्वाक्षरी केलेला, रुग्णाला दिलेली प्रत.",
     "text_gu": "પુરાવા: સારવાર કરતા પ્રેક્ટિશનર દ્વારા સહી કરેલ ડિસ્ચાર્જ સારાંશ અને જ્યાં જરૂરી હોય ત્યાં કાઉન્ટરસાઇન કરેલ, દર્દીને નકલ આપવામાં આવી હોય."
    }
   ]
  },
  {
   "id": "consent-general",
   "code": "CLN-CON",
   "title": "Informed Consent for Treatment",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Consent in language the patient understands, with the specific risks explained.",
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
       "Name",
       ""
      ],
      [
       "Age / sex",
       ""
      ],
      [
       "OPD / IPD number",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. What has been explained",
     "text_hi": "2. क्या समझाया गया है",
     "text_mr": "2. काय स्पष्ट केले गेले आहे",
     "text_gu": "2. શું સમજાવવામાં આવ્યું છે"
    },
    {
     "type": "p",
     "text": "The nature of the condition, the treatment proposed, the expected benefit, the alternatives, and the possibility of aggravation in the initial period. The explanation was given in a language the patient understands.",
     "exemplar": true,
     "text_hi": "स्थिति की प्रकृति, प्रस्तावित उपचार, अपेक्षित लाभ, विकल्प, और शुरुआती अवधि में बिगड़ने की संभावना। यह स्पष्टीकरण ऐसी भाषा में दिया गया जिसे मरीज समझता है।",
     "text_gu": "બીજની પ્રકૃતિ, સૂચિત સારવાર, અપેક્ષિત લાભ, વિકલ્પો અને પ્રારંભિક સમયગાળામાં બીમારી વધવાની શક્યતા. સમજૂતી દર્દી સમજતો હોય તેવી ભાષામાં આપવામાં આવી હતી.",
     "text_mr": "स्थितीचे स्वरूप, प्रस्तावित उपचार, अपेक्षित फायदा, पर्याय आणि सुरुवातीच्या काळात त्रास वाढण्याची शक्यता. हे स्पष्टीकरण रुग्णाला समजेल अशा भाषेत दिले गेले."
    },
    {
     "type": "h2",
     "text": "3. Consent",
     "text_hi": "3. सहमति",
     "text_mr": "3. संमती",
     "text_gu": "3. સંમતિ"
    },
    {
     "type": "p",
     "text": "I have understood the explanation and give my consent for the treatment proposed, and for the sharing of my records with those involved in my care.",
     "exemplar": true,
     "text_hi": "मैंने स्पष्टीकरण समझ लिया है और प्रस्तावित उपचार के लिए, तथा अपनी देखभाल में शामिल लोगों के साथ अपने रिकॉर्ड साझा करने के लिए अपनी सहमति देता हूँ।",
     "text_mr": "मला दिलेले स्पष्टीकरण समजले आहे आणि प्रस्तावित उपचारांसाठी, तसेच माझ्या काळजीमध्ये सामील असलेल्यांसोबत माझ्या नोंदी शेअर करण्यासाठी मी माझी संमती देत आहे.",
     "text_gu": "હું સમજૂતી સમજી ગયો છું અને સૂચિત સારવાર માટે, અને મારી સંભાળમાં સામેલ લોકો સાથે મારા રેકોર્ડ શેર કરવા માટે મારી સંમતિ આપું છું."
    },
    {
     "type": "table",
     "cols": [
      "Patient / guardian name",
      "Relation",
      "Signature",
      "Date and time"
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
     "type": "table",
     "cols": [
      "Explained by (name, designation)",
      "Signature",
      "Date and time"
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
     "text": "Evidence: consents filed in the case record, with the language of explanation noted and a witness signature where the patient cannot sign.",
     "text_hi": "साक्ष्य: केस रिकॉर्ड में दाखिल किए गए सहमति पत्र, जिसमें समझाए गए तरीके की भाषा नोट की गई हो और जहाँ मरीज़ हस्ताक्षर न कर सके वहाँ गवाह के हस्ताक्षर हों।",
     "text_mr": "पुरावा: केस रेकॉर्डमध्ये दाखल केलेली संमतीपत्रे, स्पष्टीकरणाची भाषा नोंदवलेली आणि रुग्ण स्वाक्षरी करू शकत नसल्यास साक्षीदाराची स्वाक्षरी.",
     "text_gu": "પુરાવા: કેસ રેકોર્ડમાં ફાઇલ કરેલી સંમતિઓ, જેમાં સમજૂતીની ભાષા નોંધાયેલ હોય અને જ્યાં દર્દી સહી કરી શકતો ન હોય ત્યાં સાક્ષીની સહી હોય."
    }
   ]
  },
  {
   "id": "lama-dama",
   "code": "CLN-LAMA",
   "title": "LAMA / DAMA Record",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Record of discharge against medical advice, with the risks explained.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_mr": "1. रुग्ण",
     "text_hi": "1. मरीज़",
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
       "IPD number",
       ""
      ],
      [
       "Name",
       ""
      ],
      [
       "Date and time of request",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Risks explained",
     "text_hi": "2. जोखिम समझाए गए",
     "text_mr": "1. स्पष्ट केलेले धोके",
     "text_gu": "2. જોખમો સમજાવવામાં આવ્યા છે"
    },
    {
     "type": "p",
     "text": "The patient or guardian was told the likely consequences of leaving before the treating practitioner advises, and that care may be resumed on return.",
     "exemplar": true,
     "text_hi": "मरीज या अभिभावक को बताया गया कि इलाज करने वाले चिकित्सक की सलाह से पहले चले जाने के संभावित परिणाम हो सकते हैं, और लौटने पर देखभाल फिर से शुरू की जा सकती है।",
     "text_gu": "દર્દી અથવા વાલીને સારવાર કરતા પ્રેક્ટિશનરની સલાહ પહેલાં છોડી જવાના સંભવિત પરિણામો વિશે જણાવવામાં આવ્યું હતું, અને પાછા ફરવા પર સંભાળ ફરી શરૂ થઈ શકે છે.",
     "text_mr": "उपचार करणाऱ्या प्रॅक्टिशनरने सल्ला देण्यापूर्वी निघून जाण्याचे संभाव्य परिणाम रुग्णाला किंवा पालकाला सांगितले गेले, आणि परत आल्यावर उपचार पुन्हा सुरू केले जाऊ शकतात असेही सांगितले."
    },
    {
     "type": "h2",
     "text": "3. Statement",
     "text_hi": "3. बयान",
     "text_mr": "3. निवेदन",
     "text_gu": "3. નિવેદન"
    },
    {
     "type": "p",
     "text": "I am leaving against medical advice of my own accord and take responsibility for the decision.",
     "exemplar": true,
     "text_hi": "मैं अपनी मर्जी से चिकित्सीय सलाह के खिलाफ जा रहा हूँ और इस निर्णय की जिम्मेदारी लेता हूँ।",
     "text_mr": "मी स्वतःच्या इच्छेने वैद्यकीय सल्ल्याच्या विरुद्ध जात आहे आणि या निर्णयाची जबाबदारी घेत आहे.",
     "text_gu": "હું મારી પોતાની ઇચ્છાથી તબીબી સલાહ વિરુદ્ધ જઈ રહ્યો છું અને આ નિર્ણયની જવાબદારી લઉં છું."
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "Relation",
      "Signature",
      "Witness",
      "Date and time"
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
     "text": "Evidence: LAMA register with entries traced to a signed form in the case record.",
     "text_hi": "साक्ष्य: LAMA रजिस्टर जिसमें प्रविष्टियाँ केस रिकॉर्ड में एक हस्ताक्षरित फॉर्म से पता लगाई जा सकें।",
     "text_mr": "पुरावा: केस रेकॉर्डमधील स्वाक्षरी केलेल्या फॉर्मशी जुळणाऱ्या नोंदी असलेले LAMA रजिस्टर.",
     "text_gu": "પુરાવા: કેસ રેકોર્ડમાં સહી કરેલ ફોર્મ સાથે ટ્રેસ કરેલી એન્ટ્રીઓ સાથેનું LAMA રજિસ્ટર."
    }
   ]
  },
  {
   "id": "referral",
   "code": "CLN-REF",
   "title": "Referral and Transfer Form",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Referral out and transfer, with the clinical summary the receiving facility needs.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "OPD / IPD number",
       ""
      ],
      [
       "Referring practitioner",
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
     "text_hi": "3. क्लिनिकल सारांश",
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
      "Time of handover"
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
     "text": "Evidence: referral register, copies of the form, and confirmation of receipt from the receiving facility for transfers.",
     "text_hi": "साक्ष्य: रेफरल रजिस्टर, फॉर्म की प्रतियाँ, और ट्रांसफर के लिए प्राप्त करने वाली सुविधा से प्राप्ति की पुष्टि।",
     "text_mr": "पुरावा: रेफरल रजिस्टर, फॉर्मच्या प्रती, आणि हस्तांतरणासाठी प्राप्तकर्त्या सुविधेकडून पावतीची पुष्टी.",
     "text_gu": "પુરાવા: રેફરલ રજિસ્ટર, ફોર્મની નકલો અને ટ્રાન્સફર માટે પ્રાપ્ત કરતી સુવિધા તરફથી રસીદની પુષ્ટિ."
    }
   ]
  },
  {
   "id": "adr-report",
   "code": "CLN-ADR",
   "title": "Adverse Drug Reaction / Remedy Reaction Report",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Reports an unexpected reaction, with the potency, batch and outcome.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient and remedy",
     "text_hi": "1. मरीज़ और दवा",
     "text_mr": "1. रुग्ण आणि औषध",
     "text_gu": "1. દર્દી અને ઉપાય"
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
       "Remedy and potency",
       ""
      ],
      [
       "Batch / source",
       ""
      ],
      [
       "Dose and duration before reaction",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Reaction",
     "text_hi": "2. प्रतिक्रिया",
     "text_mr": "2. प्रतिक्रिया",
     "text_gu": "2. પ્રતિક્રિયા"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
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
     "text": "3. Assessment",
     "text_hi": "3. मूल्यांकन",
     "text_mr": "3. मूल्यांकन",
     "text_gu": "3. મૂલ્યાંકન"
    },
    {
     "type": "p",
     "text": "Whether this was an expected aggravation, an idiosyncratic reaction or unrelated, and the basis for that view.",
     "exemplar": true,
     "text_hi": "क्या यह अपेक्षित वृद्धि थी, एक इडियोसिंक्रेटिक प्रतिक्रिया थी या असंबंधित थी, और इस विचार का आधार।",
     "text_mr": "ही अपेक्षित वाढ होती, वैयक्तिक प्रतिक्रिया होती की असंबंधित होती, आणि त्या दृष्टिकोनाचा आधार काय.",
     "text_gu": "શું આ અપેક્ષિત વધારો હતો, આઇડિયોસિંક્રેટિક પ્રતિક્રિયા હતી કે અસંબંધિત હતી, અને તે દૃષ્ટિકોણનો આધાર શું હતો."
    },
    {
     "type": "h2",
     "text": "4. Action",
     "text_hi": "4. कार्रवाई",
     "text_mr": "4. कृती",
     "text_gu": "4. ક્રિયા"
    },
    {
     "type": "table",
     "cols": [
      "Action on remedy",
      "Action on batch",
      "CAPA number"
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
     "text": "Evidence: ADR register reviewed at the pharmacy and therapeutics meeting, batch withdrawn where a batch defect is suspected.",
     "text_hi": "साक्ष्य: फार्मेसी और थेराप्यूटिक्स बैठक में ADR रजिस्टर की समीक्षा, जहाँ बैच में खराबी का संदेह हो वहाँ बैच वापस लिया गया।",
     "text_mr": "पुरावा: फार्मसी आणि थेरप्युटिक्स मीटिंगमध्ये ADR रजिस्टरचे पुनरावलोकन केले, बॅचमध्ये दोष असल्याचा संशय असल्यास ती बॅच मागे घेतली.",
     "text_gu": "પુરાવા: ફાર્મસી અને થેરાપ્યુટિક્સ મીટિંગમાં ADR રજિસ્ટરની સમીક્ષા કરવામાં આવી હોય, જ્યાં બેચ ખામીની શંકા હોય ત્યાં બેચ પાછી ખેંચી લેવામાં આવી હોય."
    }
   ]
  },
  {
   "id": "potency-register",
   "code": "PHR-POT",
   "title": "Potency Tracking Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Chain from mother tincture upward, with source, batch and preparer for each potency.",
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
     "text": "To make it possible, for any potency in the pharmacy, to trace it back to the mother tincture or source drug, the batch it came from, who prepared it and when.",
     "exemplar": true,
     "text_hi": "फार्मेसी में किसी भी पोटेंसी के लिए, उसे मदर टिंचर या स्रोत दवा, जिस बैच से वह आया है, किसने और कब तैयार किया, तक पता लगाना संभव बनाना।",
     "text_mr": "फार्मसीमधील कोणत्याही पॉटेन्सीसाठी, ती मूळ मदर टिंचर किंवा स्रोत औषधापर्यंत, ती कोणत्या बॅचमधून आली, ती कोणी आणि कधी तयार केली हे शोधणे शक्य करणे.",
     "text_gu": "ફાર્મસીમાં કોઈપણ પોટન્સી માટે, તેને મધર ટિંકચર અથવા સ્ત્રોત દવા, તે જે બેચમાંથી આવી છે, તેને કોણે તૈયાર કરી અને ક્યારે તૈયાર કરી તે ટ્રેસ કરવાનું શક્ય બનાવવા માટે."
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
      "Remedy",
      "Potency prepared",
      "From potency / source",
      "Batch of source",
      "Vehicle used",
      "Quantity",
      "Prepared by",
      "Checked by"
     ],
     "rows": [
      [
       "1",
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
       "2",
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
       "3",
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
       "4",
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
       "5",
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
     "text": "3. Back-potency register",
     "text_hi": "3. बैक-पोटेंसी रजिस्टर",
     "text_mr": "3. बॅक-पॉटेन्सी रजिस्टर",
     "text_gu": "3. બેક-પોટન્સી રજિસ્ટર"
    },
    {
     "type": "p",
     "text": "Where a stock is built up from a higher potency down, record the direction, the reason and the practitioner who authorised it.",
     "exemplar": true,
     "text_hi": "जहाँ उच्च पोटेंसी से नीचे की ओर स्टॉक बनाया जाता है, दिशा, कारण और इसे अधिकृत करने वाले प्रैक्टिशनर को दर्ज करें।",
     "text_mr": "जिथे उच्च पॉटेन्सीवरून खाली स्टॉक तयार केला जातो, तिथे दिशा, कारण आणि त्याला अधिकृत करणाऱ्या प्रॅक्टिशनरची नोंद करा.",
     "text_gu": "જ્યાં ઉચ્ચ પોટન્સીથી નીચે તરફ સ્ટોક બનાવવામાં આવે છે, ત્યાં દિશા, કારણ અને તેને અધિકૃત કરનાર પ્રેક્ટિશનર નોંધો."
    },
    {
     "type": "evidence",
     "text": "Evidence: register current to the last working day, spot-check any potency on the shelf back to its source in under five minutes.",
     "text_hi": "साक्ष्य: रजिस्टर अंतिम कार्य दिवस तक अद्यतन हो, शेल्फ पर किसी भी पोटेंसी को पाँच मिनट से कम समय में उसके स्रोत तक स्पॉट-चेक किया जा सके।",
     "text_mr": "पुरावा: शेवटच्या कामाच्या दिवसापर्यंतचे रजिस्टर अद्ययावत, शेल्फवरील कोणतीही पॉटेन्सी पाच मिनिटांच्या आत तिच्या स्रोतापर्यंत तपासणे.",
     "text_gu": "પુરાવા: છેલ્લા કામકાજના દિવસ સુધીનું રજિસ્ટર અપ-ટુ-ડેટ હોય, શેલ્ફ પરની કોઈપણ પોટન્સીને પાંચ મિનિટથી ઓછા સમયમાં તેના સ્ત્રોત સુધી સ્પોટ-ચેક કરી શકાય."
    }
   ]
  },
  {
   "id": "mother-tincture",
   "code": "PHR-MT",
   "title": "Mother Tincture Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Source, alcohol percentage, batch, receipt and consumption of each mother tincture.",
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
      "Remedy",
      "Manufacturer",
      "Batch no.",
      "Mfg date",
      "Expiry",
      "Alcohol %",
      "Qty received",
      "Date received",
      "Balance",
      "Received by"
     ],
     "rows": [
      [
       "1",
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
       "2",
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
       "3",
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
       "4",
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
     "text": "2. Vehicle quality",
     "text_hi": "2. वाहन की गुणवत्ता",
     "text_mr": "2. वाहनाची गुणवत्ता",
     "text_gu": "2. વાહનની ગુણવત્તા"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Vehicle (ethanol strength)",
      "Batch",
      "Test performed",
      "Result",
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
     "text": "Evidence: purchase invoices reconciled against the register, vehicle quality records, expired stock segregated.",
     "text_hi": "साक्ष्य: रजिस्टर के साथ मिलान की गई खरीद चालान, वाहन गुणवत्ता रिकॉर्ड, एक्सपायर स्टॉक अलग रखा गया हो।",
     "text_mr": "पुरावा: रजिस्टरशी खरेदीच्या बिलांची जुळवाजुळव, वाहनाच्या गुणवत्तेचे रेकॉर्ड्स, कालबाह्य स्टॉक वेगळा ठेवलेला.",
     "text_gu": "પુરાવા: રજિસ્ટર સામે ખરીદી ઇન્વૉઇસનું સમાધાન કરેલ હોય, વાહનની ગુણવત્તાના રેકોર્ડ્સ હોય, એક્સપાયર થયેલ સ્ટોક અલગ કરેલ હોય."
    }
   ]
  },
  {
   "id": "dispensing-log",
   "code": "PHR-DIS",
   "title": "Dispensing Log",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Every issue against a prescription, with remedy, potency, quantity and dispenser.",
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
      "Patient name",
      "OPD / IPD no.",
      "Prescriber",
      "Remedy",
      "Potency",
      "Quantity",
      "Batch",
      "Dispensed by"
     ],
     "rows": [
      [
       "1",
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
       "2",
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
       "3",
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
       "4",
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
       "5",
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
     "text": "2. Controls",
     "text_hi": "2. नियंत्रण",
     "text_mr": "2. नियंत्रणे",
     "text_gu": "2. નિયંત્રણો"
    },
    {
     "type": "p",
     "text": "Prescriptions are checked for legibility, dose and potency before issue. Discrepancies are recorded and referred to the prescriber the same day.",
     "exemplar": true,
     "text_hi": "जारी करने से पहले पर्चियों की पठनीयता, खुराक और पोटेंसी की जाँच की जाती है। विसंगतियों को दर्ज किया जाता है और उसी दिन लिखने वाले को सूचित किया जाता है।",
     "text_mr": "प्रिस्क्रिप्शन जारी करण्यापूर्वी वाचनीयता, डोस आणि पॉटेन्सी तपासली जाते. तफावत नोंदवली जाते आणि त्याच दिवशी प्रिस्क्राइब करणाऱ्याला कळवली जाते.",
     "text_gu": "પ્રિસ્ક્રિપ્શન જારી કરતા પહેલા વાંચી શકાય તેવા હોવા, ડોઝ અને પોટન્સી માટે તપાસવામાં આવે છે. વિસંગતતાઓ નોંધવામાં આવે છે અને તે જ દિવસે પ્રિસ્ક્રાઇબરને મોકલવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: log reconciled to the daily OPD and IPD census for a sample day.",
     "text_hi": "साक्ष्य: नमूने के रूप में एक दिन के लिए दैनिक OPD और IPD जनगणना के साथ लॉग का मिलान।",
     "text_mr": "पुरावा: नमुना दिवसासाठी दैनंदिन OPD आणि IPD जनगणनेशी लॉगची जुळवाजुळव.",
     "text_gu": "પુરાવા: નમૂનારૂપ દિવસ માટે દૈનિક OPD અને IPD વસ્તી ગણતરી સાથે લોગનું સમાધાન કરવામાં આવ્યું હોય."
    }
   ]
  },
  {
   "id": "expiry-register",
   "code": "PHR-EXP",
   "title": "Expiry and Destruction Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Near-expiry review, withdrawal and witnessed destruction.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Near-expiry review",
     "text_hi": "1. समाप्ति के करीब की समीक्षा",
     "text_mr": "1. कालबाह्य होण्याच्या जवळ असलेल्यांचे पुनरावलोकन",
     "text_gu": "1. નજીક-એક્સપાયરી સમીક્ષા"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Remedy / item",
      "Batch",
      "Expiry",
      "Qty",
      "Action (use first / withdraw)"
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
      "Qty",
      "Reason",
      "Method",
      "Witnessed by"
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
     "type": "p",
     "text": "Destruction is recorded on the day it happens, with the signature of the person destroying and one witness.",
     "exemplar": true,
     "text_hi": "विनाश जिस दिन होता है उसी दिन दर्ज किया जाता है, जिसमें नष्ट करने वाले व्यक्ति और एक गवाह के हस्ताक्षर होते हैं।",
     "text_mr": "विनाश ज्या दिवशी होतो त्या दिवशी नोंदवला जातो, ज्यावर नष्ट करणाऱ्या व्यक्तीची आणि एका साक्षीदाराची स्वाक्षरी असते.",
     "text_gu": "વિનાશ જે દિવસે થાય તે દિવસે નોંધવામાં આવે છે, જેમાં તેનો નાશ કરનાર વ્યક્તિ અને એક સાક્ષીની સહી હોય છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register signed by two persons, no expired item on the dispensing shelf on inspection.",
     "text_hi": "साक्ष्य: दो व्यक्तियों द्वारा हस्ताक्षरित रजिस्टर, निरीक्षण पर डिस्पेंसिंग शेल्फ पर कोई एक्सपायर आइटम न हो।",
     "text_mr": "पुरावा: दोन व्यक्तींनी स्वाक्षरी केलेले रजिस्टर, तपासणीत डिस्पेन्सिंग शेल्फवर कोणतीही कालबाह्य वस्तू नाही.",
     "text_gu": "પુરાવા: બે વ્યક્તિઓ દ્વારા સહી કરેલ રજિસ્ટર, નિરીક્ષણ પર ડિસ્પેન્સિંગ શેલ્ફ પર કોઈ એક્સપાયર થયેલ વસ્તુ ન હોય."
    }
   ]
  },
  {
   "id": "nursing-assessment",
   "code": "NUR-ASM",
   "title": "Nursing Assessment and Care Plan",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Assessment on admission and the plan that follows from it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "Name",
       ""
      ],
      [
       "IPD number",
       ""
      ],
      [
       "Date and time of assessment",
       ""
      ],
      [
       "Assessed by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Assessment",
     "text_hi": "2. मूल्यांकन",
     "text_mr": "2. मूल्यांकन",
     "text_gu": "2. મૂલ્યાંકન"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Observation"
     ],
     "rows": [
      [
       "General condition",
       ""
      ],
      [
       "Vitals",
       ""
      ],
      [
       "Mobility and fall risk",
       ""
      ],
      [
       "Pressure ulcer risk",
       ""
      ],
      [
       "Nutrition and hydration",
       ""
      ],
      [
       "Pain",
       ""
      ],
      [
       "Skin and hygiene",
       ""
      ],
      [
       "Elimination",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Care plan",
     "text_hi": "3. देखभाल योजना",
     "text_mr": "3. काळजी योजना",
     "text_gu": "3. કેર પ્લાન"
    },
    {
     "type": "table",
     "cols": [
      "Problem identified",
      "Goal",
      "Nursing action",
      "Frequency",
      "Evaluation"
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
     "type": "evidence",
     "text": "Evidence: assessment completed within the stated time of admission, care plan reviewed and countersigned each shift.",
     "text_hi": "साक्ष्य: भर्ती के बताए गए समय के भीतर मूल्यांकन पूरा किया गया हो, देखभाल योजना की समीक्षा की गई हो और प्रत्येक शिफ्ट में प्रतिहस्ताक्षरित हो।",
     "text_mr": "पुरावा: प्रवेशाच्या नमूद केलेल्या वेळेत मूल्यांकन पूर्ण झाले, प्रत्येक शिफ्टमध्ये काळजी योजनेचे पुनरावलोकन आणि प्रतिस्वाक्षरी केली.",
     "text_gu": "પુરાવા: પ્રવેશના જણાવેલ સમયની અંદર મૂલ્યાંકન પૂર્ણ થયેલ હોય, દરેક શિફ્ટમાં કેર પ્લાનની સમીક્ષા અને કાઉન્ટરસાઇન કરેલ હોય."
    }
   ]
  },
  {
   "id": "vitals-chart",
   "code": "NUR-VIT",
   "title": "Vital Signs Chart",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Four-hourly observations with the range for escalation stated.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
     "text_mr": "1. रुग्ण",
     "text_gu": "1. દર્દી"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "IPD no.",
      "Bed",
      "Consultant"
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
     "text": "2. Observations",
     "text_hi": "2. अवलोकन",
     "text_mr": "2. निरीक्षणे",
     "text_gu": "2. અવલોકનો"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Temp",
      "Pulse",
      "BP",
      "Resp",
      "SpO2",
      "Weight",
      "Nurse"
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
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Escalation",
     "text_hi": "3. एस्केलेशन",
     "text_mr": "3. एस्केलेशन",
     "text_gu": "3. એસ્કેલેશન"
    },
    {
     "type": "p",
     "text": "Record the values at which the treating practitioner must be informed, and to whom the call is made.",
     "exemplar": true,
     "text_hi": "उन मानों को दर्ज करें जिन पर इलाज करने वाले प्रैक्टिशनर को सूचित किया जाना चाहिए, और कॉल किससे की जाती है।",
     "text_mr": "उपचार करणाऱ्या प्रॅक्टिशनरला कोणत्या मूल्यांवर सूचित केले पाहिजे आणि कोणाला कॉल केला जातो याची नोंद करा.",
     "text_gu": "જે મૂલ્યો પર સારવાર કરતા પ્રેક્ટિશનરને જાણ કરવી આવશ્યક છે, અને કોને કૉલ કરવામાં આવે છે તે નોંધો."
    },
    {
     "type": "evidence",
     "text": "Evidence: chart complete for every admission, gaps explained, escalation recorded where a value crossed the stated range.",
     "text_hi": "साक्ष्य: हर भर्ती के लिए चार्ट पूरा हो, कमियों को समझाया गया हो, जहाँ कोई मान बताए गए दायरे को पार कर गया हो वहाँ एस्केलेशन दर्ज हो।",
     "text_mr": "पुरावा: प्रत्येक प्रवेशासाठी चार्ट पूर्ण, त्रुटींचे स्पष्टीकरण, मूल्य नमूद केलेल्या श्रेणीच्या बाहेर गेल्यास एस्केलेशन नोंदवले.",
     "text_gu": "પુરાવા: દરેક પ્રવેશ માટે ચાર્ટ પૂર્ણ હોય, ખાલી જગ્યાઓ સમજાવવામાં આવી હોય, જ્યારે કોઈ મૂલ્ય જણાવેલ શ્રેણીને પાર કરે ત્યારે એસ્કેલેશન નોંધાયેલ હોય."
    }
   ]
  },
  {
   "id": "medication-record",
   "code": "NUR-MAR",
   "title": "Medication Administration Record",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Every dose given, by whom, and any omission with the reason.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
     "text_mr": "1. रुग्ण",
     "text_gu": "1. દર્દી"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "IPD no.",
      "Allergies",
      "Consultant"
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
     "text": "2. Record",
     "text_hi": "2. रिकॉर्ड",
     "text_mr": "2. नोंद",
     "text_gu": "2. રેકોર્ડ"
    },
    {
     "type": "table",
     "cols": [
      "Remedy / medicine",
      "Potency / dose",
      "Route",
      "Frequency",
      "Date",
      "Time",
      "Given by",
      "Omitted — reason"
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
     "text": "Evidence: record signed at the time of administration, omissions explained, allergies recorded on the front of the chart.",
     "text_hi": "साक्ष्य: प्रशासन के समय रिकॉर्ड हस्ताक्षरित हो, छूटे हुए हिस्सों को समझाया गया हो, एलर्जी चार्ट के सामने दर्ज की गई हो।",
     "text_mr": "पुरावा: प्रशासनाच्या वेळी स्वाक्षरी केलेली नोंद, वगळलेल्या गोष्टींचे स्पष्टीकरण, चार्टच्या समोरच्या बाजूला ॲलर्जी नोंदवल्या.",
     "text_gu": "પુરાવા: વહીવટના સમયે સહી કરેલ રેકોર્ડ, ચૂક સમજાવેલ હોય, ચાર્ટની આગળની બાજુએ એલર્જી નોંધાયેલ હોય."
    }
   ]
  },
  {
   "id": "faculty-file",
   "code": "HR-FAC",
   "title": "Faculty / Staff Personal File Checklist",
   "category": "HR File",
   "chapter": "Teaching",
   "summary": "Everything the file must contain, mapped to the schedule requirement it satisfies.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Identification",
     "text_hi": "1. पहचान",
     "text_mr": "1. ओळख",
     "text_gu": "1. ઓળખ"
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
       "Date of joining",
       ""
      ],
      [
       "Employee code",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Qualifications and registration",
     "text_hi": "2. योग्यता और पंजीकरण",
     "text_mr": "2. पात्रता आणि नोंदणी",
     "text_gu": "2. લાયકાત અને નોંધણી"
    },
    {
     "type": "table",
     "cols": [
      "Qualification",
      "Institution",
      "Year",
      "Registration no.",
      "Council",
      "Valid to"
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
     "text": "3. File checklist",
     "text_hi": "3. फ़ाइल चेकलिस्ट",
     "text_mr": "3. फाईल चेकलिस्ट",
     "text_gu": "3. ફાઇલ ચેકલિસ્ટ"
    },
    {
     "type": "table",
     "cols": [
      "Document",
      "Present (Y/N)",
      "Verified by"
     ],
     "rows": [
      [
       "Application and CV",
       "",
       ""
      ],
      [
       "Degree and postgraduate certificates",
       "",
       ""
      ],
      [
       "Council registration, current",
       "",
       ""
      ],
      [
       "Appointment order",
       "",
       ""
      ],
      [
       "Job description signed",
       "",
       ""
      ],
      [
       "Joining report",
       "",
       ""
      ],
      [
       "Orientation record",
       "",
       ""
      ],
      [
       "Teaching experience certificates",
       "",
       ""
      ],
      [
       "Research publications",
       "",
       ""
      ],
      [
       "Attendance and leave record",
       "",
       ""
      ],
      [
       "Annual appraisal",
       "",
       ""
      ],
      [
       "Training and continuing education record",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Notes",
     "text_hi": "4. नोट्स",
     "text_mr": "4. नोट्स",
     "text_gu": "4. નોંધો"
    },
    {
     "type": "p",
     "text": "Record any shortfall against the schedule requirement and the plan to close it.",
     "exemplar": true,
     "text_hi": "शेड्यूल की आवश्यकता के मुकाबले किसी भी कमी को रिकॉर्ड करें और उसे दूर करने की योजना बताएं।",
     "text_mr": "वेळापत्रकातील आवश्यकतेनुसार असलेल्या कमतरतेची नोंद करा आणि ती भरून काढण्याची योजना करा.",
     "text_gu": "સમયપત્રકની જરૂરિયાત સામેની કોઈપણ ઘટ અને તેને પૂરી કરવાની યોજના નોંધો."
    },
    {
     "type": "evidence",
     "text": "Evidence: file complete for every faculty member, registration current, appraisal for the last year on file.",
     "text_hi": "साक्ष्य: हर फ़ैकल्टी सदस्य के लिए पूरी फ़ाइल, वर्तमान पंजीकरण, पिछले वर्ष का मूल्यांकन फ़ाइल में मौजूद।",
     "text_mr": "पुरावा: प्रत्येक फॅकल्टी सदस्यासाठी पूर्ण फाईल, नोंदणी अद्ययावत, मागील वर्षाचे मूल्यमापन फाईलमध्ये उपलब्ध.",
     "text_gu": "પુરાવા: દરેક ફેકલ્ટી સભ્ય માટે સંપૂર્ણ ફાઇલ, નોંધણી ચાલુ, છેલ્લા વર્ષનું મૂલ્યાંકન ફાઇલમાં છે."
    }
   ]
  },
  {
   "id": "mes-staff-list",
   "code": "NCH-STAFF",
   "title": "Staff List Against MES Requirement",
   "category": "Checklist",
   "chapter": "Teaching",
   "summary": "Required versus available strength by department, with the relaxation order relied upon stated.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Basis",
     "text_hi": "1. आधार",
     "text_mr": "1. आधार",
     "text_gu": "1. આધાર"
    },
    {
     "type": "p",
     "text": "Requirement as per the Second and Third Schedules of the MES Regulations 2024, read with the relaxation order in force for the current academic year. State the order number and date relied upon.",
     "exemplar": true,
     "text_hi": "MES Regulations 2024 के दूसरे और तीसरे शेड्यूल के अनुसार आवश्यकता, जिसे वर्तमान शैक्षणिक वर्ष के लिए लागू छूट आदेश के साथ पढ़ा गया हो। जिस आदेश संख्या और तारीख पर भरोसा किया गया है, उसे बताएं।",
     "text_mr": "MES नियम 2024 च्या दुसऱ्या आणि तिसऱ्या अनुसूचीनुसार आवश्यकता, चालू शैक्षणिक वर्षासाठी लागू असलेल्या सवलतीच्या आदेशासह वाचा. अवलंबून असलेला आदेश क्रमांक आणि तारीख नमूद करा.",
     "text_gu": "MES Regulations 2024 ના બીજા અને ત્રીજા સમયપત્રક મુજબની જરૂરિયાત, જે વર્તમાન શૈક્ષણિક વર્ષ માટે અમલમાં રહેલા રજાવટ આદેશ સાથે વાંચવામાં આવે છે. આધાર લીધેલા આદેશ નંબર અને તારીખ જણાવો."
    },
    {
     "type": "table",
     "cols": [
      "Relaxation order no.",
      "Date",
      "Academic year",
      "Applies to"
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
     "text": "2. Teaching staff",
     "text_hi": "2. शिक्षण स्टाफ",
     "text_mr": "2. अध्यापन कर्मचारी",
     "text_gu": "2. શિક્ષણ સ્ટાફ"
    },
    {
     "type": "table",
     "cols": [
      "Department",
      "Required",
      "Relaxed requirement",
      "Available",
      "Shortfall",
      "Remark"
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
      ],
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
     "text": "3. Non-teaching and hospital staff",
     "text_hi": "3. गैर-शिक्षण और अस्पताल स्टाफ",
     "text_mr": "3. बिगर-अध्यापन आणि रुग्णालय कर्मचारी",
     "text_gu": "3. બિન-શિક્ષણ અને હોસ્પિટલ સ્ટાફ"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Required",
      "Relaxed requirement",
      "Available",
      "Shortfall",
      "Remark"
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
     "text": "4. Bed strength",
     "text_hi": "4. बेड की क्षमता",
     "text_mr": "4. बेडची क्षमता",
     "text_gu": "4. બેડની સંખ્યા"
    },
    {
     "type": "table",
     "cols": [
      "Requirement",
      "Sanctioned",
      "Functional",
      "Phased target for this year",
      "Achieved"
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
     "text": "Evidence: list reconciled to appointment orders and attendance, signed by the principal and the medical superintendent.",
     "text_hi": "साक्ष्य: नियुक्ति आदेशों और उपस्थिति के साथ मेल खाती सूची, जिस पर प्रिंसिपल और मेडिकल सुपरिंटेंडेंट के हस्ताक्षर हों।",
     "text_mr": "पुरावा: नियुक्ती आदेश आणि उपस्थितीशी जुळलेली यादी, प्राचार्य आणि वैद्यकीय अधीक्षक यांच्या स्वाक्षरीसह.",
     "text_gu": "પુરાવા: નિમણૂક આદેશો અને હાજરી સાથે મેળ ખાતી યાદી, આચાર્ય અને મેડિકલ સુપરિન્ટેન્ડેન્ટ દ્વારા સહી કરેલ."
    }
   ]
  },
  {
   "id": "licence-register",
   "code": "STL-REG",
   "title": "Statutory Licence Register",
   "category": "Statutory Licence",
   "chapter": "Statutory",
   "summary": "Every licence, its authority, validity and renewal owner — with the alert date.",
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
      "Licence",
      "Number",
      "Issuing authority",
      "Issued",
      "Valid to",
      "Renewal due",
      "Owner",
      "Status"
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
       "",
       ""
      ],
      [
       "4",
       "Pharmacy / drug licence",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "5",
       "AERB licence (if radiology)",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "6",
       "PC-PNDT registration (if applicable)",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "7",
       "Narcotic drugs licence (if applicable)",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "8",
       "Pollution board consent",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "9",
       "FSSAI (dietary)",
       "",
       "",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "10",
       "Lift and boiler inspection",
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
     "text": "2. Renewal discipline",
     "text_hi": "2. नवीनीकरण अनुशासन",
     "text_mr": "2. नूतनीकरण शिस्त",
     "text_gu": "2. નવીકરણ શિસ્ત"
    },
    {
     "type": "p",
     "text": "An application is filed at least ninety days before expiry. The owner confirms filing in writing to the head of the institution, and the confirmation is filed with the licence copy.",
     "exemplar": true,
     "text_hi": "समाप्ति से कम से कम नब्बे दिन पहले आवेदन दायर किया जाता है। मालिक संस्थान के प्रमुख को लिखित रूप में आवेदन दायर करने की पुष्टि करता है, और यह पुष्टि लाइसेंस की कॉपी के साथ दायर की जाती है।",
     "text_mr": "मुदत संपण्याच्या किमान 90 दिवस आधी अर्ज दाखल केला जातो. मालक संस्थेच्या प्रमुखांना लेखी स्वरूपात अर्ज दाखल केल्याची पुष्टी करतो आणि ही पुष्टी परवाना प्रतीसोबत दाखल केली जाते.",
     "text_gu": "સમાપ્તિના ઓછામાં ઓછા નેવું દિવસ પહેલાં અરજી દાખલ કરવામાં આવે છે. માલિક સંસ્થાના વડાને લેખિતમાં અરજી દાખલ કરવાની પુષ્ટિ કરે છે, અને પુષ્ટિ લાયસન્સની નકલ સાથે ફાઇલ કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: original certificates available on site, no licence expired, renewal applications filed within the stated lead time.",
     "text_hi": "साक्ष्य: साइट पर मूल प्रमाण पत्र उपलब्ध हों, कोई लाइसेंस समाप्त न हुआ हो, नवीनीकरण आवेदन बताए गए लीड टाइम के भीतर दायर किए गए हों।",
     "text_mr": "पुरावा: मूळ प्रमाणपत्रे साइटवर उपलब्ध, कोणताही परवाना कालबाह्य झालेला नाही, नमूद केलेल्या वेळेत नूतनीकरण अर्ज दाखल केले आहेत.",
     "text_gu": "પુરાવા: સાઇટ પર મૂળ પ્રમાણપત્રો ઉપલબ્ધ છે, કોઈ લાયસન્સની મુદત પૂરી થઈ નથી, જણાવેલ સમયમર્યાદામાં નવીકરણ અરજીઓ દાખલ કરવામાં આવી છે."
    }
   ]
  },
  {
   "id": "pharmacy-audit",
   "code": "AUD-PHR",
   "title": "Pharmacy Department Audit Checklist",
   "category": "Audit Tool",
   "chapter": "Departments",
   "summary": "Department audit with the checkpoints an assessor walks.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Audit details",
     "text_hi": "1. ऑडिट विवरण",
     "text_mr": "1. ऑडिट तपशील",
     "text_gu": "1. ઓડિટ વિગતો"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Department",
       "Pharmacy"
      ],
      [
       "Date",
       ""
      ],
      [
       "Auditor",
       ""
      ],
      [
       "Accompanied by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Checkpoints",
     "text_hi": "2. चेकपॉइंट्स",
     "text_mr": "2. चेकपॉइंट्स",
     "text_gu": "2. ચેકપોઇન્ટ્સ"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Checkpoint",
      "Observation",
      "Compliant (Y/N/NA)",
      "CAPA no."
     ],
     "rows": [
      [
       "1",
       "Valid drug licence displayed and current",
       "",
       "",
       ""
      ],
      [
       "2",
       "Pharmacist qualification and registration on file",
       "",
       "",
       ""
      ],
      [
       "3",
       "Potency tracking register complete to date",
       "",
       "",
       ""
      ],
      [
       "4",
       "Mother tincture register reconciled to invoices",
       "",
       "",
       ""
      ],
      [
       "5",
       "No expired stock on dispensing shelves",
       "",
       "",
       ""
      ],
      [
       "6",
       "Dispensing log reconciled to prescriptions",
       "",
       "",
       ""
      ],
      [
       "7",
       "Storage temperature and humidity recorded",
       "",
       "",
       ""
      ],
      [
       "8",
       "Narcotic and controlled stock in double lock",
       "",
       "",
       ""
      ],
      [
       "9",
       "Prescription screening documented",
       "",
       "",
       ""
      ],
      [
       "10",
       "Adverse drug reaction register maintained",
       "",
       "",
       ""
      ],
      [
       "11",
       "Vehicle and ethanol quality records",
       "",
       "",
       ""
      ],
      [
       "12",
       "Fire safety and electrical points clear",
       "",
       "",
       ""
      ],
      [
       "13",
       "Pest control record current",
       "",
       "",
       ""
      ],
      [
       "14",
       "Staff trained in this year's SOP revisions",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Summary and closure",
     "text_hi": "3. सारांश और समापन",
     "text_mr": "3. सारांश आणि समाप्ती",
     "text_gu": "3. સારાંશ અને સમાપન"
    },
    {
     "type": "p",
     "text": "Record the number of non-compliances, the CAPA numbers raised, and the date of re-audit.",
     "exemplar": true,
     "text_hi": "गैर-अनुपालन की संख्या, उठाए गए CAPA नंबर और दोबारा ऑडिट की तारीख रिकॉर्ड करें।",
     "text_mr": "नियमांचे पालन न केलेल्या घटनांची संख्या, नोंदवलेले CAPA क्रमांक आणि पुन:ऑडिटची तारीख नोंदवा.",
     "text_gu": "બિન-પાલનનાં આંકડા, ઉભા કરાયેલા CAPA નંબરો અને પુનઃ-ઓડિટની તારીખ નોંધો."
    },
    {
     "type": "evidence",
     "text": "Evidence: audit completed at the planned frequency, findings closed, re-audit recorded.",
     "text_hi": "साक्ष्य: नियोजित आवृत्ति पर ऑडिट पूरा हुआ हो, निष्कर्ष बंद कर दिए गए हों, दोबारा ऑडिट रिकॉर्ड किया गया हो।",
     "text_mr": "पुरावा: नियोजित वारंवारतेनुसार ऑडिट पूर्ण झाले, निष्कर्ष बंद केले, पुन:ऑडिट नोंदवले.",
     "text_gu": "પુરાવા: આયોજિત આવર્તન પર ઓડિટ પૂર્ણ થયું, તારણો બંધ થયા, પુનઃ-ઓડિટ નોંધાયેલ છે."
    }
   ]
  },
  {
   "id": "ward-audit",
   "code": "AUD-WARD",
   "title": "Ward and Nursing Audit Checklist",
   "category": "Audit Tool",
   "chapter": "Departments",
   "summary": "Ward-level audit covering records, safety, infection control and patient experience.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Audit details",
     "text_hi": "1. ऑडिट विवरण",
     "text_mr": "1. ऑडिट तपशील",
     "text_gu": "1. ઓડિટ વિગતો"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Ward",
       ""
      ],
      [
       "Date",
       ""
      ],
      [
       "Auditor",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Checkpoints",
     "text_hi": "2. चेकपॉइंट्स",
     "text_mr": "2. चेकपॉइंट्स",
     "text_gu": "2. ચેકપોઇન્ટ્સ"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Checkpoint",
      "Observation",
      "Compliant (Y/N/NA)",
      "CAPA no."
     ],
     "rows": [
      [
       "1",
       "Case records complete and legible",
       "",
       "",
       ""
      ],
      [
       "2",
       "Nursing assessment within the stated time",
       "",
       "",
       ""
      ],
      [
       "3",
       "Care plan current and countersigned",
       "",
       "",
       ""
      ],
      [
       "4",
       "Vital signs chart complete",
       "",
       "",
       ""
      ],
      [
       "5",
       "Medication record signed at administration",
       "",
       "",
       ""
      ],
      [
       "6",
       "Hand hygiene compliance observed",
       "",
       "",
       ""
      ],
      [
       "7",
       "Biomedical waste segregated at source",
       "",
       "",
       ""
      ],
      [
       "8",
       "Crash cart checked and sealed",
       "",
       "",
       ""
      ],
      [
       "9",
       "Oxygen and suction functional",
       "",
       "",
       ""
      ],
      [
       "10",
       "Patient charter displayed and understood",
       "",
       "",
       ""
      ],
      [
       "11",
       "Call bell within reach and working",
       "",
       "",
       ""
      ],
      [
       "12",
       "Fall and pressure ulcer risk assessed",
       "",
       "",
       ""
      ],
      [
       "13",
       "Cleaning schedule displayed and signed",
       "",
       "",
       ""
      ],
      [
       "14",
       "Staff on duty as per roster",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Summary",
     "text_hi": "3. सारांश",
     "text_mr": "3. सारांश",
     "text_gu": "3. સારાંશ"
    },
    {
     "type": "p",
     "text": "",
     "exemplar": true
    },
    {
     "type": "evidence",
     "text": "Evidence: audit frequency met, findings closed, improvement visible against the previous audit.",
     "text_hi": "साक्ष्य: ऑडिट आवृत्ति पूरी हुई हो, निष्कर्ष बंद कर दिए गए हों, पिछले ऑडिट की तुलना में सुधार दिखाई दे।",
     "text_mr": "पुरावा: ऑडिटची वारंवारता पूर्ण झाली, निष्कर्ष बंद केले, मागील ऑडिटच्या तुलनेत सुधारणा दिसून आली.",
     "text_gu": "પુરાવા: ઓડિટ આવર્તન પૂર્ણ થયું, તારણો બંધ થયા, અગાઉના ઓડિટની સરખામણીમાં સુધારો દેખીતો છે."
    }
   ]
  },
  {
   "id": "acute-case",
   "code": "CLN-ACU",
   "title": "Acute Case Record",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "The short record for an acute episode, without the full chronic work-up.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "OPD number",
       ""
      ],
      [
       "Name, age, sex",
       ""
      ],
      [
       "Date and time",
       ""
      ],
      [
       "Seen by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Acute complaint",
     "text_hi": "2. गंभीर शिकायत",
     "text_mr": "2. तीव्र तक्रार",
     "text_gu": "2. તીવ્ર ફરિયાદ"
    },
    {
     "type": "table",
     "cols": [
      "Complaint",
      "Onset",
      "Character",
      "Modalities",
      "Concomitants"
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
     "text": "3. Examination",
     "text_hi": "3. जांच",
     "text_mr": "3. तपासणी",
     "text_gu": "3. તપાસ"
    },
    {
     "type": "table",
     "cols": [
      "Parameter",
      "Observation"
     ],
     "rows": [
      [
       "General condition",
       ""
      ],
      [
       "Temperature, pulse, BP, respiration",
       ""
      ],
      [
       "Systemic examination",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Prescription",
     "text_hi": "4. पर्चा",
     "text_mr": "4. प्रिस्क्रिप्शन",
     "text_gu": "4. પ્રિસ્ક્રિપ્શન"
    },
    {
     "type": "table",
     "cols": [
      "Remedy",
      "Potency",
      "Dose",
      "Repetition",
      "Advice"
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
     "text": "5. Review",
     "text_hi": "5. समीक्षा",
     "text_mr": "5. पुनरावलोकन",
     "text_gu": "5. સમીક્ષા"
    },
    {
     "type": "p",
     "text": "Record the response at the stated interval and whether the patient needs admission or referral.",
     "exemplar": true,
     "text_hi": "बताए गए अंतराल पर प्रतिक्रिया रिकॉर्ड करें और यह भी बताएं कि क्या मरीज को भर्ती करने या रेफर करने की आवश्यकता है।",
     "text_mr": "नमूद केलेल्या अंतराने प्रतिसाद नोंदवा आणि रुग्णाला दाखल करण्याची किंवा संदर्भित करण्याची आवश्यकता आहे की नाही ते नोंदवा.",
     "text_gu": "જણાવેલ અંતરાલ પર પ્રતિસાદ અને દર્દીને દાખલ કરવાની અથવા રેફરલની જરૂર છે કે કેમ તે નોંધો."
    },
    {
     "type": "evidence",
     "text": "Evidence: acute records for a sample week, with the review recorded and referral used where indicated.",
     "text_hi": "साक्ष्य: एक नमूना सप्ताह के लिए गंभीर रिकॉर्ड, जिसमें समीक्षा रिकॉर्ड की गई हो और जहां संकेत दिया गया हो वहां रेफरल का उपयोग किया गया हो।",
     "text_mr": "पुरावा: एका नमुना आठवड्यासाठी तीव्र नोंदी, पुनरावलोकन नोंदवले आणि आवश्यकतेनुसार संदर्भ वापरला.",
     "text_gu": "પુરાવા: નમૂનારૂપ અઠવાડિયા માટે તીવ્ર રેકોર્ડ્સ, સમીક્ષા નોંધાયેલ છે અને જ્યાં સૂચવવામાં આવ્યું હોય ત્યાં રેફરલનો ઉપયોગ થયો છે."
    }
   ]
  },
  {
   "id": "mlc",
   "code": "CLN-MLC",
   "title": "Medico-legal Case Register and Certificate",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "What makes a case medico-legal, who is informed, and what is preserved.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. What makes it medico-legal",
     "text_hi": "1. इसे मेडिको-लीगल क्या बनाता है",
     "text_mr": "1. याला वैद्यकीय-कायदेशीर काय बनवते",
     "text_gu": "1. તેને મેડિકો-લીગલ શું બનાવે છે"
    },
    {
     "type": "list",
     "items": [
      "Any injury or condition suggesting assault, poisoning or criminal abortion.",
      "Road traffic accident.",
      "Burns and suspected self-harm.",
      "Unnatural death or brought dead.",
      "Cases where the police, a court or a magistrate asks for a record."
     ],
     "exemplar": true,
     "items_hi": [
      "कोई भी चोट या स्थिति जो हमले, जहर या आपराधिक गर्भपात का संकेत देती हो।",
      "सड़क यातायात दुर्घटना।",
      "जलना और संदिग्ध आत्म-नुकसान।",
      "अप्राकृतिक मृत्यु या मृत अवस्था में लाया गया।",
      "ऐसे मामले जहां पुलिस, अदालत या मजिस्ट्रेट रिकॉर्ड मांगते हैं।"
     ],
     "items_mr": [
      "हल्ला, विषबाधा किंवा गुन्हेगारी गर्भपाताची शंका असलेली कोणतीही दुखापत किंवा स्थिती.",
      "रस्ते वाहतूक अपघात.",
      "भाजणे आणि स्वतःला इजा केल्याचा संशय.",
      "अस्वाभाविक मृत्यू किंवा मृत अवस्थेत आणलेले.",
      "पोलीस, न्यायालय किंवा दंडाधिकारी रेकॉर्ड मागतात अशी प्रकरणे."
     ],
     "items_gu": [
      "કોઈપણ ઈજા અથવા સ્થિતિ જે હુમલો, ઝેર અથવા ગુનાહિત ગર્ભપાત સૂચવે છે.",
      "માર્ગ વાહન અકસ્માત.",
      "દાઝવું અને શંકાસ્પદ સ્વ-નુકસાન.",
      "અકુદરતી મૃત્યુ અથવા મૃત હાલતમાં લાવવામાં આવેલ.",
      "એવા કિસ્સાઓ જ્યાં પોલીસ, કોર્ટ અથવા મેજિસ્ટ્રેટ રેકોર્ડની માંગ કરે છે."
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
      "Date and time",
      "Patient",
      "Hospital no.",
      "Nature",
      "Police informed",
      "Officer and station",
      "MLC number"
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
     "text": "3. Certificate",
     "text_hi": "3. प्रमाण पत्र",
     "text_mr": "3. प्रमाणपत्र",
     "text_gu": "3. પ્રમાણપત્ર"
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
       "Date and time of examination",
       ""
      ],
      [
       "Injuries with type, size and site",
       ""
      ],
      [
       "Probable age of injury",
       ""
      ],
      [
       "Opinion",
       ""
      ],
      [
       "Examined by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Preservation",
     "text_hi": "4. संरक्षण",
     "text_mr": "4. जतन",
     "text_gu": "4. જાળવણી"
    },
    {
     "type": "p",
     "text": "Samples, clothing and documents are preserved as required and handed over against a receipt. Records are never altered after the fact; corrections are made by a dated addendum.",
     "exemplar": true,
     "text_hi": "नमूने, कपड़े और दस्तावेज़ आवश्यकतानुसार सुरक्षित रखे जाते हैं और रसीद के आधार पर सौंपे जाते हैं। घटना के बाद रिकॉर्ड कभी नहीं बदले जाते; सुधार एक दिनांकित परिशिष्ट द्वारा किए जाते हैं।",
     "text_mr": "नमुने, कपडे आणि कागदपत्रे आवश्यकतेनुसार जतन केली जातात आणि पावती घेऊन हस्तांतरित केली जातात. घटनेनंतर रेकॉर्ड कधीही बदलले जात नाहीत; तारखेत जोडपत्र देऊन दुरुस्ती केली जाते.",
     "text_gu": "નમૂનાઓ, કપડાં અને દસ્તાવેજો જરૂરિયાત મુજબ સાચવવામાં આવે છે અને રસીદ સામે સોંપવામાં આવે છે. ઘટના પછી રેકોર્ડ્સ ક્યારેય બદલવામાં આવતા નથી; તારીખવાળા પરિશિષ્ટ દ્વારા સુધારાઓ કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: MLC register, certificates signed, police intimation recorded, addenda used instead of overwriting.",
     "text_hi": "साक्ष्य: MLC रजिस्टर, प्रमाण पत्रों पर हस्ताक्षर, पुलिस सूचना रिकॉर्ड की गई हो, ओवरराइटिंग के बजाय परिशिष्ट का उपयोग किया गया हो।",
     "text_mr": "पुरावा: MLC रजिस्टर, स्वाक्षरी केलेली प्रमाणपत्रे, पोलिसांना कळवल्याची नोंद, खोडून लिहिण्याऐवजी जोडपत्रे वापरली.",
     "text_gu": "પુરાવા: MLC રજિસ્ટર, સહી કરેલા પ્રમાણપત્રો, પોલીસ જાણ નોંધાયેલ છે, ઓવરરાઇટિંગને બદલે પરિશિષ્ટનો ઉપયોગ થયો છે."
    }
   ]
  },
  {
   "id": "birth-register",
   "code": "CLN-BIR",
   "title": "Birth Register",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Notification of a birth, as the Registration of Births and Deaths Act requires.",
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
      "Date and time of birth",
      "Mother's name",
      "Sex",
      "Weight",
      "Place",
      "Attendant",
      "Registration number",
      "Notified on"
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
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Notification",
     "text_hi": "2. अधिसूचना",
     "text_mr": "2. अधिसूचना",
     "text_gu": "2. સૂચના"
    },
    {
     "type": "p",
     "text": "Every birth is notified to the local registrar within the period the Act allows, and the parents are told how to obtain the certificate.",
     "exemplar": true,
     "text_hi": "हर जन्म की सूचना अधिनियम द्वारा अनुमत अवधि के भीतर स्थानीय रजिस्ट्रार को दी जाती है, और माता-पिता को बताया जाता है कि प्रमाण पत्र कैसे प्राप्त किया जाए।",
     "text_mr": "प्रत्येक जन्माची कायद्याने परवानगी दिलेल्या कालावधीत स्थानिक नोंदणीकर्त्याला अधिसूचना दिली जाते आणि पालकांना प्रमाणपत्र कसे मिळवायचे हे सांगितले जाते.",
     "text_gu": "દરેક જન્મની જાણ કાયદા દ્વારા માન્ય સમયગાળામાં સ્થાનિક રજિસ્ટ્રારને કરવામાં આવે છે, અને માતાપિતાને પ્રમાણપત્ર કેવી રીતે મેળવવું તે જણાવવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, notifications filed inside the statutory period, receipts kept.",
     "text_hi": "साक्ष्य: रजिस्टर वर्तमान हो, वैधानिक अवधि के भीतर अधिसूचनाएं दायर की गई हों, रसीदें रखी गई हों।",
     "text_mr": "पुरावा: रजिस्टर अद्ययावत, वैधानिक कालावधीत अधिसूचना दाखल केल्या, पावत्या ठेवल्या.",
     "text_gu": "પુરાવા: રજિસ્ટર ચાલુ છે, વૈધાનિક સમયગાળામાં સૂચનાઓ ફાઇલ કરવામાં આવી છે, રસીદો રાખવામાં આવી છે."
    }
   ]
  },
  {
   "id": "death-summary",
   "code": "CLN-DTH",
   "title": "Death Summary and Death Register",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "The clinical summary and the statutory notification of a death.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Summary",
     "text_hi": "1. सारांश",
     "text_mr": "1. सारांश",
     "text_gu": "1. સારાંશ"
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
       "Date and time of death",
       ""
      ],
      [
       "Admission diagnosis",
       ""
      ],
      [
       "Course in hospital",
       ""
      ],
      [
       "Cause of death, immediate and underlying",
       ""
      ],
      [
       "Interval between onset and death",
       ""
      ],
      [
       "Certified by",
       ""
      ]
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
      "Date and time",
      "Patient",
      "Age / sex",
      "Cause",
      "Medico-legal",
      "Notified on"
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
     "text": "Evidence: summaries signed by the treating practitioner, register reconciled to case records, medico-legal deaths flagged.",
     "text_hi": "साक्ष्य: इलाज करने वाले चिकित्सक द्वारा हस्ताक्षरित सारांश, केस रिकॉर्ड के साथ मेल खाता रजिस्टर, मेडिको-लीगल मौतों को चिह्नित किया गया हो।",
     "text_mr": "पुरावा: उपचार करणाऱ्या डॉक्टरांच्या स्वाक्षरी केलेले सारांश, केस रेकॉर्डशी जुळलेले रजिस्टर, वैद्यकीय-कायदेशीर मृत्यू चिन्हांकित.",
     "text_gu": "પુરાવા: સારવાર કરતા પ્રેક્ટિશનર દ્વારા સહી કરેલા સારાંશ, કેસ રેકોર્ડ્સ સાથે મેળ ખાતું રજિસ્ટર, મેડિકો-લીગલ મૃત્યુ ફ્લેગ કરેલ છે."
    }
   ]
  },
  {
   "id": "restraint",
   "code": "CLN-RST",
   "title": "Restraint Use Record",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Restraint is a clinical decision, recorded, monitored and reviewed.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Decision",
     "text_hi": "1. निर्णय",
     "text_mr": "1. निर्णय",
     "text_gu": "1. નિર્ણય"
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
       "Alternatives tried",
       ""
      ],
      [
       "Ordered by",
       ""
      ],
      [
       "Start time",
       ""
      ],
      [
       "Planned review",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Monitoring",
     "text_hi": "2. निगरानी",
     "text_mr": "2. निरीक्षण",
     "text_gu": "2. દેખરેખ"
    },
    {
     "type": "table",
     "cols": [
      "Time",
      "Observation",
      "Patient response",
      "Staff",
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
     "text": "3. Release",
     "text_hi": "3. रिहाई",
     "text_mr": "3. सुटका",
     "text_gu": "3. મુક્તિ"
    },
    {
     "type": "p",
     "text": "Restraint is released at the earliest safe moment, the reason is recorded, and the episode is reviewed at the clinical audit.",
     "exemplar": true,
     "text_hi": "सबसे पहले सुरक्षित अवसर पर संयम को हटा दिया जाता है, कारण रिकॉर्ड किया जाता है, और नैदानिक ऑडिट में इस घटना की समीक्षा की जाती है।",
     "text_mr": "शक्य तितक्या लवकर सुरक्षित क्षणी बंधनातून मुक्त केले जाते, कारण नोंदवले जाते आणि क्लिनिकल ऑडिटमध्ये या घटनेचे पुनरावलोकन केले जाते.",
     "text_gu": "શક્ય તેટલી વહેલી સલામત ક્ષણે નિયંત્રણ મુક્ત કરવામાં આવે છે, કારણ નોંધવામાં આવે છે, અને ક્લિનિકલ ઓડિટમાં ઘટનાની સમીક્ષા કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: restraint records with monitoring at the stated interval, review recorded, alternatives documented.",
     "text_hi": "साक्ष्य: बताए गए अंतराल पर निगरानी के साथ संयम रिकॉर्ड, समीक्षा रिकॉर्ड की गई हो, विकल्पों का दस्तावेजीकरण किया गया हो।",
     "text_mr": "पुरावा: नमूद केलेल्या अंतराने निरीक्षणासह बंधनाचे रेकॉर्ड, पुनरावलोकन नोंदवले, पर्यायांचे दस्तऐवजीकरण.",
     "text_gu": "પુરાવા: જણાવેલ અંતરાલ પર દેખરેખ સાથે નિયંત્રણ રેકોર્ડ્સ, સમીક્ષા નોંધાયેલ છે, વિકલ્પો દસ્તાવેજીકૃત છે."
    }
   ]
  },
  {
   "id": "paediatric-consent",
   "code": "CLN-PED",
   "title": "Consent for a Minor",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Who consents for a child, and what is explained to the guardian.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "Child's name and age",
       ""
      ],
      [
       "OPD / IPD number",
       ""
      ],
      [
       "Guardian name and relation",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Explanation",
     "text_hi": "2. स्पष्टीकरण",
     "text_mr": "2. स्पष्टीकरण",
     "text_gu": "2. સમજૂતી"
    },
    {
     "type": "p",
     "text": "The condition, the treatment proposed, the expected benefit, the alternatives and the risks were explained to the guardian in a language they understand.",
     "exemplar": true,
     "text_hi": "स्थिति, प्रस्तावित उपचार, अपेक्षित लाभ, विकल्प और जोखिमों को अभिभावक को उनकी समझ की भाषा में समझाया गया था।",
     "text_mr": "स्थिती, प्रस्तावित उपचार, अपेक्षित फायदा, पर्याय आणि धोके पालकांना त्यांच्या समजेल अशा भाषेत समजावून सांगितले.",
     "text_gu": "સ્થિતિ, સૂચિત સારવાર, અપેક્ષિત લાભ, વિકલ્પો અને જોખમો વાલીને તેઓ સમજી શકે તેવી ભાષામાં સમજાવવામાં આવ્યા હતા."
    },
    {
     "type": "h2",
     "text": "3. Consent",
     "text_hi": "3. सहमति",
     "text_mr": "3. संमती",
     "text_gu": "3. સંમતિ"
    },
    {
     "type": "table",
     "cols": [
      "Guardian name",
      "Relation",
      "Signature",
      "Date and time",
      "Witness"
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
     "text": "Evidence: guardian consent in the paediatric record, relation recorded, witness where the guardian cannot read.",
     "text_hi": "साक्ष्य: बाल चिकित्सा रिकॉर्ड में अभिभावक की सहमति, संबंध रिकॉर्ड किया गया हो, जहां अभिभावक पढ़ नहीं सकता वहां गवाह।",
     "text_mr": "पुरावा: बालरोग रेकॉर्डमध्ये पालकांची संमती, नाते नोंदवले, पालक वाचू शकत नसल्यास साक्षीदार.",
     "text_gu": "પુરાવા: બાળરોગ રેકોર્ડમાં વાલીની સંમતિ, સંબંધ નોંધાયેલ છે, જ્યાં વાલી વાંચી શકતા નથી ત્યાં સાક્ષી."
    }
   ]
  },
  {
   "id": "code-blue",
   "code": "CLN-CB",
   "title": "Code Blue Register",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Every resuscitation, what was done and what was learned.",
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
      "Time called",
      "Ward",
      "Time team arrived",
      "Outcome",
      "Reviewed on"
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
     "text": "2. Review",
     "text_hi": "2. समीक्षा",
     "text_mr": "2. पुनरावलोकन",
     "text_gu": "2. સમીક્ષા"
    },
    {
     "type": "p",
     "text": "Every event is reviewed within the stated time, with the timeline reconstructed from the record and the crash cart log.",
     "exemplar": true,
     "text_hi": "हर घटना की समीक्षा बताए गए समय के भीतर की जाती है, जिसमें रिकॉर्ड और क्रैश कार्ट लॉग से समयरेखा का पुनर्निर्माण किया जाता है।",
     "text_mr": "प्रत्येक घटनेचे नमूद केलेल्या वेळेत पुनरावलोकन केले जाते, रेकॉर्ड आणि क्रॅश कार्ट लॉगवरून टाइमलाइन पुन्हा तयार केली जाते.",
     "text_gu": "દરેક ઘટનાની જણાવેલ સમયની અંદર સમીક્ષા કરવામાં આવે છે, રેકોર્ડ અને ક્રેશ કાર્ટ લોગમાંથી સમયરેખા ફરીથી બનાવવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete, at least one event reviewed with a debrief note.",
     "text_hi": "साक्ष्य: रजिस्टर पूरा हो, कम से कम एक घटना की डिब्रीफ नोट के साथ समीक्षा की गई हो।",
     "text_mr": "पुरावा: रजिस्टर पूर्ण, किमान एका घटनेचे डिब्रीफ नोटसह पुनरावलोकन केले.",
     "text_gu": "પુરાવા: રજિસ્ટર સંપૂર્ણ છે, ઓછામાં ઓછી એક ઘટનાની ડિબ્રીફ નોંધ સાથે સમીક્ષા કરવામાં આવી છે."
    }
   ]
  },
  {
   "id": "ambulance",
   "code": "CLN-AMB",
   "title": "Ambulance and Transport Record",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Vehicle, crew, equipment and the patient carried.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Vehicle",
     "text_hi": "1. वाहन",
     "text_mr": "1. वाहन",
     "text_gu": "1. વાહન"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Registration",
       ""
      ],
      [
       "Type",
       ""
      ],
      [
       "Equipment check date",
       ""
      ],
      [
       "Oxygen",
       ""
      ],
      [
       "Driver and EMT",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Trip register",
     "text_hi": "2. ट्रिप रजिस्टर",
     "text_mr": "2. ट्रिप रजिस्टर",
     "text_gu": "2. ટ્રિપ રજિસ્ટર"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Patient",
      "From",
      "To",
      "Crew",
      "Oxygen given",
      "Time out",
      "Time in"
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
     "text": "Evidence: equipment check current, trip register complete, crew trained in basic life support.",
     "text_hi": "साक्ष्य: उपकरण की जांच वर्तमान हो, ट्रिप रजिस्टर पूरा हो, क्रू को बेसिक लाइफ सपोर्ट में प्रशिक्षित किया गया हो।",
     "text_mr": "पुरावा: उपकरणांची तपासणी अद्ययावत, ट्रिप रजिस्टर पूर्ण, क्रूला बेसिक लाईफ सपोर्टचे प्रशिक्षण.",
     "text_gu": "પુરાવા: સાધનોની તપાસ ચાલુ છે, ટ્રિપ રજિસ્ટર સંપૂર્ણ છે, ક્રૂને બેઝિક લાઇફ સપોર્ટમાં તાલીમ આપવામાં આવી છે."
    }
   ]
  },
  {
   "id": "posh",
   "code": "GOV-POSH",
   "title": "Committee File — Prevention of Sexual Harassment",
   "category": "Committee Record",
   "chapter": "Governance",
   "summary": "The internal committee the 2013 Act requires, and what it must keep.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Constitution",
     "text_hi": "1. गठन",
     "text_mr": "1. घटनात्मक रचना",
     "text_gu": "1. બંધારણ"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Role in committee",
      "Signature"
     ],
     "rows": [
      [
       "1",
       "",
       "",
       "Presiding officer",
       ""
      ],
      [
       "2",
       "",
       "",
       "Member",
       ""
      ],
      [
       "3",
       "",
       "",
       "Member",
       ""
      ],
      [
       "4",
       "",
       "",
       "External member",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. What the committee does",
     "text_hi": "2. समिति क्या करती है",
     "text_mr": "2. समिती काय करते",
     "text_gu": "2. સમિતિ શું કરે છે"
    },
    {
     "type": "list",
     "items": [
      "Receives complaints in writing within the limitation period.",
      "Completes inquiry within the statutory timeline.",
      "Maintains confidentiality.",
      "Submits the annual report to the employer and the district officer."
     ],
     "exemplar": true,
     "items_hi": [
      "परिसीमा अवधि के भीतर लिखित में शिकायतें प्राप्त करती है।",
      "वैधानिक समयरेखा के भीतर जांच पूरी करती है।",
      "गोपनीयता बनाए रखती है।",
      "नियोक्ता और जिला अधिकारी को वार्षिक रिपोर्ट प्रस्तुत करती है।"
     ],
     "items_mr": [
      "मर्यादा कालावधीत लेखी स्वरूपात तक्रारी स्वीकारते.",
      "वैधानिक टाइमलाइनमध्ये चौकशी पूर्ण करते.",
      "गोपनीयता राखते.",
      "नियोक्ता आणि जिल्हा अधिकाऱ्याला वार्षिक अहवाल सादर करते."
     ],
     "items_gu": [
      "મર્યાદા સમયગાળામાં લેખિતમાં ફરિયાદો મેળવે છે.",
      "વૈધાનિક સમયરેખામાં તપાસ પૂર્ણ કરે છે.",
      "ગોપનીયતા જાળવે છે.",
      "એમ્પ્લોયર અને જિલ્લા અધિકારીને વાર્ષિક અહેવાલ સબમિટ કરે છે."
     ]
    },
    {
     "type": "h2",
     "text": "3. Case register",
     "text_hi": "3. केस रजिस्टर",
     "text_mr": "3. केस रजिस्टर",
     "text_gu": "3. કેસ રજિસ્ટર"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Date received",
      "Nature (no names)",
      "Inquiry closed on",
      "Outcome",
      "Reported on"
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
     "text": "Evidence: committee constituted with an external member, annual report filed, register kept without identifying details.",
     "text_hi": "साक्ष्य: बाहरी सदस्य के साथ गठित समिति, वार्षिक रिपोर्ट दायर की गई हो, पहचान विवरण के बिना रजिस्टर रखा गया हो।",
     "text_mr": "पुरावा: बाह्य सदस्यासह समिती स्थापन, वार्षिक अहवाल दाखल, ओळख तपशील न देता रजिस्टर ठेवले.",
     "text_gu": "પુરાવા: બાહ્ય સભ્ય સાથે સમિતિની રચના કરવામાં આવી છે, વાર્ષિક અહેવાલ ફાઇલ કરવામાં આવ્યો છે, ઓળખની વિગતો વિના રજિસ્ટર રાખવામાં આવ્યું છે."
    }
   ]
  },
  {
   "id": "mr-retention",
   "code": "MRD-RET",
   "title": "Record Retention and Destruction Policy",
   "category": "Policy",
   "chapter": "MRD",
   "summary": "How long each record is kept, and how it is destroyed.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Retention",
     "text_hi": "1. प्रतिधारण",
     "text_mr": "1. जतन",
     "text_gu": "1. જાળવણી"
    },
    {
     "type": "table",
     "cols": [
      "Record type",
      "Retention",
      "Authority for the period"
     ],
     "rows": [
      [
       "Adult in-patient",
       "",
       ""
      ],
      [
       "Paediatric in-patient",
       ""
      ],
      [
       "Medico-legal",
       ""
      ],
      [
       "Out-patient",
       ""
      ],
      [
       "Registers",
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
      "Record range",
      "Count",
      "Method",
      "Authorised by",
      "Witness"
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
     "text": "Evidence: policy approved, destruction register signed by two persons, no medico-legal record destroyed.",
     "text_hi": "साक्ष्य: नीति स्वीकृत हो, दो व्यक्तियों द्वारा विनाश रजिस्टर पर हस्ताक्षर हों, कोई मेडिको-लीगल रिकॉर्ड नष्ट न किया गया हो।",
     "text_mr": "पुरावा: धोरण मंजूर, दोन व्यक्तींच्या स्वाक्षरीसह नष्ट करण्याचा रजिस्टर, कोणताही वैद्यकीय-कायदेशीर रेकॉर्ड नष्ट केलेला नाही.",
     "text_gu": "પુરાવા: નીતિ મંજૂર છે, બે વ્યક્તિઓ દ્વારા વિનાશ રજિસ્ટર પર સહી કરવામાં આવી છે, કોઈ મેડિકો-લીગલ રેકોર્ડનો નાશ કરવામાં આવ્યો નથી."
    }
   ]
  },
  {
   "id": "mrd-filing",
   "code": "MRD-FIL",
   "title": "Filing, Assembly and Deficiency SOP",
   "category": "SOP",
   "chapter": "MRD",
   "summary": "How a discharged record becomes a filed record.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Assembly order",
     "text_hi": "1. असेंबली आदेश",
     "text_mr": "1. असेंब्ली ऑर्डर",
     "text_gu": "1. એસેમ્બલી ઓર્ડર"
    },
    {
     "type": "list",
     "items": [
      "Identification and consent.",
      "Admission record and initial assessment.",
      "Progress notes in date order.",
      "Investigations.",
      "Medication chart.",
      "Discharge summary."
     ],
     "exemplar": true,
     "items_hi": [
      "पहचान और सहमति।",
      "भर्ती रिकॉर्ड और प्रारंभिक मूल्यांकन।",
      "तारीख के क्रम में प्रगति नोट्स।",
      "जांच।",
      "दवा चार्ट।",
      "डिस्चार्ज सारांश।"
     ],
     "items_mr": [
      "ओळख आणि संमती.",
      "प्रवेश रेकॉर्ड आणि प्रारंभिक मूल्यांकन.",
      "तारखेनुसार प्रगती नोट्स.",
      "तपासण्या.",
      "औषध चार्ट.",
      "डिस्चार्ज सारांश."
     ],
     "items_gu": [
      "ઓળખ અને સંમતિ.",
      "પ્રવેશ રેકોર્ડ અને પ્રારંભિક મૂલ્યાંકન.",
      "તારીખ ક્રમમાં પ્રગતિ નોંધો.",
      "તપાસ.",
      "દવાઓનો ચાર્ટ.",
      "ડિસ્ચાર્જ સારાંશ."
     ]
    },
    {
     "type": "h2",
     "text": "2. Deficiency check",
     "text_hi": "2. कमी की जांच",
     "text_mr": "2. कमतरता तपासणी",
     "text_gu": "2. ઉણપ તપાસ"
    },
    {
     "type": "table",
     "cols": [
      "Deficiency",
      "Cases",
      "Returned to",
      "Returned on",
      "Closed on"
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
     "text": "Evidence: filing backlog inside target, deficiency list closed, sample record assembled in the stated order.",
     "text_hi": "साक्ष्य: लक्ष्य के भीतर फाइलिंग बैकलॉग, कमी सूची बंद, बताए गए क्रम में असेंबल किया गया नमूना रिकॉर्ड।",
     "text_mr": "पुरावा: लक्ष्याच्या आत फाईलिंग बॅकलॉग, कमतरता यादी बंद, नमूद केलेल्या क्रमाने नमुना रेकॉर्ड एकत्र केले.",
     "text_gu": "પુરાવા: લક્ષ્યની અંદર ફાઇલિંગ બેકલોગ, ઉણપ સૂચિ બંધ, નમૂના રેકોર્ડ જણાવેલ ક્રમમાં એસેમ્બલ કરેલ છે."
    }
   ]
  },
  {
   "id": "appraisal-hom",
   "code": "HR-APP",
   "title": "Staff Performance Appraisal",
   "category": "HR File",
   "chapter": "HR",
   "summary": "Annual appraisal with a development plan.",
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
     "text_mr": "2. मूल्यांकन",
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
       "Case documentation",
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
     "text": "3. Development plan",
     "text_hi": "3. विकास योजना",
     "text_mr": "3. विकास योजना",
     "text_gu": "3. વિકાસ યોજના"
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
     "text_hi": "साक्ष्य: पिछले वर्ष के लिए प्रत्येक कर्मचारी का मूल्यांकन, जिस पर दोनों के हस्ताक्षर हों।",
     "text_mr": "पुरावा: मागील वर्षासाठी प्रत्येक कर्मचाऱ्याचे मूल्यमापन, दोघांच्या स्वाक्षरीसह.",
     "text_gu": "પુરાવા: છેલ્લા વર્ષ માટે દરેક કર્મચારી માટે મૂલ્યાંકન, બંને દ્વારા સહી કરેલ છે."
    }
   ]
  },
  {
   "id": "training-calendar",
   "code": "TRN-CAL",
   "title": "Training Calendar",
   "category": "Register",
   "chapter": "Training",
   "summary": "What is planned for the year, for whom, and who teaches it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Calendar",
     "text_hi": "1. कैलेंडर",
     "text_mr": "1. कॅलेंडर",
     "text_gu": "1. કેલેન્ડર"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Topic",
      "Audience",
      "Trainer",
      "Mandatory",
      "Done"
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
      ],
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
     "text": "2. Mandatory topics",
     "text_hi": "2. अनिवार्य विषय",
     "text_mr": "2. अनिवार्य विषय",
     "text_gu": "2. ફરજિયાત વિષયો"
    },
    {
     "type": "list",
     "items": [
      "Infection control and hand hygiene.",
      "Fire and evacuation.",
      "Patient rights and consent.",
      "Incident reporting.",
      "Biomedical waste segregation.",
      "Code blue and basic life support."
     ],
     "exemplar": true,
     "items_hi": [
      "संक्रमण नियंत्रण और हाथ की स्वच्छता।",
      "आग और निकासी।",
      "रोगी के अधिकार और सहमति।",
      "घटना की रिपोर्टिंग।",
      "बायोमेडिकल कचरा पृथक्करण।",
      "कोड ब्लू और बेसिक लाइफ सपोर्ट।"
     ],
     "items_mr": [
      "संसर्ग नियंत्रण आणि हात स्वच्छता.",
      "आग आणि स्थलांतर.",
      "रुग्णांचे हक्क आणि संमती.",
      "घटनेचे अहवाल.",
      "बायोमेडिकल कचरा वर्गीकरण.",
      "कोड ब्लू आणि बेसिक लाईफ सपोर्ट."
     ],
     "items_gu": [
      "ચેપ નિયંત્રણ અને હાથની સ્વચ્છતા.",
      "આગ અને સ્થળાંતર.",
      "દર્દીના અધિકારો અને સંમતિ.",
      "ઘટના રિપોર્ટિંગ.",
      "બાયોમેડિકલ કચરાનું વિભાજન.",
      "કોડ બ્લુ અને બેઝિક લાઇફ સપોર્ટ."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: calendar for the year, mandatory topics covered, attendance sheets on file.",
     "text_hi": "साक्ष्य: वर्ष का कैलेंडर, कवर किए गए अनिवार्य विषय, फ़ाइल में उपस्थिति शीट।",
     "text_mr": "पुरावा: वर्षाचे कॅलेंडर, अनिवार्य विषय समाविष्ट, फाईलमध्ये उपस्थिती पत्रके.",
     "text_gu": "પુરાવા: વર્ષ માટેનું કેલેન્ડર, ફરજિયાત વિષયો આવરી લેવામાં આવ્યા છે, હાજરી શીટ્સ ફાઇલમાં છે."
    }
   ]
  },
  {
   "id": "training-attendance",
   "code": "TRN-ATT",
   "title": "Training Attendance and Effectiveness",
   "category": "Register",
   "chapter": "Training",
   "summary": "Who attended, what they scored, and whether practice changed.",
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
     "text": "2. Effectiveness",
     "text_hi": "2. प्रभावशीलता",
     "text_mr": "2. परिणामकारकता",
     "text_gu": "2. અસરકારકતા"
    },
    {
     "type": "table",
     "cols": [
      "Topic",
      "Method of evaluation",
      "Result",
      "Action taken"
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
     "text": "3. Note",
     "text_hi": "3. नोट",
     "text_mr": "3. नोंद",
     "text_gu": "3. નોંધ"
    },
    {
     "type": "p",
     "text": "A pre and post score shows knowledge moved. It does not show practice moved; the effectiveness row is where that is recorded, by observation or audit.",
     "exemplar": true,
     "text_hi": "प्री और पोस्ट स्कोर यह दर्शाता है कि ज्ञान में सुधार हुआ है। यह अभ्यास में सुधार नहीं दिखाता; प्रभावशीलता पंक्ति वह है जहाँ इसे अवलोकन या ऑडिट द्वारा दर्ज किया जाता है।",
     "text_mr": "पूर्व आणि नंतरचा स्कोअर ज्ञान वाढल्याचे दर्शवतो. तो प्रॅक्टिस वाढल्याचे दर्शवत नाही; परिणामकारकतेची ओळ तिथे निरीक्षण किंवा ऑडिटद्वारे नोंदवली जाते.",
     "text_gu": "પ્રી અને પોસ્ટ સ્કોર દર્શાવે છે કે જ્ઞાનમાં સુધારો થયો છે. તે પ્રેક્ટિસમાં સુધારો દર્શાવતું નથી; અસરકારકતાનો કૉલમ એ છે જ્યાં તે અવલોકન અથવા ઓડિટ દ્વારા નોંધવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: attendance sheets for the year, scores recorded, at least one effectiveness evaluation with an action.",
     "text_hi": "साक्ष्य: वर्ष के लिए उपस्थिति शीट, दर्ज किए गए स्कोर, कार्रवाई के साथ कम से कम एक प्रभावशीलता मूल्यांकन।",
     "text_mr": "पुरावा: वर्षासाठी उपस्थिती पत्रके, स्कोअर नोंदवले, कृतीसह किमान एक परिणामकारकतेचे मूल्यमापन.",
     "text_gu": "પુરાવા: વર્ષ માટેની હાજરીની શીટ્સ, નોંધાયેલા સ્કોર્સ, ઓછામાં ઓછું એક એક્શન સાથેનું અસરકારકતા મૂલ્યાંકન."
    }
   ]
  },
  {
   "id": "orientation",
   "code": "TRN-ORI",
   "title": "Orientation Checklist for a New Joiner",
   "category": "HR File",
   "chapter": "Training",
   "summary": "What a new person is shown before working unsupervised.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Details",
     "text_hi": "1. विवरण",
     "text_mr": "1. तपशील",
     "text_gu": "1. વિગતો"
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
       "Joining date",
       ""
      ],
      [
       "Oriented by",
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
      "Item",
      "Done",
      "Date",
      "Signed by"
     ],
     "rows": [
      [
       "Hospital tour and facilities",
       "",
       "",
       ""
      ],
      [
       "Fire exits and evacuation",
       "",
       "",
       ""
      ],
      [
       "Infection control and hand hygiene",
       "",
       "",
       ""
      ],
      [
       "Patient rights and consent",
       "",
       "",
       ""
      ],
      [
       "Incident and ADR reporting",
       "",
       "",
       ""
      ],
      [
       "Records and documentation",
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
       "Supervised practice completed",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: checklist complete and signed before independent practice, kept in the personal file.",
     "text_hi": "साक्ष्य: स्वतंत्र अभ्यास से पहले चेकलिस्ट पूरी और हस्ताक्षरित, व्यक्तिगत फ़ाइल में रखी गई।",
     "text_mr": "पुरावा: स्वतंत्र प्रॅक्टिसपूर्वी चेकलिस्ट पूर्ण आणि स्वाक्षरी केलेली, वैयक्तिक फाईलमध्ये ठेवली.",
     "text_gu": "પુરાવા: સ્વતંત્ર પ્રેક્ટિસ પહેલાં ચેકલિસ્ટ પૂર્ણ અને સહી કરેલ, વ્યક્તિગત ફાઇલમાં રાખવામાં આવેલ."
    }
   ]
  },
  {
   "id": "hr-personal-file",
   "code": "HR-PF",
   "title": "Personal File Checklist",
   "category": "HR File",
   "chapter": "HR",
   "summary": "What every staff file must contain.",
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
       "Employee code",
       ""
      ],
      [
       "Date of joining",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Contents",
     "text_hi": "2. सामग्री",
     "text_mr": "2. सामग्री",
     "text_gu": "2. વિષયવસ્તુ"
    },
    {
     "type": "table",
     "cols": [
      "Document",
      "Present",
      "Verified by",
      "Date"
     ],
     "rows": [
      [
       "Application and CV",
       "",
       "",
       ""
      ],
      [
       "Qualification certificates",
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
       "Appointment order",
       "",
       "",
       ""
      ],
      [
       "Job description signed",
       "",
       "",
       ""
      ],
      [
       "Joining report",
       "",
       "",
       ""
      ],
      [
       "Orientation checklist",
       "",
       "",
       ""
      ],
      [
       "Attendance and leave record",
       "",
       "",
       ""
      ],
      [
       "Appraisal",
       "",
       "",
       ""
      ],
      [
       "Training record",
       "",
       "",
       ""
      ],
      [
       "Health record",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: file complete for every employee, registration current, appraisal for the last year.",
     "text_hi": "साक्ष्य: प्रत्येक कर्मचारी के लिए फ़ाइल पूरी, पंजीकरण वर्तमान, पिछले वर्ष का मूल्यांकन।",
     "text_mr": "पुरावा: प्रत्येक कर्मचाऱ्यासाठी पूर्ण फाईल, नोंदणी अद्ययावत, मागील वर्षाचे मूल्यमापन.",
     "text_gu": "પુરાવા: દરેક કર્મચારી માટે ફાઇલ પૂર્ણ, નોંધણી ચાલુ, છેલ્લા વર્ષનું મૂલ્યાંકન."
    }
   ]
  },
  {
   "id": "mrd-retrieval",
   "code": "MRD-RTV",
   "title": "SOP — Record Retrieval and Confidentiality",
   "category": "SOP",
   "chapter": "MRD",
   "summary": "Who may pull a record, how it is tracked, and what leaves the department.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Request",
     "text_hi": "1. अनुरोध",
     "text_mr": "1. विनंती",
     "text_gu": "1. વિનંતી"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Requester",
       ""
      ],
      [
       "Purpose",
       ""
      ],
      [
       "Record",
       ""
      ],
      [
       "Authorised by",
       ""
      ],
      [
       "Date out",
       ""
      ],
      [
       "Due back",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Rules",
     "text_hi": "2. नियम",
     "text_mr": "2. नियम",
     "text_gu": "2. નિયમો"
    },
    {
     "type": "list",
     "items": [
      "Records leave only against a signed request.",
      "The signing-out register is completed before the record leaves.",
      "Photocopies are made by MRD staff, not by the requester.",
      "Court and insurance requests are routed through the head of the institution."
     ],
     "exemplar": true,
     "items_hi": [
      "रिकॉर्ड केवल हस्ताक्षरित अनुरोध के आधार पर ही जारी किए जाते हैं।",
      "रिकॉर्ड के बाहर जाने से पहले साइन-आउट रजिस्टर पूरा किया जाता है।",
      "फोटोकॉपी MRD स्टाफ द्वारा बनाई जाती है, अनुरोधकर्ता द्वारा नहीं।",
      "अदालत और बीमा अनुरोध संस्थान के प्रमुख के माध्यम से भेजे जाते हैं।"
     ],
     "items_mr": [
      "रेकॉर्ड फक्त स्वाक्षरी केलेल्या विनंतीनुसारच दिले जातात.",
      "रेकॉर्ड बाहेर जाण्यापूर्वी साइन-आउट रजिस्टर पूर्ण केले जाते.",
      "फोटोकॉपी MRD कर्मचाऱ्यांद्वारे केली जाते, विनंती करणाऱ्याद्वारे नाही.",
      "न्यायालयीन आणि विमा विनंत्या संस्थेच्या प्रमुखामार्फत पाठवल्या जातात."
     ],
     "items_gu": [
      "રેકોર્ડ માત્ર સહી કરેલી વિનંતી સામે જ બહાર જવા દેવામાં આવે છે.",
      "રેકોર્ડ બહાર જાય તે પહેલાં સાઇનિંગ-આઉટ રજિસ્ટર પૂર્ણ કરવામાં આવે છે.",
      "ફોટોકોપી MRD સ્ટાફ દ્વારા કરવામાં આવે છે, વિનંતી કરનાર દ્વારા નહીં.",
      "કોર્ટ અને વીમાની વિનંતીઓ સંસ્થાના વડા દ્વારા મોકલવામાં આવે છે."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: signing-out register complete, no record out beyond the due date, copies accounted for.",
     "text_hi": "साक्ष्य: साइन-आउट रजिस्टर पूरा, नियत तिथि से अधिक कोई रिकॉर्ड बाहर नहीं, प्रतियों का हिसाब रखा गया।",
     "text_mr": "पुरावा: साइन-आउट रजिस्टर पूर्ण, मुदतीच्या तारखेनंतर कोणताही रेकॉर्ड बाहेर गेलेला नाही, प्रतींचा हिशेब ठेवला आहे.",
     "text_gu": "પુરાવા: સાઇનિંગ-આઉટ રજિસ્ટર પૂર્ણ, નિયત તારીખ પછી કોઈ રેકોર્ડ બહાર નથી, નકલોનો હિસાબ છે."
    }
   ]
  },
  {
   "id": "icd-coding",
   "code": "MRD-ICD",
   "title": "ICD Coding Record",
   "category": "Register",
   "chapter": "MRD",
   "summary": "The diagnosis code for each discharge, and who assigned it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Record",
     "text_hi": "1. रिकॉर्ड",
     "text_mr": "1. रेकॉर्ड",
     "text_gu": "1. રેકોર્ડ"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "IPD no.",
      "Discharge date",
      "Principal diagnosis",
      "ICD code",
      "Secondary diagnosis",
      "Code",
      "Coded by",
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
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Quality",
     "text_hi": "2. गुणवत्ता",
     "text_mr": "2. गुणवत्ता",
     "text_gu": "2. ગુણવત્તા"
    },
    {
     "type": "p",
     "text": "A sample is checked monthly against the case record; disagreements are resolved with the treating practitioner and recorded.",
     "exemplar": true,
     "text_hi": "केस रिकॉर्ड के साथ मासिक रूप से एक नमूने की जाँच की जाती है; मतभेदों को इलाज करने वाले चिकित्सक के साथ सुलझाया जाता है और दर्ज किया जाता है।",
     "text_mr": "केस रेकॉर्डच्या आधारे दर महिन्याला एका नमुन्याची तपासणी केली जाते; मतभेद उपचार करणाऱ्या डॉक्टरांसोबत सोडवले जातात आणि नोंदवले जातात.",
     "text_gu": "કેસ રેકોર્ડ સામે દર મહિને એક નમૂનાની તપાસ કરવામાં આવે છે; મતભેદોની સારવાર કરનાર પ્રેક્ટિશનર સાથે ઉકેલ લાવવામાં આવે છે અને નોંધવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: coding complete for discharged patients, monthly check recorded, agreement rate tracked.",
     "text_hi": "साक्ष्य: छुट्टी पाए मरीजों के लिए कोडिंग पूरी, मासिक जाँच दर्ज, समझौते की दर ट्रैक की गई।",
     "text_mr": "पुरावा: डिस्चार्ज दिलेल्या रुग्णांसाठी कोडिंग पूर्ण, मासिक तपासणी नोंदवली, सहमती दर ट्रॅक केला.",
     "text_gu": "પુરાવા: ડિસ્ચાર્જ થયેલા દર્દીઓ માટે કોડિંગ પૂર્ણ, માસિક તપાસ નોંધાયેલ, સંમતિ દર ટ્રેક કરેલ."
    }
   ]
  },
  {
   "id": "kpi-sheet",
   "code": "QS-KPI",
   "title": "Quality Indicator Tracking Sheet",
   "category": "Register",
   "chapter": "Quality",
   "summary": "Monthly indicator data with target, variance and action.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Indicators",
     "text_hi": "1. संकेतक",
     "text_mr": "1. निर्देशक",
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
     "text": "Where a target is missed for two consecutive months, the reason and the action are recorded against the indicator and reported to the quality committee.",
     "exemplar": true,
     "text_hi": "जहाँ लगातार दो महीनों तक लक्ष्य चूक जाता है, वहाँ संकेतक के विरुद्ध कारण और कार्रवाई दर्ज की जाती है और गुणवत्ता समिति को रिपोर्ट की जाती है।",
     "text_mr": "सलग दोन महिने लक्ष्य चुकल्यास, त्याचे कारण आणि केलेली कारवाई निर्देशकासोबत नोंदवली जाते आणि गुणवत्ता समितीला कळवली जाते.",
     "text_gu": "જ્યાં સળંગ બે મહિના માટે લક્ષ્ય ચૂકી જવાય છે, ત્યાં સૂચક સામે કારણ અને પગલાં નોંધવામાં આવે છે અને ગુણવત્તા સમિતિને જાણ કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: twelve months of data, variance explained, action recorded where missed.",
     "text_hi": "साक्ष्य: बारह महीने का डेटा, भिन्नता समझाई गई, चूक होने पर कार्रवाई दर्ज की गई।",
     "text_mr": "पुरावा: बारा महिन्यांचा डेटा, तफावतीचे स्पष्टीकरण, चूक झाल्यास नोंदवलेली कारवाई.",
     "text_gu": "પુરાવા: બાર મહિનાનો ડેટા, તફાવત સમજાવવામાં આવેલ, જ્યાં ચૂકી જવાયું હોય ત્યાં પગલાં નોંધાયેલ."
    }
   ]
  },
  {
   "id": "quality-calendar",
   "code": "QS-CAL",
   "title": "Annual Quality Calendar",
   "category": "Policy",
   "chapter": "Quality",
   "summary": "The year at a glance: audits, committee meetings, reviews and drills.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Calendar",
     "text_hi": "1. कैलेंडर",
     "text_mr": "1. कॅलेंडर",
     "text_gu": "1. કેલેન્ડર"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Activity",
      "Owner",
      "Output"
     ],
     "rows": [
      [
       "April",
       "",
       "",
       ""
      ],
      [
       "May",
       "",
       "",
       ""
      ],
      [
       "June",
       "",
       "",
       ""
      ],
      [
       "July",
       "",
       "",
       ""
      ],
      [
       "August",
       "",
       "",
       ""
      ],
      [
       "September",
       "",
       "",
       ""
      ],
      [
       "October",
       "",
       "",
       ""
      ],
      [
       "November",
       "",
       "",
       ""
      ],
      [
       "December",
       "",
       "",
       ""
      ],
      [
       "January",
       "",
       "",
       ""
      ],
      [
       "February",
       "",
       "",
       ""
      ],
      [
       "March",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: calendar approved and displayed, activities held at the stated frequency.",
     "text_hi": "साक्ष्य: कैलेंडर स्वीकृत और प्रदर्शित, बताई गई आवृत्ति पर गतिविधियाँ आयोजित की गईं।",
     "text_mr": "पुरावा: कॅलेंडर मंजूर आणि प्रदर्शित केलेले, ठरलेल्या वारंवारतेनुसार उपक्रम आयोजित केले.",
     "text_gu": "પુરાવા: કેલેન્ડર મંજૂર અને પ્રદર્શિત, નિર્ધારિત આવર્તન પર પ્રવૃત્તિઓ યોજાયેલ."
    }
   ]
  },
  {
   "id": "bmw-register",
   "code": "IPC-BMW",
   "title": "Biomedical Waste Register",
   "category": "Register",
   "chapter": "Infection Control",
   "summary": "Segregation and handover to the common facility.",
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
     "text": "2. Register",
     "text_hi": "2. रजिस्टर",
     "text_mr": "2. रजिस्टर",
     "text_gu": "2. રજિસ્ટર"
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
     "text": "Evidence: authorisation valid, register reconciled to the facility's receipts, staff trained this year.",
     "text_hi": "साक्ष्य: प्राधिकरण वैध, सुविधा की प्राप्तियों के साथ रजिस्टर का मिलान, इस वर्ष स्टाफ को प्रशिक्षित किया गया।",
     "text_mr": "पुरावा: अधिकृतता वैध, रजिस्टर सुविधेच्या पावत्यांशी जुळवले, या वर्षी कर्मचाऱ्यांना प्रशिक्षण दिले.",
     "text_gu": "પુરાવા: અધિકૃતતા માન્ય, સુવિધાની રસીદો સાથે રજિસ્ટર મેળ ખાતું હોય, સ્ટાફને આ વર્ષે તાલીમ આપવામાં આવી."
    }
   ]
  },
  {
   "id": "hospital-stats",
   "code": "NCH-STAT",
   "title": "Hospital Statistics for the Teaching Requirement",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "The numbers the council asks for: beds, occupancy, out-patients, teaching load.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Monthly figures",
     "text_hi": "1. मासिक आंकड़े",
     "text_mr": "1. मासिक आकडेवारी",
     "text_gu": "1. માસિક આંકડા"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Sanctioned beds",
      "Functional beds",
      "Admissions",
      "Discharges",
      "Bed occupancy %",
      "OPD new",
      "OPD follow-up",
      "Deaths"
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
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Teaching load",
     "text_hi": "2. शिक्षण भार",
     "text_mr": "2. शिकवण्याचा भार",
     "text_gu": "2. શિક્ષણનો ભાર"
    },
    {
     "type": "table",
     "cols": [
      "Department",
      "Teaching beds",
      "Faculty",
      "Students posted",
      "OPD sessions"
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
     "text": "3. Reconciliation",
     "text_hi": "3. मिलान",
     "text_mr": "3. ताळमेळ",
     "text_gu": "3. સમાધાન"
    },
    {
     "type": "p",
     "text": "Figures are reconciled monthly to the admission register, the discharge register and the death register before submission.",
     "exemplar": true,
     "text_hi": "प्रस्तुतीकरण से पहले आंकड़ों का मासिक रूप से एडमिशन रजिस्टर, डिस्चार्ज रजिस्टर और मृत्यु रजिस्टर के साथ मिलान किया जाता है।",
     "text_mr": "सादर करण्यापूर्वी आकडेवारी दर महिन्याला प्रवेश रजिस्टर, डिस्चार्ज रजिस्टर आणि मृत्यू रजिस्टरशी जुळवली जाते.",
     "text_gu": "સબમિશન પહેલાં આંકડાઓને એડમિશન રજિસ્ટર, ડિસ્ચાર્જ રજિસ્ટર અને મૃત્યુ રજિસ્ટર સાથે દર મહિને મેળવવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: monthly figures reconciled to the registers, signed by the medical superintendent, retained for the period the council asks for.",
     "text_hi": "साक्ष्य: मासिक आंकड़ों का रजिस्टरों के साथ मिलान, चिकित्सा अधीक्षक द्वारा हस्ताक्षरित, परिषद द्वारा माँगे गए समय तक रखा गया।",
     "text_mr": "पुरावा: मासिक आकडेवारी रजिस्टर्सशी जुळवली, वैद्यकीय अधीक्षकाची स्वाक्षरी, परिषदेने मागितलेल्या कालावधीसाठी ठेवली.",
     "text_gu": "પુરાવા: માસિક આંકડાઓ રજિસ્ટર સાથે મેળ ખાતા હોય, મેડિકલ સુપરિન્ટેન્ડેન્ટ દ્વારા સહી કરેલ, કાઉન્સિલ માંગે તે સમયગાળા માટે જાળવી રાખવામાં આવેલ."
    }
   ]
  },
  {
   "id": "handover",
   "code": "NUR-HND",
   "title": "Shift Handover Record",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "What passes from one shift to the next, and who signed for it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Shift",
     "text_hi": "1. शिफ्ट",
     "text_mr": "1. शिफ्ट",
     "text_gu": "1. શિફ્ટ"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date",
       ""
      ],
      [
       "Shift",
       ""
      ],
      [
       "Ward",
       ""
      ],
      [
       "Outgoing nurse",
       ""
      ],
      [
       "Incoming nurse",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Patients of concern",
     "text_hi": "2. चिंता के रोगी",
     "text_mr": "2. चिंतेचे विषय असलेले रुग्ण",
     "text_gu": "2. ચિંતાજનક દર્દીઓ"
    },
    {
     "type": "table",
     "cols": [
      "Bed",
      "Patient",
      "Issue",
      "Action taken",
      "Action needed"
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
     "text": "3. Ward status",
     "text_hi": "3. वार्ड की स्थिति",
     "text_mr": "3. वॉर्डची स्थिती",
     "text_gu": "3. વોર્ડ સ્ટેટસ"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Count / status",
      "Remark"
     ],
     "rows": [
      [
       "Beds occupied",
       "",
       ""
      ],
      [
       "Admissions this shift",
       "",
       ""
      ],
      [
       "Discharges",
       "",
       ""
      ],
      [
       "Critical results pending",
       "",
       ""
      ],
      [
       "Equipment out of order",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: handover recorded every shift and signed by both nurses.",
     "text_hi": "साक्ष्य: हर शिफ्ट में हैंडओवर दर्ज और दोनों नर्सों द्वारा हस्ताक्षरित।",
     "text_mr": "पुरावा: प्रत्येक शिफ्टमध्ये हस्तांतरण नोंदवले आणि दोन्ही परिचारिकांनी स्वाक्षरी केली.",
     "text_gu": "પુરાવા: દરેક શિફ્ટમાં હેન્ડઓવર નોંધાયેલ અને બંને નર્સો દ્વારા સહી કરેલ."
    }
   ]
  },
  {
   "id": "intake-output",
   "code": "NUR-IO",
   "title": "Intake and Output Chart",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Fluid balance, when it matters and how it is totalled.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
     "text_mr": "1. रुग्ण",
     "text_gu": "1. દર્દી"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "IPD no.",
      "Bed",
      "Consultant"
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
     "text": "2. Intake",
     "text_hi": "2. सेवन",
     "text_mr": "2. प्रवेश",
     "text_gu": "2. ઇન્ટેક"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Oral",
      "IV",
      "Other",
      "Total",
      "Nurse"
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
     "text": "3. Output",
     "text_hi": "3. आउटपुट",
     "text_mr": "3. आउटपुट",
     "text_gu": "3. આઉટપુટ"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Urine",
      "Vomit",
      "Drain",
      "Other",
      "Total",
      "Nurse"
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
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Daily total",
     "text_hi": "4. दैनिक कुल",
     "text_mr": "4. दैनंदिन एकूण",
     "text_gu": "4. દૈનિક કુલ"
    },
    {
     "type": "p",
     "text": "Record the 24-hour total and whether it was reported to the treating practitioner.",
     "exemplar": true,
     "text_hi": "24 घंटे का कुल रिकॉर्ड करें और यह भी कि क्या इसे इलाज करने वाले चिकित्सक को रिपोर्ट किया गया था।",
     "text_mr": "24 तासांची एकूण नोंद करा आणि उपचार करणाऱ्या डॉक्टरांना त्याची माहिती दिली होती की नाही ते नोंदवा.",
     "text_gu": "24-કલાકનો કુલ આંકડો નોંધો અને શું તેની જાણ સારવાર કરનાર પ્રેક્ટિશનરને કરવામાં આવી હતી કે નહીં."
    },
    {
     "type": "evidence",
     "text": "Evidence: charts complete for patients on fluid monitoring, 24-hour totals reported.",
     "text_hi": "साक्ष्य: द्रव निगरानी पर मरीजों के लिए चार्ट पूरे, 24 घंटे के कुल रिपोर्ट किए गए।",
     "text_mr": "पुरावा: द्रव देखरेखीवर असलेल्या रुग्णांसाठी चार्ट पूर्ण, 24 तासांची एकूण माहिती दिली.",
     "text_gu": "પુરાવા: પ્રવાહી મોનિટરિંગ પર રહેલા દર્દીઓ માટે ચાર્ટ પૂર્ણ, 24-કલાકના કુલ આંકડાની જાણ કરવામાં આવી."
    }
   ]
  },
  {
   "id": "risk-assessment",
   "code": "NUR-RSK",
   "title": "Fall and Pressure Ulcer Risk Assessment",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "The score on admission, the prevention that follows, and the reassessment.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Fall risk",
     "text_hi": "1. गिरने का जोखिम",
     "text_mr": "1. पडण्याचा धोका",
     "text_gu": "1. પડવાનું જોખમ"
    },
    {
     "type": "table",
     "cols": [
      "Factor",
      "Score",
      "Notes"
     ],
     "rows": [
      [
       "History of falls",
       "",
       ""
      ],
      [
       "Mobility aid or unsteady gait",
       "",
       ""
      ],
      [
       "Sedation or medication",
       "",
       ""
      ],
      [
       "Confusion",
       "",
       ""
      ],
      [
       "Total",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Pressure ulcer risk",
     "text_hi": "2. प्रेशर अल्सर का जोखिम",
     "text_mr": "2. प्रेशर अल्सरचा धोका",
     "text_gu": "2. પ્રેશર અલ્સરનું જોખમ"
    },
    {
     "type": "table",
     "cols": [
      "Factor",
      "Score",
      "Notes"
     ],
     "rows": [
      [
       "Mobility",
       "",
       ""
      ],
      [
       "Moisture",
       "",
       ""
      ],
      [
       "Nutrition",
       "",
       ""
      ],
      [
       "Friction and shear",
       "",
       ""
      ],
      [
       "Total",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Prevention",
     "text_hi": "3. रोकथाम",
     "text_mr": "3. प्रतिबंध",
     "text_gu": "3. નિવારણ"
    },
    {
     "type": "table",
     "cols": [
      "Measure",
      "In place",
      "Reviewed on"
     ],
     "rows": [
      [
       "Bed rails",
       "",
       ""
      ],
      [
       "Call bell in reach",
       "",
       ""
      ],
      [
       "Repositioning schedule",
       "",
       ""
      ],
      [
       "Pressure-relieving mattress",
       "",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: assessment within the stated time of admission, prevention recorded, reassessment at the stated frequency.",
     "text_hi": "साक्ष्य: भर्ती के बताए गए समय के भीतर मूल्यांकन, रोकथाम दर्ज, बताई गई आवृत्ति पर पुनर्मूल्यांकन।",
     "text_mr": "पुरावा: प्रवेशाच्या ठरलेल्या वेळेत मूल्यांकन, प्रतिबंध नोंदवला, ठरलेल्या वारंवारतेवर पुनर्मूल्यांकन.",
     "text_gu": "પુરાવા: એડમિશનના નિર્ધારિત સમયની અંદર મૂલ્યાંકન, નિવારણ નોંધાયેલ, નિર્ધારિત આવર્તન પર પુનઃમૂલ્યાંકન."
    }
   ]
  },
  {
   "id": "ward-cleaning",
   "code": "NUR-CLN",
   "title": "Ward Cleaning and Housekeeping Log",
   "category": "Register",
   "chapter": "Nursing",
   "summary": "What is cleaned, how often, and who signs for it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Schedule",
     "text_hi": "1. कार्यक्रम",
     "text_mr": "1. वेळापत्रक",
     "text_gu": "1. સમયપત્રક"
    },
    {
     "type": "table",
     "cols": [
      "Area",
      "Method",
      "Frequency",
      "Done on",
      "By"
     ],
     "rows": [
      [
       "Floor",
       "",
       "",
       "",
       ""
      ],
      [
       "Beds and rails",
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
      ],
      [
       "High-touch surfaces",
       "",
       "",
       "",
       ""
      ],
      [
       "Linen change",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Terminal cleaning",
     "text_hi": "2. टर्मिनल सफाई",
     "text_mr": "2. अंतिम स्वच्छता",
     "text_gu": "2. ટર્મિનલ સફાઈ"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Bed",
      "Reason",
      "Done by",
      "Checked by"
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
     "text": "Evidence: log current, terminal cleaning recorded after discharge or death.",
     "text_hi": "साक्ष्य: लॉग वर्तमान, डिस्चार्ज या मृत्यु के बाद टर्मिनल सफाई दर्ज।",
     "text_mr": "पुरावा: लॉग अद्ययावत, डिस्चार्ज किंवा मृत्यूनंतर अंतिम स्वच्छता नोंदवली.",
     "text_gu": "પુરાવા: લોગ અપ-ટુ-ડેટ, ડિસ્ચાર્જ અથવા મૃત્યુ પછી ટર્મિનલ સફાઈ નોંધાયેલ."
    }
   ]
  },
  {
   "id": "stock-register",
   "code": "PHR-STK",
   "title": "Pharmacy Stock Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Receipt, issue and balance for every item held.",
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
      "Item",
      "Batch",
      "Receipt",
      "Issue",
      "Balance",
      "Date",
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
     "text": "2. Reconciliation",
     "text_hi": "2. मिलान",
     "text_mr": "2. ताळमेळ",
     "text_gu": "2. સમાધાન"
    },
    {
     "type": "p",
     "text": "Physical stock is counted monthly and reconciled to the register; differences are investigated and recorded with the reason.",
     "exemplar": true,
     "text_hi": "भौतिक स्टॉक की मासिक रूप से गिनती की जाती है और रजिस्टर के साथ मिलान किया जाता है; अंतर की जाँच की जाती है और कारण के साथ दर्ज किया जाता है।",
     "text_mr": "भौतिक स्टॉक दर महिन्याला मोजला जातो आणि रजिस्टरशी जुळवला जातो; तफावत असल्यास तपासणी केली जाते आणि कारणासह नोंदवली जाते.",
     "text_gu": "ભૌતિક સ્ટોકની દર મહિને ગણતરી કરવામાં આવે છે અને રજિસ્ટર સાથે મેળ કરવામાં આવે છે; તફાવતોની તપાસ કરવામાં આવે છે અને કારણ સાથે નોંધવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, monthly reconciliation signed, differences explained.",
     "text_hi": "साक्ष्य: रजिस्टर वर्तमान, मासिक मिलान हस्ताक्षरित, अंतर समझाए गए।",
     "text_mr": "पुरावा: रजिस्टर अद्ययावत, मासिक ताळमेळावर स्वाक्षरी, तफावतीचे स्पष्टीकरण.",
     "text_gu": "પુરાવા: રજિસ્ટર અપ-ટુ-ડેટ, માસિક સમાધાન સહી કરેલ, તફાવતો સમજાવવામાં આવેલ."
    }
   ]
  },
  {
   "id": "procedure-consent",
   "code": "CLN-PCS",
   "title": "Consent for a Procedure",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "The consent a procedure needs, beyond general treatment consent.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "Name",
       ""
      ],
      [
       "OPD / IPD number",
       ""
      ],
      [
       "Procedure proposed",
       ""
      ],
      [
       "Practitioner",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Explanation",
     "text_hi": "2. स्पष्टीकरण",
     "text_mr": "2. स्पष्टीकरण",
     "text_gu": "2. સમજૂતી"
    },
    {
     "type": "p",
     "text": "The reason for the procedure, what it involves, the expected benefit, the risks, the alternatives, and what happens if it is not done.",
     "exemplar": true,
     "text_hi": "प्रक्रिया का कारण, इसमें क्या शामिल है, अपेक्षित लाभ, जोखिम, विकल्प, और यदि यह नहीं किया जाता है तो क्या होता है।",
     "text_mr": "प्रक्रियेचे कारण, त्यात काय समाविष्ट आहे, अपेक्षित फायदा, धोके, पर्याय आणि ती न केल्यास काय होते.",
     "text_gu": "પ્રક્રિયાનું કારણ, તેમાં શું સામેલ છે, અપેક્ષિત લાભ, જોખમો, વિકલ્પો અને જો તે કરવામાં ન આવે તો શું થાય છે."
    },
    {
     "type": "h2",
     "text": "3. Consent",
     "text_hi": "3. सहमति",
     "text_mr": "3. संमती",
     "text_gu": "3. સંમતિ"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "Relation",
      "Signature",
      "Date and time",
      "Witness"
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
     "text": "Evidence: procedure consent in the record before the procedure, in the language of explanation.",
     "text_hi": "साक्ष्य: प्रक्रिया से पहले रिकॉर्ड में प्रक्रिया की सहमति, समझाने की भाषा में।",
     "text_mr": "पुरावा: प्रक्रियेपूर्वी रेकॉर्डमध्ये प्रक्रियेची संमती, स्पष्टीकरणाच्या भाषेत.",
     "text_gu": "પુરાવા: પ્રક્રિયા પહેલાં રેકોર્ડમાં પ્રક્રિયાની સંમતિ, સમજાવટની ભાષામાં."
    }
   ]
  },
  {
   "id": "mortuary",
   "code": "CLN-MOR",
   "title": "Mortuary and Body Handover Record",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Where the body is kept, who released it, and to whom.",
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
      "Patient",
      "Date and time of death",
      "Mortuary number",
      "Kept in",
      "Released on",
      "Released to",
      "Relation",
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
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Identification",
     "text_hi": "2. पहचान",
     "text_mr": "2. ओळख",
     "text_gu": "2. ઓળખ"
    },
    {
     "type": "p",
     "text": "Identity is confirmed with two identifiers before handover, and the person receiving signs for it.",
     "exemplar": true,
     "text_hi": "हैंडओवर से पहले दो पहचानकर्ताओं के साथ पहचान की पुष्टि की जाती है, और प्राप्त करने वाला व्यक्ति इसके लिए हस्ताक्षर करता है।",
     "text_mr": "हस्तांतरणापूर्वी दोन ओळखचिन्हांसह ओळख निश्चित केली जाते आणि प्राप्त करणारी व्यक्ती त्यासाठी स्वाक्षरी करते.",
     "text_gu": "હેન્ડઓવર પહેલાં બે ઓળખકર્તાઓ સાથે ઓળખની પુષ્ટિ કરવામાં આવે છે, અને મેળવનાર વ્યક્તિ તેના માટે સહી કરે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete, identity confirmed, handover signed, medico-legal cases released only to the authority.",
     "text_hi": "साक्ष्य: रजिस्टर पूरा, पहचान की पुष्टि, हैंडओवर पर हस्ताक्षर, मेडिको-लीगल मामले केवल अधिकार को सौंपे गए।",
     "text_mr": "पुरावा: रजिस्टर पूर्ण, ओळख निश्चित, हस्तांतरणावर स्वाक्षरी, वैद्यकीय-कायदेशीर प्रकरणे फक्त अधिकृत व्यक्तीला दिली.",
     "text_gu": "પુરાવા: રજિસ્ટર પૂર્ણ, ઓળખની પુષ્ટિ, હેન્ડઓવર સહી કરેલ, મેડિકો-લીગલ કેસ માત્ર સત્તાધિકારીને જ સોંપવામાં આવેલ."
    }
   ]
  },
  {
   "id": "posting-log",
   "code": "NCH-POST",
   "title": "Clinical Posting and Teaching Log",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Who was posted where, taught by whom, and how attendance was taken.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Posting",
     "text_hi": "1. पोस्टिंग",
     "text_mr": "1. नियुक्ती",
     "text_gu": "1. પોસ્ટિંગ"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Department",
      "Students",
      "Faculty in charge",
      "Hours"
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
     "text": "2. Teaching sessions",
     "text_hi": "2. शिक्षण सत्र",
     "text_mr": "2. शिकवण्याची सत्रे",
     "text_gu": "2. શિક્ષણ સત્રો"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Topic",
      "Faculty",
      "Students present",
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
     "text": "Evidence: log for the year, attendance signed, hours meet the curriculum requirement.",
     "text_hi": "साक्ष्य: वर्ष का लॉग, उपस्थिति पर हस्ताक्षर, घंटे पाठ्यक्रम की आवश्यकता को पूरा करते हैं।",
     "text_mr": "पुरावा: वर्षाचा लॉग, उपस्थितीवर स्वाक्षरी, तास अभ्यासक्रमाची आवश्यकता पूर्ण करतात.",
     "text_gu": "પુરાવા: વર્ષ માટેનો લોગ, હાજરી સહી કરેલ, કલાકો અભ્યાસક્રમની જરૂરિયાત પૂરી કરે છે."
    }
   ]
  },
  {
   "id": "feedback",
   "code": "QS-FDB",
   "title": "Patient Feedback Survey",
   "category": "Form",
   "chapter": "Quality",
   "summary": "What patients are asked, in a form they can actually finish.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. About your visit",
     "text_hi": "1. आपकी यात्रा के बारे में",
     "text_mr": "1. तुमच्या भेटीबद्दल",
     "text_gu": "1. તમારી મુલાકાત વિશે"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "OPD / IPD number (optional)",
       ""
      ],
      [
       "Department",
       ""
      ],
      [
       "Date",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Rate each",
     "text_hi": "2. प्रत्येक को रेट करें",
     "text_mr": "2. प्रत्येकाला रेट करा",
     "text_gu": "2. દરેકને રેટ કરો"
    },
    {
     "type": "table",
     "cols": [
      "Question",
      "Very good",
      "Good",
      "Fair",
      "Poor"
     ],
     "rows": [
      [
       "Waiting time at registration",
       "",
       "",
       "",
       ""
      ],
      [
       "Time before you were seen",
       "",
       "",
       "",
       ""
      ],
      [
       "How clearly the doctor explained",
       "",
       "",
       "",
       ""
      ],
      [
       "Privacy during examination",
       "",
       "",
       "",
       ""
      ],
      [
       "Behaviour of nursing staff",
       "",
       "",
       "",
       ""
      ],
      [
       "Cleanliness of the ward or room",
       "",
       "",
       "",
       ""
      ],
      [
       "Pharmacy: availability of medicine",
       "",
       "",
       "",
       ""
      ],
      [
       "Billing: clarity of the bill",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. In your words",
     "text_hi": "3. आपके शब्दों में",
     "text_mr": "3. तुमच्या शब्दांत",
     "text_gu": "3. તમારા શબ્દોમાં"
    },
    {
     "type": "table",
     "cols": [
      "Question",
      "Answer"
     ],
     "rows": [
      [
       "What went well?",
       ""
      ],
      [
       "What should we improve?",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "4. Would you recommend us?",
     "text_hi": "4. क्या आप हमें अनुशंसित करेंगे?",
     "text_mr": "4. तुम्ही आम्हाला शिफारस कराल का?",
     "text_gu": "4. શું તમે અમને ભલામણ કરશો?"
    },
    {
     "type": "table",
     "cols": [
      "Yes",
      "No",
      "Not sure"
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
     "text": "Evidence: surveys collected at the stated frequency, results summarised monthly and reported to the quality committee.",
     "text_hi": "साक्ष्य: बताई गई आवृत्ति पर सर्वेक्षण एकत्र किए गए, परिणामों को मासिक रूप से संक्षेपित किया गया और गुणवत्ता समिति को रिपोर्ट किया गया।",
     "text_mr": "पुरावा: ठरलेल्या वारंवारतेनुसार सर्वेक्षणे गोळा केली, परिणामांचा दर महिन्याला सारांश काढला आणि गुणवत्ता समितीला कळवला.",
     "text_gu": "પુરાવા: નિર્ધારિત આવર્તન પર સર્વેક્ષણો એકત્રિત કરવામાં આવેલ, પરિણામોનો દર મહિને સારાંશ આપવામાં આવે છે અને ગુણવત્તા સમિતિને જાણ કરવામાં આવે છે."
    }
   ]
  },
  {
   "id": "complaint-letter",
   "code": "QS-LTR",
   "title": "Complaint Acknowledgement and Reply Letter",
   "category": "Letter",
   "chapter": "Quality",
   "summary": "The written reply a complaint is owed, on hospital letterhead.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Reference",
     "text_hi": "1. संदर्भ",
     "text_mr": "1. संदर्भ",
     "text_gu": "1. સંદર્ભ"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Complaint register number",
       ""
      ],
      [
       "Date received",
       ""
      ],
      [
       "Date of reply",
       ""
      ],
      [
       "Addressed to",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Body",
     "text_hi": "2. बॉडी",
     "text_mr": "2. संस्था",
     "text_gu": "2. સંસ્થા"
    },
    {
     "type": "p",
     "text": "Dear Sir or Madam,\n\nThank you for writing to us on {issue_date}. We have looked into the matter you raised about the care received in our {department} department.\n\n[State what was found, without naming staff or breaching anyone's confidentiality.]\n\n[State what has been done, and what will change.]\n\nIf you would like to discuss this further, please contact the grievance officer at the number below.\n\nYours sincerely,\n{grievance_officer}\nGrievance Officer, {hospital_name}",
     "exemplar": true,
     "text_hi": "प्रिय महोदय या महोदया, {issue_date} को हमसे संपर्क करने के लिए धन्यवाद। हमने अपने {department} विभाग में प्राप्त देखभाल के बारे में आपके द्वारा उठाए गए मामले को देखा है। [कर्मचारियों का नाम लिए बिना या किसी की गोपनीयता भंग किए बिना, जो पाया गया उसे बताएं।] [बताएं कि क्या किया गया है, और क्या बदलेगा।] यदि आप इस पर आगे चर्चा करना चाहते हैं, तो कृपया नीचे दिए गए नंबर पर शिकायत अधिकारी से संपर्क करें। सादर, {grievance_officer} शिकायत अधिकारी, {hospital_name}",
     "text_mr": "प्रिय महोदय किंवा महोदया, {issue_date} रोजी आम्हाला पत्र लिहिल्याबद्दल धन्यवाद. आमच्या {department} विभागात मिळालेल्या काळजीबद्दल तुम्ही उपस्थित केलेल्या विषयाची आम्ही दखल घेतली आहे. [कर्मचाऱ्यांचे नाव न घेता किंवा कोणाचीही गोपनीयता न भंग करता, काय आढळले ते सांगा.] [काय केले गेले आहे आणि काय बदल होईल ते सांगा.] जर तुम्हाला यावर अधिक चर्चा करायची असेल, तर कृपया खालील क्रमांकावर तक्रार निवारण अधिकाऱ्याशी संपर्क साधा. आपला नम्र, {grievance_officer} तक्रार निवारण अधिकारी, {hospital_name}",
     "text_gu": "પ્રિય સાહેબ અથવા મેડમ, {issue_date} ના રોજ અમને લખવા બદલ આભાર. અમારા {department} વિભાગમાં મળેલી સંભાળ વિશે તમે જે મુદ્દો ઉઠાવ્યો છે તેની અમે તપાસ કરી છે. [સ્ટાફનું નામ લીધા વિના અથવા કોઈની ગોપનીયતાનો ભંગ કર્યા વિના, શું જાણવા મળ્યું તે જણાવો.] [શું કરવામાં આવ્યું છે, અને શું બદલાશે તે જણાવો.] જો તમે આ વિશે વધુ ચર્ચા કરવા માંગતા હો, તો કૃપા કરીને નીચે આપેલા નંબર પર ફરિયાદ અધિકારીનો સંપર્ક કરો. આપનો વિશ્વાસુ, {grievance_officer} ફરિયાદ અધિકારી, {hospital_name}"
    },
    {
     "type": "h2",
     "text": "3. Contact",
     "text_hi": "3. संपर्क",
     "text_mr": "3. संपर्क",
     "text_gu": "3. સંપર્ક"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Grievance officer",
       ""
      ],
      [
       "Phone",
       ""
      ],
      [
       "Email",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: every complaint in the register has a dated written reply on file.",
     "text_hi": "साक्ष्य: रजिस्टर में दर्ज प्रत्येक शिकायत की फाइल में दिनांकित लिखित उत्तर है।",
     "text_mr": "पुरावा: रजिस्टरमधील प्रत्येक तक्रारीला फाईलवर तारखेसह लेखी उत्तर आहे.",
     "text_gu": "પુરાવા: રજિસ્ટરમાંની દરેક ફરિયાદનો ફાઇલ પર તારીખવાળો લેખિત જવાબ છે."
    }
   ]
  },
  {
   "id": "referral-in",
   "code": "CLN-REFI",
   "title": "Referral-in Register",
   "category": "Register",
   "chapter": "Clinical",
   "summary": "Patients sent to the hospital by another facility, and what happened to them.",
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
      "Date received",
      "Patient",
      "Referred by",
      "Reason",
      "Seen by",
      "Outcome",
      "Date of reply to referrer"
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
     "text": "2. Reply to the referrer",
     "text_hi": "2. रेफर करने वाले को उत्तर",
     "text_mr": "2. संदर्भ देणाऱ्याला उत्तर",
     "text_gu": "2. રેફર કરનારને જવાબ"
    },
    {
     "type": "p",
     "text": "Where the referring practitioner asked for an opinion, a written reply is sent and a copy kept with the record.",
     "exemplar": true,
     "text_hi": "जहां रेफर करने वाले चिकित्सक ने राय मांगी है, वहां लिखित उत्तर भेजा जाता है और एक प्रति रिकॉर्ड के साथ रखी जाती है।",
     "text_mr": "जिथे संदर्भ देणाऱ्या डॉक्टरांनी मत मागितले असेल, तिथे लेखी उत्तर पाठवले जाते आणि एक प्रत रेकॉर्डसोबत ठेवली जाते.",
     "text_gu": "જ્યાં રેફર કરનાર પ્રેક્ટિશનરે અભિપ્રાય માંગ્યો હોય, ત્યાં લેખિત જવાબ મોકલવામાં આવે છે અને નકલ રેકોર્ડ સાથે રાખવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, replies sent where requested, outcomes recorded.",
     "text_hi": "साक्ष्य: रजिस्टर वर्तमान, जहां अनुरोध किया गया वहां उत्तर भेजे गए, परिणाम दर्ज।",
     "text_mr": "पुरावा: रजिस्टर अद्ययावत, विनंती केल्यावर उत्तरे पाठवली, परिणाम नोंदवले.",
     "text_gu": "પુરાવા: રજિસ્ટર અપ-ટુ-ડેટ, વિનંતી કરેલ હોય ત્યાં જવાબો મોકલવામાં આવેલ, પરિણામો નોંધાયેલ."
    }
   ]
  },
  {
   "id": "lecture-schedule",
   "code": "NCH-LEC",
   "title": "Lecture and Teaching Schedule",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "The timetable the council asks to see, by department and by faculty.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Schedule",
     "text_hi": "1. कार्यक्रम",
     "text_mr": "1. वेळापत्रक",
     "text_gu": "1. સમયપત્રક"
    },
    {
     "type": "table",
     "cols": [
      "Day",
      "Time",
      "Department",
      "Subject",
      "Faculty",
      "Year / batch",
      "Room"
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
     "text": "2. Verification",
     "text_hi": "2. सत्यापन",
     "text_mr": "2. पडताळणी",
     "text_gu": "2. ચકાસણી"
    },
    {
     "type": "p",
     "text": "The schedule is displayed on the notice board and reconciled each month against the teaching log actually signed by faculty.",
     "exemplar": true,
     "text_hi": "कार्यक्रम नोटिस बोर्ड पर प्रदर्शित किया जाता है और संकाय द्वारा वास्तव में हस्ताक्षरित शिक्षण लॉग के खिलाफ प्रत्येक महीने मिलान किया जाता है।",
     "text_mr": "वेळापत्रक नोटीस बोर्डवर प्रदर्शित केले जाते आणि दर महिन्याला प्रत्यक्ष प्राध्यापकांनी स्वाक्षरी केलेल्या शिकवण्याच्या लॉगशी जुळवले जाते.",
     "text_gu": "સમયપત્રક નોટિસ બોર્ડ પર પ્રદર્શિત કરવામાં આવે છે અને ફેકલ્ટી દ્વારા ખરેખર સહી કરેલા શિક્ષણ લોગ સામે દર મહિને મેળ કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: schedule published, teaching log signed for the same sessions, hours meet the curriculum requirement.",
     "text_hi": "साक्ष्य: कार्यक्रम प्रकाशित, उन्हीं सत्रों के लिए शिक्षण लॉग पर हस्ताक्षर, घंटे पाठ्यक्रम की आवश्यकता को पूरा करते हैं।",
     "text_mr": "पुरावा: वेळापत्रक प्रकाशित, त्याच सत्रांसाठी शिकवण्याच्या लॉगवर स्वाक्षरी, तास अभ्यासक्रमाची आवश्यकता पूर्ण करतात.",
     "text_gu": "પુરાવા: સમયપત્રક પ્રકાશિત, સમાન સત્રો માટે શિક્ષણ લોગ સહી કરેલ, કલાકો અભ્યાસક્રમની જરૂરિયાત પૂરી કરે છે."
    }
   ]
  },
  {
   "id": "student-attendance",
   "code": "NCH-ATT",
   "title": "Student Attendance Register",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Attendance per subject, with the shortfall list.",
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
      "Roll number",
      "Name",
      "Batch",
      "Subject",
      "Classes held",
      "Attended",
      "Percentage",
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
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Shortfall",
     "text_hi": "2. कमी",
     "text_mr": "2. कमतरता",
     "text_gu": "2. ઘટાડો"
    },
    {
     "type": "p",
     "text": "Students below the required attendance are listed, informed in writing, and their remediation recorded.",
     "exemplar": true,
     "text_hi": "आवश्यक उपस्थिति से कम छात्रों को सूचीबद्ध किया जाता है, लिखित रूप में सूचित किया जाता है, और उनके सुधार को दर्ज किया जाता है।",
     "text_mr": "आवश्यक उपस्थितीपेक्षा कमी असलेल्या विद्यार्थ्यांची यादी केली जाते, त्यांना लेखी कळवले जाते आणि त्यांच्या उपचारांची नोंद केली जाते.",
     "text_gu": "જરૂરી હાજરીથી નીચેના વિદ્યાર્થીઓની યાદી બનાવવામાં આવે છે, લેખિતમાં જાણ કરવામાં આવે છે, અને તેમના ઉપાયની નોંધ કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register current, shortfall list issued, remediation recorded, percentages reconciled to the timetable.",
     "text_hi": "साक्ष्य: रजिस्टर वर्तमान, कमी सूची जारी, सुधार दर्ज, प्रतिशत टाइमटेबल से मिलान।",
     "text_mr": "पुरावा: रजिस्टर अद्ययावत, कमतरतेची यादी जारी, उपचारांची नोंद, टक्केवारी वेळापत्रकाशी जुळवली.",
     "text_gu": "પુરાવા: રજિસ્ટર અપ-ટુ-ડેટ, ઘટાડાની યાદી બહાર પાડવામાં આવેલ, ઉપાય નોંધાયેલ, સમયપત્રક સાથે ટકાવારી મેળ ખાતી હોય."
    }
   ]
  },
  {
   "id": "internal-assessment",
   "code": "NCH-IA",
   "title": "Internal Assessment Record",
   "category": "Form",
   "chapter": "Teaching",
   "summary": "Marks, the paper they came from, and how the marks were moderated.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Assessment",
     "text_hi": "1. मूल्यांकन",
     "text_mr": "1. मूल्यांकन",
     "text_gu": "1. મૂલ્યાંકન"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Subject",
       ""
      ],
      [
       "Batch",
       ""
      ],
      [
       "Assessment type",
       ""
      ],
      [
       "Date",
       ""
      ],
      [
       "Faculty",
       ""
      ],
      [
       "Maximum marks",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Marks",
     "text_hi": "2. अंक",
     "text_mr": "2. गुण",
     "text_gu": "2. ગુણ"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Roll number",
      "Name",
      "Marks obtained",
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
     "text": "3. Moderation",
     "text_hi": "3. मॉडरेशन",
     "text_mr": "3. नियंत्रण",
     "text_gu": "3. મધ્યસ્થતા"
    },
    {
     "type": "p",
     "text": "Marks are moderated against the paper's difficulty, and the reason for any change is recorded and signed.",
     "exemplar": true,
     "text_hi": "पेपर की कठिनाई के आधार पर अंकों का मॉडरेशन किया जाता है, और किसी भी बदलाव का कारण दर्ज और हस्ताक्षरित किया जाता है।",
     "text_mr": "पेपरच्या अडचणीनुसार गुणांवर नियंत्रण ठेवले जाते आणि कोणत्याही बदलाचे कारण नोंदवले आणि स्वाक्षरी केले जाते.",
     "text_gu": "પેપરની મુશ્કેલીના આધારે માર્ક્સમાં મધ્યસ્થતા કરવામાં આવે છે, અને કોઈપણ ફેરફારનું કારણ નોંધવામાં અને સહી કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: marksheets signed by faculty and head of department, moderation recorded, marks carried into the university submission.",
     "text_hi": "साक्ष्य: संकाय और विभागाध्यक्ष द्वारा मार्कशीट पर हस्ताक्षर, मॉडरेशन दर्ज, विश्वविद्यालय सबमिशन में अंक ले जाए गए।",
     "text_mr": "पुरावा: फॅकल्टी आणि विभाग प्रमुखांनी स्वाक्षरी केलेल्या गुणपत्रिका, नियंत्रणाची नोंद, विद्यापीठाच्या सबमिशनमध्ये गुण घेतले.",
     "text_gu": "પુરાવા: ફેકલ્ટી અને વિભાગના વડા દ્વારા સહી કરેલી માર્કશીટ, મધ્યસ્થતા નોંધાયેલી, યુનિવર્સિટી સબમિશનમાં માર્ક્સ લઈ જવામાં આવ્યા."
    }
   ]
  },
  {
   "id": "faculty-leave",
   "code": "HR-LVE",
   "title": "Faculty Attendance and Leave Record",
   "category": "HR File",
   "chapter": "HR",
   "summary": "Present, absent, on leave — the record the council inspects.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Monthly register",
     "text_hi": "1. मासिक रजिस्टर",
     "text_mr": "1. मासिक रजिस्टर",
     "text_gu": "1. માસિક રજિસ્ટર"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Working days",
      "Present",
      "Leave (type)",
      "Absent without leave",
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
     "text": "2. Approval",
     "text_hi": "2. अनुमोदन",
     "text_mr": "2. मंजुरी",
     "text_gu": "2. મંજૂરી"
    },
    {
     "type": "p",
     "text": "Leave is approved in writing before it is taken, except in an emergency, and the approval is filed with this register.",
     "exemplar": true,
     "text_hi": "आपातकाल को छोड़कर, छुट्टी लेने से पहले लिखित रूप में स्वीकृत की जाती है, और अनुमोदन इस रजिस्टर के साथ फाइल किया जाता है।",
     "text_mr": "आणीबाणी वगळता, रजा घेण्यापूर्वी लेखी मंजुरी दिली जाते आणि मंजुरी या रजिस्टरसोबत फाईल केली जाते.",
     "text_gu": "કટોકટી સિવાય, રજા લેતા પહેલા લેખિતમાં મંજૂર કરવામાં આવે છે, અને આ રજિસ્ટર સાથે મંજૂરી ફાઇલ કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete for the year, leave approvals on file, no unauthorised absence unrecorded.",
     "text_hi": "साक्ष्य: वर्ष के लिए रजिस्टर पूरा, छुट्टी के अनुमोदन फाइल में, कोई अनधिकृत अनुपस्थिति बिना दर्ज किए नहीं।",
     "text_mr": "पुरावा: वर्षासाठी रजिस्टर पूर्ण, रजा मंजुरी फाईलवर, कोणतीही अनधिकृत अनुपस्थिती नोंद न केलेली नाही.",
     "text_gu": "પુરાવા: વર્ષ માટે રજિસ્ટર પૂર્ણ, ફાઇલ પર રજાની મંજૂરીઓ, કોઈ અનધિકૃત ગેરહાજરી નોંધાયા વિના નથી."
    }
   ]
  },
  {
   "id": "ic-surveillance",
   "code": "IPC-SUR",
   "title": "Infection Surveillance Sheet",
   "category": "Register",
   "chapter": "Infection Control",
   "summary": "Monthly infection data by ward, with the action when a rate rises.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Data",
     "text_hi": "1. डेटा",
     "text_mr": "1. डेटा",
     "text_gu": "1. ડેટા"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Ward",
      "Admissions",
      "Catheter days",
      "Catheter infections",
      "Surgical cases",
      "Surgical site infections",
      "Needle stick injuries"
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
     "text": "2. Action",
     "text_hi": "2. कार्रवाई",
     "text_mr": "2. कारवाई",
     "text_gu": "2. પગલાં"
    },
    {
     "type": "table",
     "cols": [
      "Indicator",
      "Rate",
      "Change from last month",
      "Action",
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
     "text": "Evidence: data collected monthly, rates calculated against device days, action recorded where a rate rose.",
     "text_hi": "साक्ष्य: डेटा मासिक रूप से एकत्र किया गया, डिवाइस दिनों के आधार पर दरें गणना की गईं, जहां दर बढ़ी वहां कार्रवाई दर्ज की गई।",
     "text_mr": "पुरावा: डेटा दर महिन्याला गोळा केला, डिव्हाइस दिवसांच्या आधारे दर मोजले, दर वाढल्यास कारवाई नोंदवली.",
     "text_gu": "પુરાવા: દર મહિને ડેટા એકત્રિત કરવામાં આવે છે, ડિવાઇસ દિવસો સામે દરોની ગણતરી કરવામાં આવે છે, જ્યાં દર વધ્યો હોય ત્યાં પગલાં નોંધવામાં આવ્યા છે."
    }
   ]
  },
  {
   "id": "drug-recall",
   "code": "PHR-RCL",
   "title": "Drug Recall and Withdrawal Record",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "When a batch has to come back, who was told, and what was done with it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Recall",
     "text_hi": "1. रिकॉल",
     "text_mr": "1. स्मरण",
     "text_gu": "1. રિકોલ"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Date initiated",
       ""
      ],
      [
       "Item and batch",
       ""
      ],
      [
       "Reason",
       ""
      ],
      [
       "Quantity in stock",
       ""
      ],
      [
       "Quantity issued",
       ""
      ],
      [
       "Initiated by",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Tracing",
     "text_hi": "2. ट्रेसिंग",
     "text_mr": "2. शोध",
     "text_gu": "2. ટ્રેસિંગ"
    },
    {
     "type": "table",
     "cols": [
      "Patient",
      "Hospital no.",
      "Issued on",
      "Informed on",
      "Outcome"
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
     "text": "3. Disposal",
     "text_hi": "3. निपटान",
     "text_mr": "3. विल्हेवाट",
     "text_gu": "3. નિકાલ"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Quantity recovered",
      "Method",
      "Witnessed by"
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
     "text": "Evidence: recall completed within the stated time, every patient traced from the dispensing log, disposal witnessed.",
     "text_hi": "साक्ष्य: बताए गए समय के भीतर रिकॉल पूरा हुआ, डिस्पेंसिंग लॉग से प्रत्येक रोगी का पता लगाया गया, निपटान की गवाही दी गई।",
     "text_mr": "पुरावा: नमूद केलेल्या वेळेत काम पूर्ण झाले, औषध वितरण लॉगवरून प्रत्येक रुग्णाचा शोध घेतला, विल्हेवाट लावताना उपस्थिती.",
     "text_gu": "પુરાવા: જણાવેલ સમયમર્યાદામાં રિકોલ પૂર્ણ, ડિસ્પેન્સિંગ લોગમાંથી દરેક દર્દીને ટ્રેસ કરવામાં આવ્યો, નિકાલ જોવામાં આવ્યો."
    }
   ]
  },
  {
   "id": "photo-consent",
   "code": "CLN-PHO",
   "title": "Consent for Photography and Publication",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "Clinical images are part of care and part of teaching; both need consent.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "Name",
       ""
      ],
      [
       "OPD / IPD number",
       ""
      ],
      [
       "Guardian if a minor",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Purpose",
     "text_hi": "2. उद्देश्य",
     "text_mr": "2. उद्देश",
     "text_gu": "2. હેતુ"
    },
    {
     "type": "table",
     "cols": [
      "Purpose",
      "Consented",
      "Not consented"
     ],
     "rows": [
      [
       "Record in the case file",
       "",
       ""
      ],
      [
       "Teaching within the institution",
       "",
       ""
      ],
      [
       "Publication or conference",
       "",
       ""
      ],
      [
       "Social media or website",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Terms",
     "text_hi": "3. शर्तें",
     "text_mr": "3. अटी",
     "text_gu": "3. શરતો"
    },
    {
     "type": "p",
     "text": "Images are stored with the medical record, are not shared beyond what is ticked above, and consent can be withdrawn in writing at any time.",
     "exemplar": true,
     "text_hi": "छवियों को चिकित्सा रिकॉर्ड के साथ संग्रहीत किया जाता है, ऊपर टिक किए गए से आगे साझा नहीं किया जाता है, और किसी भी समय लिखित रूप में सहमति वापस ली जा सकती है।",
     "text_mr": "प्रतिमा वैद्यकीय नोंदीसह साठवल्या जातात, वर नमूद केलेल्या गोष्टींव्यतिरिक्त त्या कोणाशीही सामायिक केल्या जात नाहीत आणि संमती लेखी स्वरूपात कधीही मागे घेता येते.",
     "text_gu": "છબીઓ મેડિકલ રેકોર્ડ સાથે સંગ્રહિત કરવામાં આવે છે, ઉપર જે ટીક કરેલ છે તેનાથી આગળ શેર કરવામાં આવતી નથી, અને કોઈપણ સમયે લેખિતમાં સંમતિ પાછી ખેંચી શકાય છે."
    },
    {
     "type": "h2",
     "text": "4. Signature",
     "text_hi": "4. हस्ताक्षर",
     "text_mr": "4. स्वाक्षरी",
     "text_gu": "4. સહી"
    },
    {
     "type": "table",
     "cols": [
      "Name",
      "Relation",
      "Signature",
      "Date",
      "Witness"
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
     "text": "Evidence: consent on file for every image kept, purpose recorded, withdrawal honoured and the image removed.",
     "text_hi": "साक्ष्य: रखी गई प्रत्येक छवि के लिए फाइल में सहमति, उद्देश्य दर्ज, वापसी का सम्मान और छवि हटा दी गई।",
     "text_mr": "पुरावा: ठेवलेल्या प्रत्येक प्रतिमेसाठी संमती नोंदवली आहे, उद्देश नोंदवला आहे, संमती मागे घेतल्यास त्याचा आदर केला जातो आणि प्रतिमा काढून टाकली जाते.",
     "text_gu": "પુરાવા: રાખવામાં આવેલી દરેક છબી માટે ફાઇલ પર સંમતિ, હેતુ નોંધાયેલ, પાછી ખેંચવાની વિનંતીનું સન્માન કરવામાં આવ્યું અને છબી દૂર કરવામાં આવી."
    }
   ]
  },
  {
   "id": "nch-checklist",
   "code": "NCH-CHK",
   "title": "NCH Compliance Checklist",
   "category": "Checklist",
   "chapter": "Teaching",
   "summary": "The regulation walked clause by clause, with where the evidence sits.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Institution",
     "text_hi": "1. संस्थान",
     "text_mr": "1. संस्था",
     "text_gu": "1. સંસ્થા"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "College",
       ""
      ],
      [
       "Seats sanctioned",
       ""
      ],
      [
       "Year of establishment",
       ""
      ],
      [
       "Last assessment grade",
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
      "Requirement",
      "Schedule",
      "Complied",
      "Evidence held at",
      "Gap"
     ],
     "rows": [
      [
       "1",
       "Land and built-up area",
       "First",
       "",
       "",
       ""
      ],
      [
       "2",
       "Lecture halls and laboratories",
       "First",
       "",
       "",
       ""
      ],
      [
       "3",
       "Library with the required titles",
       "First",
       "",
       "",
       ""
      ],
      [
       "4",
       "Teaching staff strength",
       "Third",
       "",
       "",
       ""
      ],
      [
       "5",
       "Non-teaching staff strength",
       "Third",
       "",
       "",
       ""
      ],
      [
       "6",
       "Attached hospital beds",
       "Second",
       "",
       "",
       ""
      ],
      [
       "7",
       "Hospital staff and equipment",
       "Second",
       "",
       "",
       ""
      ],
      [
       "8",
       "Biometric attendance",
       "First",
       "",
       "",
       ""
      ],
      [
       "9",
       "Skill laboratory",
       "Second",
       "",
       "",
       ""
      ],
      [
       "10",
       "Emergency equipment",
       "Second",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Relaxations relied upon",
     "text_hi": "3. निर्भर छूट",
     "text_mr": "3. अवलंबून असलेली सवलती",
     "text_gu": "3. આધાર રાખવામાં આવેલી છૂટછાટો"
    },
    {
     "type": "table",
     "cols": [
      "Order",
      "Date",
      "Applies to",
      "Valid for"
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
     "text": "Evidence: checklist current, gaps with a dated plan, relaxation orders on file.",
     "text_hi": "साक्ष्य: चेकलिस्ट वर्तमान, दिनांकित योजना के साथ अंतराल, छूट आदेश फाइल में।",
     "text_mr": "पुरावा: चेकलिस्ट अद्ययावत, तारखांसह योजनेसह त्रुटी, सवलतीच्या आदेशांच्या प्रती फाईलमध्ये.",
     "text_gu": "પુરાવા: ચેકલિસ્ટ વર્તમાન, તારીખવાળી યોજના સાથે અંતર, ફાઇલ પર છૂટછાટના આદેશો."
    }
   ]
  },
  {
   "id": "dept-inventory",
   "code": "NCH-INV",
   "title": "Department Staff and Equipment Inventory",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "What each department must hold, against what it holds.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Staff",
     "text_hi": "1. कर्मचारी",
     "text_mr": "1. कर्मचारी",
     "text_gu": "1. સ્ટાફ"
    },
    {
     "type": "table",
     "cols": [
      "Department",
      "Required (schedule)",
      "Available",
      "Shortfall",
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
     "text": "2. Equipment",
     "text_hi": "2. उपकरण",
     "text_mr": "2. उपकरणे",
     "text_gu": "2. સાધનો"
    },
    {
     "type": "table",
     "cols": [
      "Department",
      "Item",
      "Required",
      "Available",
      "Working",
      "Remark"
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
     "text": "Evidence: inventory reconciled to the schedule, non-working equipment marked and replaced.",
     "text_hi": "साक्ष्य: अनुसूची के साथ इन्वेंट्री मिलान, काम न करने वाले उपकरण चिह्नित और बदले गए।",
     "text_mr": "पुरावा: वेळापत्रकाशी इन्व्हेंटरी जुळवली, काम न करणारी उपकरणे चिन्हांकित करून बदलली.",
     "text_gu": "પુરાવા: શેડ્યૂલ સાથે ઇન્વેન્ટરી મેળ ખાતી, બિનકાર્યક્ષમ સાધનો ચિહ્નિત અને બદલવામાં આવ્યા."
    }
   ]
  },
  {
   "id": "nch-submission",
   "code": "NCH-SUB",
   "title": "Annual Assessment and Rating Submission File",
   "category": "Manual",
   "chapter": "Teaching",
   "summary": "What goes to the board each year, in the order it is asked for.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Index",
     "text_hi": "1. अनुक्रमणिका",
     "text_mr": "1. अनुक्रमणिका",
     "text_gu": "1. અનુક્રમણિકા"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Document",
      "Reference",
      "Attached"
     ],
     "rows": [
      [
       "1",
       "Application form",
       "",
       ""
      ],
      [
       "2",
       "Affiliation certificate",
       "",
       ""
      ],
      [
       "3",
       "Staff list with qualifications",
       "",
       ""
      ],
      [
       "4",
       "Hospital statistics",
       "",
       ""
      ],
      [
       "5",
       "Infrastructure statement",
       "",
       ""
      ],
      [
       "6",
       "Equipment list",
       "",
       ""
      ],
      [
       "7",
       "Fee receipt",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Declarations",
     "text_hi": "2. घोषणाएँ",
     "text_mr": "2. घोषणा",
     "text_gu": "2. ઘોષણાઓ"
    },
    {
     "type": "p",
     "text": "The head of institution certifies that the information submitted is true, and that any change in staff or infrastructure will be reported within the period the regulation allows.",
     "exemplar": true,
     "text_hi": "संस्थान का प्रमुख प्रमाणित करता है कि प्रस्तुत की गई जानकारी सत्य है, और कर्मचारियों या बुनियादी ढांचे में कोई भी बदलाव उस अवधि के भीतर रिपोर्ट किया जाएगा जिसकी विनियमन अनुमति देता है।",
     "text_mr": "संस्थेचा प्रमुख प्रमाणित करतो की सादर केलेली माहिती सत्य आहे, आणि कर्मचारी किंवा पायाभूत सुविधांमधील कोणताही बदल नियमानुसार परवानगी दिलेल्या कालावधीत कळवला जाईल.",
     "text_gu": "સંસ્થાના વડા પ્રમાણિત કરે છે કે સબમિટ કરેલી માહિતી સાચી છે, અને સ્ટાફ અથવા ઇન્ફ્રાસ્ટ્રક્ચરમાં કોઈપણ ફેરફાર નિયમન દ્વારા માન્ય સમયગાળામાં નોંધવામાં આવશે."
    },
    {
     "type": "evidence",
     "text": "Evidence: submission file complete and dated, acknowledgements kept, changes reported in time.",
     "text_hi": "साक्ष्य: सबमिशन फ़ाइल पूरी और दिनांकित, पावती रखी गई, बदलाव समय पर रिपोर्ट किए गए।",
     "text_mr": "पुरावा: सबमिशन फाईल पूर्ण आणि तारखित, पावती जपून ठेवली, बदल वेळेत कळवले.",
     "text_gu": "પુરાવા: સબમિશન ફાઇલ પૂર્ણ અને તારીખવાળી, સ્વીકૃતિઓ રાખવામાં આવી, સમયસર ફેરફારો નોંધાયા."
    }
   ]
  },
  {
   "id": "pg-research",
   "code": "NCH-PGR",
   "title": "Postgraduate Dissertation and Research Record",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Every PG student, their topic, guide and progress.",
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
      "Student",
      "Guide",
      "Topic",
      "Registration date",
      "Protocol approved",
      "Progress",
      "Submitted on"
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
     "text": "2. Ethics",
     "text_hi": "2. नैतिकता",
     "text_mr": "2. नैतिकता",
     "text_gu": "2. નૈતિકતા"
    },
    {
     "type": "p",
     "text": "Every protocol goes to the ethics committee before data collection, and the approval number is recorded here.",
     "exemplar": true,
     "text_hi": "डेटा संग्रह से पहले प्रत्येक प्रोटोकॉल नैतिकता समिति के पास जाता है, और अनुमोदन संख्या यहां दर्ज की जाती है।",
     "text_mr": "डेटा संकलन करण्यापूर्वी प्रत्येक प्रोटोकॉल नैतिकता समितीकडे जातो आणि मंजुरी क्रमांक येथे नोंदवला जातो.",
     "text_gu": "ડેટા સંગ્રહ પહેલાં દરેક પ્રોટોકોલ નૈતિકતા સમિતિ પાસે જાય છે, અને મંજૂરી નંબર અહીં નોંધવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register complete, ethics approval before collection, guides assigned and signed.",
     "text_hi": "साक्ष्य: रजिस्टर पूरा, संग्रह से पहले नैतिकता अनुमोदन, गाइड सौंपे गए और हस्ताक्षरित।",
     "text_mr": "पुरावा: रजिस्टर पूर्ण, संकलनापूर्वी नैतिकतेची मंजुरी, मार्गदर्शक नियुक्त आणि स्वाक्षरी केलेले.",
     "text_gu": "પુરાવા: રજિસ્ટર પૂર્ણ, સંગ્રહ પહેલાં નૈતિકતાની મંજૂરી, માર્ગદર્શિકાઓ સોંપવામાં આવી અને સહી કરેલ."
    }
   ]
  },
  {
   "id": "publications",
   "code": "NCH-PUB",
   "title": "Faculty Publication Record",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "What the faculty published, where, and with what affiliation.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Record",
     "text_hi": "1. रिकॉर्ड",
     "text_mr": "1. रेकॉर्ड",
     "text_gu": "1. રેકોર્ડ"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Faculty",
      "Title",
      "Journal",
      "Year",
      "Indexed",
      "Affiliation shown",
      "Copy filed"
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
     "text": "Evidence: record current, copies filed, affiliation naming the college verified.",
     "text_hi": "साक्ष्य: रिकॉर्ड वर्तमान, प्रतियां फाइल की गईं, कॉलेज का नाम बताने वाला संबद्धता सत्यापित।",
     "text_mr": "पुरावा: नोंद अद्ययावत, प्रती दाखल, महाविद्यालयाचे नाव नमूद करणारे संलग्नक पडताळले.",
     "text_gu": "પુરાવા: રેકોર્ડ વર્તમાન, નકલો ફાઇલ કરેલી, કોલેજનું નામ ધરાવતી જોડાણની ચકાસણી કરેલ."
    }
   ]
  },
  {
   "id": "library",
   "code": "NCH-LIB",
   "title": "Library Record",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Titles, additions, usage and the periodicals actually received.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Stock",
     "text_hi": "1. स्टॉक",
     "text_mr": "1. स्टॉक",
     "text_gu": "1. સ્ટોક"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Titles required",
      "Titles held",
      "Addition this year",
      "Remark"
     ],
     "rows": [
      [
       "Homoeopathy",
       "",
       "",
       "",
       ""
      ],
      [
       "Anatomy and physiology",
       "",
       "",
       "",
       ""
      ],
      [
       "Pathology",
       "",
       "",
       "",
       ""
      ],
      [
       "Journals",
       "",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Usage",
     "text_hi": "2. उपयोग",
     "text_mr": "2. वापर",
     "text_gu": "2. ઉપયોગ"
    },
    {
     "type": "table",
     "cols": [
      "Month",
      "Issues",
      "New members",
      "Lost books",
      "Fine collected"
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
     "text": "Evidence: accession register, issue register, periodicals filed, required titles present.",
     "text_hi": "साक्ष्य: एक्सेशन रजिस्टर, इश्यू रजिस्टर, फाइल किए गए पीरियडिकल्स, आवश्यक शीर्षक मौजूद हैं।",
     "text_mr": "पुरावा: प्रवेश रजिस्टर, वितरण रजिस्टर, नियतकालिके दाखल, आवश्यक शीर्षके उपस्थित.",
     "text_gu": "પુરાવા: એક્સેસન રજિસ્ટર, ઇશ્યૂ રજિસ્ટર, સામયિકો ફાઇલ કરેલા, જરૂરી શીર્ષકો હાજર."
    }
   ]
  },
  {
   "id": "student-leave",
   "code": "NCH-SLV",
   "title": "Student Leave Record",
   "category": "Register",
   "chapter": "Teaching",
   "summary": "Leave taken, approved by whom, and the effect on attendance.",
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
      "Roll number",
      "Name",
      "From",
      "To",
      "Days",
      "Reason",
      "Approved by",
      "Attendance after"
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
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: leave approved in writing, attendance recalculated, shortfall flagged.",
     "text_hi": "साक्ष्य: छुट्टी लिखित रूप में स्वीकृत, उपस्थिति की पुनर्गणना की गई, कमी को चिह्नित किया गया।",
     "text_mr": "पुरावा: रजा लेखी मंजूर, उपस्थितीची पुनर्गणना, कमतरता नोंदवली.",
     "text_gu": "પુરાવા: લેખિતમાં રજા મંજૂર, હાજરીની ફરીથી ગણતરી, અછત નોંધાયેલ."
    }
   ]
  },
  {
   "id": "chronic-case",
   "code": "CLN-CHR",
   "title": "Chronic Disease Case Record",
   "category": "Form",
   "chapter": "Clinical",
   "summary": "The long-form record for a chronic case, kept across visits.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "OPD number",
       ""
      ],
      [
       "Name, age, sex",
       ""
      ],
      [
       "Occupation",
       ""
      ],
      [
       "First visit",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. History",
     "text_hi": "2. इतिहास",
     "text_mr": "2. इतिहास",
     "text_gu": "2. ઇતિહાસ"
    },
    {
     "type": "table",
     "cols": [
      "Category",
      "Detail"
     ],
     "rows": [
      [
       "Chief complaint and duration",
       ""
      ],
      [
       "History of present illness",
       ""
      ],
      [
       "Past history and treatment taken",
       ""
      ],
      [
       "Family history",
       ""
      ],
      [
       "Personal history",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Totality",
     "text_hi": "3. समग्रता",
     "text_mr": "3. समग्रता",
     "text_gu": "3. સંપૂર્ણતા"
    },
    {
     "type": "table",
     "cols": [
      "Mental generals",
      "Physical generals",
      "Particulars"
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
     "text": "4. Analysis",
     "text_hi": "4. विश्लेषण",
     "text_mr": "4. विश्लेषण",
     "text_gu": "4. વિશ્લેષણ"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Constitution",
       ""
      ],
      [
       "Miasm",
       ""
      ],
      [
       "Repertorisation summary",
       ""
      ],
      [
       "Remedy and potency",
       ""
      ],
      [
       "Basis for the choice",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "5. Plan",
     "text_hi": "5. योजना",
     "text_mr": "5. योजना",
     "text_gu": "5. યોજના"
    },
    {
     "type": "table",
     "cols": [
      "Phase",
      "Remedy",
      "Potency",
      "Duration",
      "Review on"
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
     "text": "Evidence: chronic records complete, totality recorded before the prescription, reviews documented.",
     "text_hi": "साक्ष्य: पुराने रिकॉर्ड पूरे हैं, पर्चे से पहले समग्रता दर्ज की गई, समीक्षाओं का दस्तावेजीकरण किया गया।",
     "text_mr": "पुरावा: जुनाट नोंदी पूर्ण, प्रिस्क्रिप्शनपूर्वी समग्रता नोंदवली, पुनरावलोकने दस्तऐवजीकरण.",
     "text_gu": "પુરાવા: ક્રોનિક રેકોર્ડ્સ પૂર્ણ, પ્રિસ્ક્રિપ્શન પહેલાં સંપૂર્ણતા નોંધાયેલ, સમીક્ષાઓ દસ્તાવેજીકૃત."
    }
   ]
  },
  {
   "id": "patient-leaflet",
   "code": "CLN-LFT",
   "title": "Patient Information Leaflet — Using Your Medicine",
   "category": "Letter",
   "chapter": "Clinical",
   "summary": "What the patient takes home, in words they can follow.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Your medicine",
     "text_hi": "1. आपकी दवा",
     "text_mr": "1. तुमचे औषध",
     "text_gu": "1. તમારી દવા"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Remedy",
       ""
      ],
      [
       "Potency",
       ""
      ],
      [
       "How many pills or drops",
       ""
      ],
      [
       "How many times a day",
       ""
      ],
      [
       "For how many days",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. How to take it",
     "text_hi": "2. इसे कैसे लें",
     "text_mr": "2. ते कसे घ्यावे",
     "text_gu": "2. તેને કેવી રીતે લેવી"
    },
    {
     "type": "list",
     "items": [
      "Place the pills under the tongue and let them dissolve.",
      "Do not take them with food, tea or coffee; leave fifteen minutes either side.",
      "Keep the bottle closed and away from strong smells, heat and direct sunlight.",
      "Do not touch the pills with your fingers; tip them into the cap."
     ],
     "exemplar": true,
     "items_hi": [
      "गोलियों को जीभ के नीचे रखें और उन्हें घुलने दें।",
      "इन्हें खाने, चाय या कॉफी के साथ न लें; दोनों तरफ से 15 मिनट का अंतर रखें।",
      "बोतल को बंद रखें और तेज़ गंध, गर्मी और सीधी धूप से दूर रखें।",
      "गोलियों को अपनी उंगलियों से न छुएं; उन्हें ढक्कन में डाल दें।"
     ],
     "items_mr": [
      "गोळ्या जिभेखाली ठेवा आणि त्या विरघळू द्या.",
      "त्या अन्न, चहा किंवा कॉफीसोबत घेऊ नका; १५ मिनिटे आधी आणि नंतर काहीही खाऊ नका.",
      "बाटली बंद ठेवा आणि तीव्र वास, उष्णता आणि थेट सूर्यप्रकाशापासून दूर ठेवा.",
      "गोळ्यांना बोटांनी स्पर्श करू नका; त्या टोपात ओता."
     ],
     "items_gu": [
      "ગોળીઓને જીભ નીચે મૂકો અને તેને ઓગળવા દો.",
      "તેને ખોરાક, ચા અથવા કોફી સાથે ન લો; બંને બાજુ પંદર મિનિટનો સમય રાખો.",
      "બોટલ બંધ રાખો અને તેને તીવ્ર ગંધ, ગરમી અને સીધા સૂર્યપ્રકાશથી દૂર રાખો.",
      "ગોળીઓને તમારી આંગળીઓથી સ્પર્શ કરશો નહીં; તેને કેપમાં નાખો."
     ]
    },
    {
     "type": "h2",
     "text": "3. What to expect",
     "text_hi": "3. क्या उम्मीद करें",
     "text_mr": "3. काय अपेक्षा करावी",
     "text_gu": "3. શું અપેક્ષા રાખવી"
    },
    {
     "type": "p",
     "text": "In the first few days your symptoms may worsen briefly before they improve. This is expected and usually passes. If it is severe, or if you develop something new, contact us.",
     "exemplar": true,
     "text_hi": "शुरुआती कुछ दिनों में आपके लक्षण बेहतर होने से पहले थोड़े समय के लिए बिगड़ सकते हैं। यह सामान्य है और आमतौर पर ठीक हो जाता है। यदि यह गंभीर है, या आपको कोई नई समस्या महसूस होती है, तो हमसे संपर्क करें।",
     "text_mr": "पहिल्या काही दिवसांत तुमची लक्षणे सुधारण्यापूर्वी थोड्या काळासाठी वाढू शकतात. हे अपेक्षित आहे आणि सहसा निघून जाते. जर ते तीव्र असेल, किंवा तुम्हाला काही नवीन लक्षणे दिसली, तर आमच्याशी संपर्क साधा.",
     "text_gu": "પહેલા થોડા દિવસોમાં તમારા લક્ષણો સુધરે તે પહેલાં થોડા સમય માટે વધુ ખરાબ થઈ શકે છે. આ અપેક્ષિત છે અને સામાન્ય રીતે પસાર થઈ જાય છે. જો તે ગંભીર હોય, અથવા જો તમને કંઈક નવું થાય, તો અમારો સંપર્ક કરો."
    },
    {
     "type": "h2",
     "text": "4. When to come back",
     "text_hi": "4. कब वापस आएं",
     "text_mr": "4. कधी परत यावे",
     "text_gu": "4. ક્યારે પાછા આવવું"
    },
    {
     "type": "table",
     "cols": [
      "Situation",
      "What to do"
     ],
     "rows": [
      [
       "Follow-up date",
       ""
      ],
      [
       "Symptoms much worse",
       ""
      ],
      [
       "New symptoms",
       ""
      ],
      [
       "Emergency",
       "Go to the nearest hospital"
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: leaflet given with the medicine, language of the patient, follow-up date filled in.",
     "text_hi": "साक्ष्य: दवा के साथ पर्चा दिया गया, मरीज की भाषा, फॉलो-अप तिथि भरी गई।",
     "text_mr": "पुरावा: औषधासोबत माहितीपत्रक दिले, रुग्णाची भाषा, फॉलो-अप तारीख भरलेली.",
     "text_gu": "પુરાવા: દવા સાથે પત્રક આપવામાં આવ્યું, દર્દીની ભાષા, ફોલો-અપ તારીખ ભરેલી."
    }
   ]
  },
  {
   "id": "discharge-meds",
   "code": "CLN-DMI",
   "title": "Discharge Medication Instructions",
   "category": "Letter",
   "chapter": "Clinical",
   "summary": "The medicine list the patient leaves with, in plain language.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Patient",
     "text_hi": "1. मरीज़",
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
       "Name",
       ""
      ],
      [
       "IPD number",
       ""
      ],
      [
       "Discharge date",
       ""
      ],
      [
       "Consultant",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Medicines",
     "text_hi": "2. दवाएं",
     "text_mr": "2. औषधे",
     "text_gu": "2. દવાઓ"
    },
    {
     "type": "table",
     "cols": [
      "Medicine",
      "Potency / dose",
      "When",
      "How long",
      "Notes"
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
     "text": "3. Instructions",
     "text_hi": "3. निर्देश",
     "text_mr": "3. सूचना",
     "text_gu": "3. સૂચનાઓ"
    },
    {
     "type": "list",
     "items": [
      "Take the medicine at the times written above.",
      "Do not stop early because you feel better.",
      "Bring this sheet and your case file to the follow-up.",
      "If you cannot get the medicine, contact the pharmacy before stopping."
     ],
     "exemplar": true,
     "items_hi": [
      "ऊपर लिखे समय पर दवा लें।",
      "बेहतर महसूस होने पर भी इसे बीच में न छोड़ें।",
      "फॉलो-अप के लिए इस शीट और अपनी केस फाइल को साथ लाएं।",
      "यदि आपको दवा नहीं मिल पाती है, तो इसे छोड़ने से पहले फार्मेसी से संपर्क करें।"
     ],
     "items_mr": [
      "वरील वेळेनुसार औषध घ्या.",
      "तुम्हाला बरे वाटत असल्यामुळे लवकर थांबवू नका.",
      "फॉलो-अपसाठी ही चिठ्ठी आणि तुमची केस फाईल सोबत आणा.",
      "जर तुम्हाला औषध मिळत नसेल, तर थांबवण्यापूर्वी फार्मसीशी संपर्क साधा."
     ],
     "items_gu": [
      "ઉપર લખેલા સમયે દવા લો.",
      "તમને સારું લાગે છે તેથી વહેલા બંધ કરશો નહીં.",
      "ફોલો-અપમાં આ શીટ અને તમારી કેસ ફાઇલ લાવો.",
      "જો તમને દવા ન મળે, તો બંધ કરતા પહેલા ફાર્મસીનો સંપર્ક કરો."
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: instructions given in writing at discharge, patient able to repeat the schedule.",
     "text_hi": "साक्ष्य: छुट्टी के समय लिखित निर्देश दिए गए, मरीज शेड्यूल को दोहराने में सक्षम है।",
     "text_mr": "पुरावा: डिस्चार्जच्या वेळी लेखी सूचना दिल्या, रुग्ण वेळापत्रक पुन्हा सांगू शकतो.",
     "text_gu": "પુરાવા: ડિસ્ચાર્જ વખતે લેખિતમાં સૂચનાઓ આપવામાં આવી, દર્દી શેડ્યૂલનું પુનરાવર્તન કરવામાં સક્ષમ."
    }
   ]
  },
  {
   "id": "referral-reply",
   "code": "CLN-RRL",
   "title": "Reply to a Referring Practitioner",
   "category": "Letter",
   "chapter": "Clinical",
   "summary": "The written opinion the referring doctor is owed.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Reference",
     "text_hi": "1. संदर्भ",
     "text_mr": "1. संदर्भ",
     "text_gu": "1. સંદર્ભ"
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
       "Referred by",
       ""
      ],
      [
       "Date received",
       ""
      ],
      [
       "Date of reply",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Opinion",
     "text_hi": "2. राय",
     "text_mr": "2. मत",
     "text_gu": "2. અભિપ્રાય"
    },
    {
     "type": "p",
     "text": "Dear Doctor,\n\nThank you for referring this patient, whom we saw on [date].\n\nFindings: [assessment].\n\nTreatment given: [remedy, potency, plan].\n\nOur advice to the patient: [follow-up, investigations].\n\nWe have asked them to return to you for continued care / we will continue to follow them up and will write again.\n\nWith regards,\n{treating_practitioner}",
     "exemplar": true,
     "text_hi": "प्रिय डॉक्टर, इस मरीज को रेफर करने के लिए धन्यवाद, जिसे हमने [date] को देखा था। निष्कर्ष: [assessment]। दिया गया उपचार: [remedy, potency, plan]। मरीज को हमारी सलाह: [follow-up, investigations]। हमने उनसे निरंतर देखभाल के लिए आपके पास लौटने के लिए कहा है / हम उनका फॉलो-अप करना जारी रखेंगे और फिर से लिखेंगे। सादर, {treating_practitioner}",
     "text_mr": "प्रिय डॉक्टर, या रुग्णाचा संदर्भ दिल्याबद्दल धन्यवाद, ज्यांना आम्ही [date] रोजी पाहिले. निष्कर्ष: [assessment]. दिलेले उपचार: [remedy, potency, plan]. रुग्णाला आमचा सल्ला: [follow-up, investigations]. आम्ही त्यांना पुढील काळजीसाठी तुमच्याकडे परत येण्यास सांगितले आहे / आम्ही त्यांचे फॉलो-अप सुरू ठेवू आणि पुन्हा लिहू. सस्नेह, {treating_practitioner}",
     "text_gu": "પ્રિય ડૉક્ટર, આ દર્દીને રેફર કરવા બદલ આભાર, જેને અમે [તારીખ] ના રોજ જોયા હતા. તારણો: [મૂલ્યાંકન]. આપવામાં આવેલી સારવાર: [ઉપાય, શક્તિ, યોજના]. દર્દીને અમારી સલાહ: [ફોલો-અપ, તપાસ]. અમે તેમને સતત સંભાળ માટે તમારી પાસે પાછા આવવા કહ્યું છે / અમે તેમનું ફોલો-અપ કરવાનું ચાલુ રાખીશું અને ફરીથી લખીશું. શુભેચ્છા, {treating_practitioner}"
    },
    {
     "type": "h2",
     "text": "3. Enclosure",
     "text_hi": "3. संलग्नक",
     "text_mr": "3. जोडपत्रे",
     "text_gu": "3. જોડાણ"
    },
    {
     "type": "table",
     "cols": [
      "Item",
      "Attached"
     ],
     "rows": [
      [
       "Discharge summary or case note",
       ""
      ],
      [
       "Investigation reports",
       ""
      ]
     ]
    },
    {
     "type": "evidence",
     "text": "Evidence: replies sent where an opinion was requested, copy filed with the record.",
     "text_hi": "साक्ष्य: जहां राय मांगी गई थी वहां उत्तर भेजे गए, रिकॉर्ड के साथ कॉपी फाइल की गई।",
     "text_mr": "पुरावा: जिथे मत मागवले होते तिथे उत्तरे पाठवली, प्रती नोंदीसह दाखल.",
     "text_gu": "પુરાવા: જ્યાં અભિપ્રાયની વિનંતી કરવામાં આવી હોય ત્યાં જવાબો મોકલવામાં આવ્યા, રેકોર્ડ સાથે નકલ ફાઇલ કરવામાં આવી."
    }
   ]
  },
  {
   "id": "prescription-audit",
   "code": "PHR-AUD",
   "title": "Prescription Audit Format",
   "category": "Audit Tool",
   "chapter": "Pharmacy",
   "summary": "A sample of prescriptions scored against the rules.",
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
      "Prescriptions sampled",
      "Auditor"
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
     "type": "h2",
     "text": "2. Criteria",
     "text_hi": "2. मानदंड",
     "text_mr": "2. निकष",
     "text_gu": "2. માપદંડ"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Criterion",
      "Met",
      "Not met",
      "Remark"
     ],
     "rows": [
      [
       "1",
       "Patient identification on the prescription",
       "",
       "",
       ""
      ],
      [
       "2",
       "Date and signature",
       "",
       "",
       ""
      ],
      [
       "3",
       "Remedy and potency legible",
       "",
       "",
       ""
      ],
      [
       "4",
       "Dose and repetition stated",
       "",
       "",
       ""
      ],
      [
       "5",
       "No prohibited abbreviations",
       "",
       "",
       ""
      ],
      [
       "6",
       "Follow-up date given",
       "",
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Action",
     "text_hi": "3. कार्रवाई",
     "text_mr": "3. कृती",
     "text_gu": "3. પગલાં"
    },
    {
     "type": "p",
     "text": "Record the compliance percentage, the commonest failure and the feedback given to the prescribers.",
     "exemplar": true,
     "text_hi": "अनुपालन प्रतिशत, सबसे आम विफलता और प्रिस्क्राइबर्स को दिए गए फीडबैक को रिकॉर्ड करें।",
     "text_mr": "अनुपालनाची टक्केवारी, सर्वात सामान्य अपयश आणि प्रिस्क्राइबर्सना दिलेला अभिप्राय नोंदवा.",
     "text_gu": "પાલન ટકાવારી, સૌથી સામાન્ય નિષ્ફળતા અને પ્રિસ્ક્રાઇબર્સને આપવામાં આવેલ પ્રતિસાદ નોંધો."
    },
    {
     "type": "evidence",
     "text": "Evidence: audits at the stated frequency, results shared with prescribers, compliance trending up.",
     "text_hi": "साक्ष्य: बताई गई आवृत्ति पर ऑडिट, प्रिस्क्राइबर्स के साथ परिणाम साझा किए गए, अनुपालन बढ़ रहा है।",
     "text_mr": "पुरावा: नमूद केलेल्या वारंवारतेनुसार ऑडिट, प्रिस्क्राइबर्ससोबत निकाल सामायिक केले, अनुपालन वाढत आहे.",
     "text_gu": "પુરાવા: જણાવેલ આવર્તન પર ઓડિટ, પ્રિસ્ક્રાઇબર્સ સાથે પરિણામો શેર કરવામાં આવ્યા, પાલનનો ટ્રેન્ડ ઉપર છે."
    }
   ]
  },
  {
   "id": "narcotic-register",
   "code": "PHR-NAR",
   "title": "Narcotic and Controlled Drug Register",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "Double-locked stock, counted and signed for.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Stock",
     "text_hi": "1. स्टॉक",
     "text_mr": "1. स्टॉक",
     "text_gu": "1. સ્ટોક"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Drug",
      "Strength",
      "Opening balance",
      "Received",
      "Issued",
      "Closing balance",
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
     "text": "2. Issue",
     "text_hi": "2. मुद्दा",
     "text_mr": "2. मुद्दा",
     "text_gu": "2. મુદ્દો"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Patient",
      "Hospital no.",
      "Prescriber",
      "Quantity",
      "Balance",
      "Issued by",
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
       "",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "3. Control",
     "text_hi": "3. नियंत्रण",
     "text_mr": "3. नियंत्रण",
     "text_gu": "3. નિયંત્રણ"
    },
    {
     "type": "p",
     "text": "The cupboard is opened only in the presence of two authorised persons, and the balance is verified at every shift change.",
     "exemplar": true,
     "text_hi": "अलमारी केवल दो अधिकृत व्यक्तियों की उपस्थिति में खोली जाती है, और हर शिफ्ट बदलने पर बैलेंस की जांच की जाती है।",
     "text_mr": "कपाट फक्त दोन अधिकृत व्यक्तींच्या उपस्थितीत उघडले जाते आणि प्रत्येक शिफ्ट बदलताना शिल्लक पडताळली जाते.",
     "text_gu": "કબાટ માત્ર બે અધિકૃત વ્યક્તિઓની હાજરીમાં ખોલવામાં આવે છે, અને દરેક શિફ્ટ ફેરફાર વખતે બેલેન્સ ચકાસવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: register balanced daily, two signatures on every entry, stock matches the register on inspection.",
     "text_hi": "साक्ष्य: रजिस्टर दैनिक रूप से संतुलित, हर प्रविष्टि पर दो हस्ताक्षर, निरीक्षण पर स्टॉक रजिस्टर से मेल खाता है।",
     "text_mr": "पुरावा: रजिस्टर दररोज संतुलित, प्रत्येक नोंदणीवर दोन स्वाक्षऱ्या, तपासणीत स्टॉक रजिस्टरशी जुळतो.",
     "text_gu": "પુરાવા: દરરોજ રજિસ્ટર સંતુલિત, દરેક એન્ટ્રી પર બે સહીઓ, નિરીક્ષણ પર સ્ટોક રજિસ્ટર સાથે મેળ ખાય છે."
    }
   ]
  },
  {
   "id": "temp-log",
   "code": "PHR-TMP",
   "title": "Temperature and Humidity Log",
   "category": "Register",
   "chapter": "Pharmacy",
   "summary": "The daily reading that keeps the stock usable.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Log",
     "text_hi": "1. लॉग",
     "text_mr": "1. लॉग",
     "text_gu": "1. લોગ"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Time",
      "Room temperature (°C)",
      "Humidity (%)",
      "Within range",
      "Action if not",
      "Recorded by"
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
     "text": "2. Range",
     "text_hi": "2. रेंज",
     "text_mr": "2. श्रेणी",
     "text_gu": "2. શ્રેણી"
    },
    {
     "type": "table",
     "cols": [
      "Store",
      "Temperature range",
      "Humidity range",
      "Source of the range"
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
     "text": "Evidence: log complete for the period, out-of-range readings with the action taken.",
     "text_hi": "साक्ष्य: अवधि के लिए लॉग पूरा, की गई कार्रवाई के साथ रेंज से बाहर की रीडिंग।",
     "text_mr": "पुरावा: कालावधीसाठी लॉग पूर्ण, कृती घेतलेल्या श्रेणीबाहेरील वाचन.",
     "text_gu": "પુરાવા: સમયગાળા માટે લોગ પૂર્ણ, લીધેલા પગલાં સાથે શ્રેણીની બહારના રીડિંગ્સ."
    }
   ]
  },
  {
   "id": "wound-care",
   "code": "NUR-WND",
   "title": "Wound Care Record",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "The wound described the same way every time, so change can be seen.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Wound",
     "text_hi": "1. घाव",
     "text_mr": "1. जखम",
     "text_gu": "1. ઘા"
    },
    {
     "type": "table",
     "cols": [
      "Field",
      "Entry"
     ],
     "rows": [
      [
       "Site",
       ""
      ],
      [
       "Type",
       ""
      ],
      [
       "Size (cm)",
       ""
      ],
      [
       "Depth",
       ""
      ],
      [
       "Discharge",
       ""
      ],
      [
       "Odour",
       ""
      ],
      [
       "Surrounding skin",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Care",
     "text_hi": "2. देखभाल",
     "text_mr": "2. काळजी",
     "text_gu": "2. સંભાળ"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Dressing used",
      "Cleaning agent",
      "Done by",
      "Patient tolerance"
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
     "text": "3. Progress",
     "text_hi": "3. प्रगति",
     "text_mr": "3. प्रगती",
     "text_gu": "3. પ્રગતિ"
    },
    {
     "type": "p",
     "text": "Record whether the wound is improving, static or deteriorating, with the measurement that shows it.",
     "exemplar": true,
     "text_hi": "रिकॉर्ड करें कि घाव में सुधार हो रहा है, स्थिर है या बिगड़ रहा है, साथ ही वह माप भी जो इसे दर्शाता है।",
     "text_mr": "जखम बरी होत आहे, स्थिर आहे की बिघडत आहे ते नोंदवा, ते दर्शवणारे मोजमाप.",
     "text_gu": "ઘા સુધરી રહ્યો છે, સ્થિર છે કે બગડી રહ્યો છે તે નોંધો, તેને દર્શાવતા માપ સાથે."
    },
    {
     "type": "evidence",
     "text": "Evidence: measurements recorded at each dressing, progress stated, deterioration escalated.",
     "text_hi": "साक्ष्य: हर ड्रेसिंग पर माप दर्ज, प्रगति बताई गई, गिरावट को बढ़ाया गया।",
     "text_mr": "पुरावा: प्रत्येक ड्रेसिंगला मोजमाप नोंदवले, प्रगती सांगितली, बिघडल्यास वाढवले.",
     "text_gu": "પુરાવા: દરેક ડ્રેસિંગ વખતે માપ નોંધવામાં આવ્યું, પ્રગતિ જણાવવામાં આવી, બગાડની જાણ કરવામાં આવી."
    }
   ]
  },
  {
   "id": "catheter-care",
   "code": "NUR-CAT",
   "title": "Catheter and Device Care Record",
   "category": "Form",
   "chapter": "Nursing",
   "summary": "Insertion, daily check and the reason it is still there.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Insertion",
     "text_hi": "1. डालना",
     "text_mr": "1. घालणे",
     "text_gu": "1. દાખલ કરવું"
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
       "Type and size",
       ""
      ],
      [
       "Inserted by",
       ""
      ],
      [
       "Indication",
       ""
      ],
      [
       "Consent",
       ""
      ]
     ]
    },
    {
     "type": "h2",
     "text": "2. Daily check",
     "text_hi": "2. दैनिक जांच",
     "text_mr": "2. दैनंदिन तपासणी",
     "text_gu": "2. દૈનિક તપાસ"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Site condition",
      "Urine character",
      "Bag below bladder",
      "Still needed",
      "Nurse"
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
     "text": "3. Removal",
     "text_hi": "3. निकालना",
     "text_mr": "3. काढणे",
     "text_gu": "3. દૂર કરવું"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Reason",
      "Post-removal check",
      "By"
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
     "text": "Evidence: indication recorded, daily checks signed, device removed as soon as it is not needed.",
     "text_hi": "साक्ष्य: संकेत दर्ज, दैनिक जांच पर हस्ताक्षर, जरूरत न रहने पर डिवाइस को तुरंत निकाल दिया गया।",
     "text_mr": "पुरावा: संकेत नोंदवला, दैनंदिन तपासणीवर स्वाक्षरी, गरज नसताना उपकरण त्वरित काढले.",
     "text_gu": "પુરાવા: સંકેત નોંધાયેલ, દૈનિક તપાસ પર સહી, જરૂર ન હોય કે તરત જ ઉપકરણ દૂર કરવામાં આવ્યું."
    }
   ]
  },
  {
   "id": "mortality-review",
   "code": "QS-MOR",
   "title": "Mortality Review Minutes",
   "category": "Committee Record",
   "chapter": "Quality",
   "summary": "Every death reviewed, with what was avoidable and what changes.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Deaths reviewed",
     "text_hi": "1. मौतों की समीक्षा",
     "text_mr": "1. मृत्यूंचे पुनरावलोकन",
     "text_gu": "1. મૃત્યુની સમીક્ષા"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "IPD no.",
      "Date",
      "Diagnosis",
      "Reviewed on",
      "Avoidable",
      "Action"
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
     "text": "2. Discussion",
     "text_hi": "2. चर्चा",
     "text_mr": "2. चर्चा",
     "text_gu": "2. ચર્ચા"
    },
    {
     "type": "table",
     "cols": [
      "Case",
      "Issue identified",
      "Change agreed",
      "Owner",
      "Target"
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
     "text": "Evidence: every death reviewed within the stated time, avoidability recorded, changes tracked.",
     "text_hi": "साक्ष्य: हर मृत्यु की बताए गए समय के भीतर समीक्षा की गई, टाले जा सकने की स्थिति दर्ज, बदलावों को ट्रैक किया गया।",
     "text_mr": "पुरावा: प्रत्येक मृत्यू नमूद केलेल्या वेळेत पुनरावलोकन, टाळता येण्याजोगे नोंदवले, बदल ट्रॅक केले.",
     "text_gu": "પુરાવા: જણાવેલ સમયમર્યાદામાં દરેક મૃત્યુની સમીક્ષા, ટાળી શકાય તેવી નોંધ, ફેરફારો ટ્રેક કરેલ."
    }
   ]
  },
  {
   "id": "audit-plan",
   "code": "QS-APL",
   "title": "Clinical Audit Plan",
   "category": "Policy",
   "chapter": "Quality",
   "summary": "What will be audited this year, against which criteria.",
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
      "Quarter",
      "Topic",
      "Criteria source",
      "Sample",
      "Auditor",
      "Re-audit"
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
     "text": "2. How topics are chosen",
     "text_hi": "2. विषय कैसे चुने जाते हैं",
     "text_mr": "2. विषय कसे निवडले जातात",
     "text_gu": "2. વિષયો કેવી રીતે પસંદ કરવામાં આવે છે"
    },
    {
     "type": "p",
     "text": "Topics come from the indicators that are missing target, from incidents, and from the standards the institution is assessed against.",
     "exemplar": true,
     "text_hi": "विषय उन संकेतकों से आते हैं जो लक्ष्य से चूक रहे हैं, घटनाओं से, और उन मानकों से जिनसे संस्थान का आकलन किया जाता है।",
     "text_mr": "लक्ष्य चुकवणाऱ्या निर्देशकांमधून, घटनांमधून आणि संस्थेचे मूल्यमापन ज्या मानकांनुसार केले जाते त्यातून विषय येतात.",
     "text_gu": "વિષયો લક્ષ્ય ચૂકી ગયેલા સૂચકાંકોમાંથી, ઘટનાઓમાંથી અને સંસ્થાનું મૂલ્યાંકન કરવામાં આવતા ધોરણોમાંથી આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: plan approved, audits held as planned, at least one re-audit showing improvement.",
     "text_hi": "साक्ष्य: योजना स्वीकृत, योजना के अनुसार ऑडिट आयोजित, कम से कम एक पुन: ऑडिट में सुधार दिखा।",
     "text_mr": "पुरावा: योजना मंजूर, नियोजित ऑडिट आयोजित, किमान एका पुनरऑडिटमध्ये सुधारणा दिसून येते.",
     "text_gu": "પુરાવા: યોજના મંજૂર, આયોજન મુજબ ઓડિટ યોજાયા, ઓછામાં ઓછું એક પુનઃ-ઓડિટ સુધારો દર્શાવે છે."
    }
   ]
  },
  {
   "id": "statutory-calendar",
   "code": "GOV-STA",
   "title": "Statutory Return Calendar",
   "category": "Policy",
   "chapter": "Governance",
   "summary": "Every return, its due date, and who files it.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Calendar",
     "text_hi": "1. कैलेंडर",
     "text_mr": "1. कॅलेंडर",
     "text_gu": "1. કેલેન્ડર"
    },
    {
     "type": "table",
     "cols": [
      "Return",
      "Authority",
      "Due",
      "Owner",
      "Filed on",
      "Acknowledgement"
     ],
     "rows": [
      [
       "Clinical Establishments renewal",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "Biomedical waste annual report",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "Fire NOC renewal",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "NCH annual submission",
       "",
       "",
       "",
       "",
       ""
      ],
      [
       "Income tax and GST",
       "",
       "",
       "",
       "",
       ""
      ],
      [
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
     "type": "evidence",
     "text": "Evidence: calendar current, every return filed on time with the acknowledgement kept.",
     "text_hi": "साक्ष्य: कैलेंडर वर्तमान, हर रिटर्न समय पर फाइल किया गया और पावती रखी गई।",
     "text_mr": "पुरावा: कॅलेंडर अद्ययावत, पावती जपून ठेवून प्रत्येक परतावा वेळेत दाखल.",
     "text_gu": "પુરાવા: કેલેન્ડર વર્તમાન, સ્વીકૃતિ સાથે સમયસર ફાઇલ કરેલ દરેક રિટર્ન."
    }
   ]
  },
  {
   "id": "distribution-list",
   "code": "GOV-DST",
   "title": "Controlled Document Distribution List",
   "category": "Register",
   "chapter": "Governance",
   "summary": "Who holds a copy of each controlled document, and which version.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Distribution",
     "text_hi": "1. वितरण",
     "text_mr": "1. वितरण",
     "text_gu": "1. વિતરણ"
    },
    {
     "type": "table",
     "cols": [
      "Document ID",
      "Version",
      "Issued to",
      "Department",
      "Copy number",
      "Issued on",
      "Returned on"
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
     "text": "2. Withdrawal",
     "text_hi": "2. वापसी",
     "text_mr": "2. माघार",
     "text_gu": "2. પાછી ખેંચવી"
    },
    {
     "type": "p",
     "text": "When a version is superseded, every copy on this list is collected and replaced, and the return is recorded.",
     "exemplar": true,
     "text_hi": "जब किसी संस्करण को प्रतिस्थापित किया जाता है, तो इस सूची पर मौजूद हर कॉपी को एकत्र किया जाता है और बदल दिया जाता है, और वापसी दर्ज की जाती है।",
     "text_mr": "जेव्हा एखादे आवृत्ती बदलले जाते, तेव्हा या यादीतील प्रत्येक प्रत गोळा केली जाते आणि बदलली जाते आणि परतावा नोंदवला जातो.",
     "text_gu": "જ્યારે કોઈ આવૃત્તિ બદલવામાં આવે છે, ત્યારે આ સૂચિ પરની દરેક નકલ એકત્રિત કરવામાં આવે છે અને બદલવામાં આવે છે, અને રિટર્ન નોંધવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: distribution list matches the copies in circulation, superseded copies collected.",
     "text_hi": "साक्ष्य: वितरण सूची चलन में मौजूद प्रतियों से मेल खाती है, प्रतिस्थापित प्रतियों को एकत्र किया गया।",
     "text_mr": "पुरावा: वितरण यादी चलनात असलेल्या प्रतींशी जुळते, बदललेल्या प्रती गोळा केल्या.",
     "text_gu": "પુરાવા: વિતરણ સૂચિ ચલણમાં રહેલી નકલો સાથે મેળ ખાય છે, બદલાયેલી નકલો એકત્રિત કરવામાં આવી."
    }
   ]
  },
  {
   "id": "obsolete-archive",
   "code": "GOV-OBS",
   "title": "Obsolete Document Archive Register",
   "category": "Register",
   "chapter": "Governance",
   "summary": "Superseded documents kept for reference, and why they are kept.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Archive",
     "text_hi": "1. आर्काइव",
     "text_mr": "1. संग्रह",
     "text_gu": "1. આર્કાઇવ"
    },
    {
     "type": "table",
     "cols": [
      "Document ID",
      "Version",
      "Superseded on",
      "Superseded by",
      "Reason kept",
      "Location",
      "Destroyed on"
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
     "text": "Evidence: archive register complete, superseded copies marked, destruction authorised and witnessed.",
     "text_hi": "साक्ष्य: आर्काइव रजिस्टर पूरा, प्रतिस्थापित प्रतियों पर निशान, विनाश अधिकृत और गवाह।",
     "text_mr": "पुरावा: संग्रह रजिस्टर पूर्ण, बदललेल्या प्रती चिन्हांकित, विनाश अधिकृत आणि साक्षीदार.",
     "text_gu": "પુરાવા: આર્કાઇવ રજિસ્ટર પૂર્ણ, બદલાયેલી નકલો ચિહ્નિત, વિનાશ અધિકૃત અને જોવામાં આવ્યો."
    }
   ]
  },
  {
   "id": "training-needs",
   "code": "TRN-NED",
   "title": "Training Needs Analysis",
   "category": "Policy",
   "chapter": "Training",
   "summary": "Where the gaps are, before the calendar is written.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Sources",
     "text_hi": "1. स्रोत",
     "text_mr": "1. स्रोत",
     "text_gu": "1. સ્ત્રોતો"
    },
    {
     "type": "list",
     "items": [
      "Incidents and their root causes.",
      "Audit findings.",
      "Appraisal outcomes.",
      "New staff and new equipment.",
      "Changes in the standards or the law."
     ],
     "exemplar": true,
     "items_hi": [
      "घटनाएं और उनके मूल कारण।",
      "ऑडिट निष्कर्ष।",
      "मूल्यांकन परिणाम।",
      "नया स्टाफ और नया उपकरण।",
      "मानकों या कानून में बदलाव।"
     ],
     "items_mr": [
      "घटना आणि त्यांची मूळ कारणे.",
      "ऑडिट निष्कर्ष.",
      "मूल्यांकन परिणाम.",
      "नवीन कर्मचारी आणि नवीन उपकरणे.",
      "मानके किंवा कायद्यातील बदल."
     ],
     "items_gu": [
      "ઘટનાઓ અને તેના મૂળ કારણો.",
      "ઓડિટ તારણો.",
      "મૂલ્યાંકન પરિણામો.",
      "નવો સ્ટાફ અને નવા સાધનો.",
      "ધોરણો અથવા કાયદામાં ફેરફારો."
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
     "type": "table",
     "cols": [
      "Need",
      "Source",
      "Who",
      "Priority",
      "Planned action"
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
     "text": "Evidence: analysis recorded before the calendar, needs traced to sources, priority justified.",
     "text_hi": "साक्ष्य: कैलेंडर से पहले विश्लेषण दर्ज, जरूरतों को स्रोतों तक ट्रेस किया गया, प्राथमिकता उचित।",
     "text_mr": "पुरावा: कॅलेंडरपूर्वी विश्लेषण नोंदवले, गरजा स्रोतांपर्यंत शोधल्या, प्राधान्य न्याय्य.",
     "text_gu": "પુરાવા: કેલેન્ડર પહેલાં વિશ્લેષણ નોંધાયેલ, જરૂરિયાતો સ્ત્રોતો સુધી ટ્રેસ કરેલ, પ્રાથમિકતા વાજબી."
    }
   ]
  },
  {
   "id": "immunisation",
   "code": "HR-IMM",
   "title": "Staff Immunisation Record",
   "category": "HR File",
   "chapter": "HR",
   "summary": "Who is protected against what, and when the next dose is due.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Record",
     "text_hi": "1. रिकॉर्ड",
     "text_mr": "1. रेकॉर्ड",
     "text_gu": "1. રેકોર્ડ"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Name",
      "Designation",
      "Hepatitis B (dates)",
      "Tetanus (date)",
      "Other",
      "Next due",
      "Remark"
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
     "text": "2. Post-exposure",
     "text_hi": "2. एक्सपोज़र के बाद",
     "text_mr": "2. संपर्का नंतर",
     "text_gu": "2. એક્સપોઝર પછી"
    },
    {
     "type": "p",
     "text": "A staff member exposed to blood or body fluid is offered post-exposure prophylaxis within the stated time and followed up until closed.",
     "exemplar": true,
     "text_hi": "रक्त या शरीर के तरल पदार्थ के संपर्क में आने वाले स्टाफ सदस्य को बताए गए समय के भीतर पोस्ट-एक्सपोज़र प्रोफिलैक्सिस की पेशकश की जाती है और बंद होने तक फॉलो-अप किया जाता है।",
     "text_mr": "रक्त किंवा शरीरातील द्रवाच्या संपर्कात आलेल्या कर्मचाऱ्याला नमूद केलेल्या वेळेत पोस्ट-एक्सपोजर प्रोफिलॅक्सिस दिले जाते आणि बंद होईपर्यंत फॉलो-अप केले जाते.",
     "text_gu": "લોહી અથવા શરીરના પ્રવાહીના સંપર્કમાં આવેલ સ્ટાફ સભ્યને જણાવેલ સમયમર્યાદામાં એક્સપોઝર પછીની નિવારક સારવાર આપવામાં આવે છે અને બંધ થાય ત્યાં સુધી ફોલો-અપ કરવામાં આવે છે."
    },
    {
     "type": "evidence",
     "text": "Evidence: record complete for clinical staff, boosters current, post-exposure follow-up documented.",
     "text_hi": "साक्ष्य: क्लिनिकल स्टाफ के लिए रिकॉर्ड पूरा, बूस्टर वर्तमान, पोस्ट-एक्सपोज़र फॉलो-अप प्रलेखित।",
     "text_mr": "पुरावा: क्लिनिकल कर्मचाऱ्यांसाठी नोंद पूर्ण, बूस्टर अद्ययावत, पोस्ट-एक्सपोजर फॉलो-अप दस्तऐवजीकरण.",
     "text_gu": "પુરાવા: ક્લિનિકલ સ્ટાફ માટે રેકોર્ડ પૂર્ણ, બૂસ્ટર વર્તમાન, એક્સપોઝર પછીના ફોલો-અપ દસ્તાવેજીકૃત."
    }
   ]
  },
  {
   "id": "equipment-inventory",
   "code": "FMS-INV",
   "title": "Equipment Inventory",
   "category": "Register",
   "chapter": "Facility",
   "summary": "Every device the hospital owns, where it is and whether it works.",
   "blocks": [
    {
     "type": "h2",
     "text": "1. Inventory",
     "text_hi": "1. इन्वेंट्री",
     "text_mr": "1. इन्व्हेंटरी",
     "text_gu": "1. ઇન્વેન્ટરી"
    },
    {
     "type": "table",
     "cols": [
      "Sr.",
      "Equipment",
      "Make and model",
      "Asset no.",
      "Location",
      "Purchased on",
      "Warranty to",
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
     "text": "2. Disposal",
     "text_hi": "2. निपटान",
     "text_mr": "2. विल्हेवाट",
     "text_gu": "2. નિકાલ"
    },
    {
     "type": "table",
     "cols": [
      "Date",
      "Equipment",
      "Reason",
      "Method",
      "Authorised by"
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
     "text": "Evidence: inventory matches the ward round, nothing in use that is condemned, disposal authorised.",
     "text_hi": "साक्ष्य: इन्वेंट्री वार्ड राउंड से मेल खाती है, उपयोग में ऐसा कुछ नहीं है जिसे निंदनीय माना गया हो, निपटान अधिकृत।",
     "text_mr": "पुरावा: इन्व्हेंटरी वॉर्ड राउंडशी जुळते, वापरात असलेली कोणतीही निरुपयोगी वस्तू नाही, विल्हेवाट अधिकृत.",
     "text_gu": "પુરાવા: ઇન્વેન્ટરી વોર્ડ રાઉન્ડ સાથે મેળ ખાય છે, નિંદિત હોય તેવું કંઈ ઉપયોગમાં નથી, નિકાલ અધિકૃત."
    }
   ]
  }
 ],
 "publisher": "National Commission for Homoeopathy",
 "document": "Minimum Essential Standards for Homoeopathic Colleges and Attached Hospitals, Regulations 2024",
 "checked": "November 2026"
};
  if (typeof module !== "undefined" && module.exports) module.exports = PACK;
  if (root) { root.ABHILEKH_PACK = PACK; root.ABHILEKH_PACKS = (root.ABHILEKH_PACKS || []).concat([PACK]); }
})(typeof self !== "undefined" ? self : null);
