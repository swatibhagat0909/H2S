# डेटा और जिम्मेदार उपयोग रूपरेखा

यह प्रारंभिक रूपरेखा है; वास्तविक data access, legal basis, retention और hosting व्यवस्था संबंधित विभाग की स्वीकृति तथा लागू नियमों के अनुसार तय होगी।

## न्यूनतम आवश्यक डेटा

| फ़ील्ड | उपयोग | प्रस्तावित सावधानी |
|---|---|---|
| De-identified complaint text | विषय और recurring pattern पहचानना | नाम, फोन, ईमेल, exact address और अन्य identifiers हटाएँ/मास्क करें |
| Category / subcategory | taxonomy mapping और evaluation | मौजूदा label व उसके version को सुरक्षित रखें |
| Department / service | cluster का संचालनात्मक संदर्भ | जरूरत के अनुसार सीमित role access |
| Timestamp या समय-अवधि | trend और समयानुसार बदलाव | रिपोर्ट में आवश्यकतानुसार दिन/समय को coarse करें |
| Location | क्षेत्रीय pattern | पहले district/block स्तर; छोटे समूहों को suppress/aggregate करें |
| Status / reopen / repeat indicator | repeat और workflow का विश्लेषण | परिभाषा विभाग से सत्यापित हो |
| Service standard / rule reference | संदर्भ और संभावित delay संकेत | स्रोत, प्रभावी तारीख और version दर्ज करें |

हर फ़ील्ड पायलट के लक्ष्य से जोड़ा जाए। जो फ़ील्ड आवश्यक न हो, उसे ingest न करें। व्यक्तिगत पहचान-सूचक जानकारी analytics layer तक न भेजना प्राथमिक विकल्प है।

## पहचान सुरक्षा और पहुँच

- Analytics dataset के लिए de-identification और गुणवत्ता-जांच ingestion से पहले करें।
- Direct identifiers को हटाएँ; free-text में पहचान वाली जानकारी की जाँच करें और जरूरत पर redaction करें।
- Exact coordinates या व्यक्तिगत पते की जगह न्यूनतम आवश्यक aggregated geography उपयोग करें।
- छोटे समूहों/कम counts पर suppression लागू करें ताकि dashboard से व्यक्तियों का अनुमान न लगाया जा सके।
- Role-based access, least privilege, secure authentication और access audit logs रखें।
- कच्चे और de-identified डेटा की अलग पहुँच और अलग retention नीति रखें।
- Retention अवधि, deletion प्रक्रिया, backup handling और incident response pilot approval में स्पष्ट हों।

## मॉडल और insight की जवाबदेही

- हर cluster के साथ समयावधि, प्रयुक्त fields, confidence और supporting de-identified evidence दिखाएँ।
- सुझाया गया root cause स्पष्ट रूप से **जांचने योग्य hypothesis** हो; स्वतः प्रमाणित तथ्य नहीं।
- Hindi/English और district/service के अनुसार quality की समीक्षा करें।
- Officer को cluster स्वीकारने, सुधारने या खारिज करने और कारण दर्ज करने की सुविधा दें।
- Taxonomy, model/configuration version और प्रत्येक महत्वपूर्ण review/action का audit trail रखें।
- Alerts के thresholds विभाग के साथ तय हों; alert में कारण और सीमा स्पष्ट हो।

## निषिद्ध उपयोग

- किसी complainant को शिकायत करने के कारण चिह्नित, दंडित या सेवा से वंचित करना।
- किसी अधिकारी के विरुद्ध मॉडल output से स्वतः दंड, रैंकिंग या प्रदर्शन-निर्णय लेना।
- मॉडल confidence को सत्य का प्रमाण मानना।
- शिकायत स्वतः बंद/अस्वीकार करना या मौजूदा escalation अधिकार हटाना।
- पहचान योग्य grievance text को अनधिकृत बाहरी सेवा में भेजना।
- अनुमति और स्पष्ट सहमति के बिना audio capture या speech-to-text।

## अधिकारी समीक्षा और सुधार

1. सिस्टम संभावित cluster और evidence दिखाए।
2. अधिकृत अधिकारी पुष्टि, संशोधन या अस्वीकृति दर्ज करे।
3. पुष्टि किए गए कारण के लिए मानव-स्वीकृत intervention और जिम्मेदार इकाई तय हो।
4. कार्य का status और outcome दर्ज हो।
5. गलत grouping, पहचान-जोखिम या हानिकारक परिणाम की शिकायत के लिए संपर्क/incident प्रक्रिया उपलब्ध हो।

Model output से grievance handling के मौजूदा अधिकार, सुनवाई या appeal के अवसर कम नहीं होने चाहिए।

## अनुमति और संचालन checklist

- [ ] विभागीय data owner और अनुमोदित उपयोग दर्ज है।
- [ ] कानूनी/नीतिगत आधार और आवश्यक approvals की पुष्टि है।
- [ ] Data dictionary, repeat की परिभाषा और baseline स्वीकृत हैं।
- [ ] De-identification और re-identification risk review पूरा है।
- [ ] Role/access matrix, audit logs और retention/deletion अवधि तय हैं।
- [ ] Hosting और data transfer की स्वीकृत सीमा स्पष्ट है।
- [ ] Incident response और शिकायत/feedback प्रक्रिया तय है।
- [ ] Shadow mode के दौरान मौजूदा grievance decisions अपरिवर्तित रहेंगे।
