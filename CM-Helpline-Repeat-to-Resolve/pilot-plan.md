# पायलट योजना: CM Helpline Repeat-to-Resolve

## पायलट का लक्ष्य

यह जाँचना कि एक विभाग और 3–5 जिलों में de-identified ऐतिहासिक शिकायतों से recurring service issues विश्वसनीय ढंग से पहचाने जा सकते हैं या नहीं, और क्या अधिकारी उन insights के आधार पर रोकथाम की कार्रवाई कर सकते हैं।

पायलट का पहला चरण **shadow mode** में होगा: सिस्टम insights देगा, लेकिन मौजूदा grievance handling और निर्णय प्रक्रिया अपरिवर्तित रहेगी।

## पायलट शुरू होने से पहले

विभाग और हेल्पलाइन टीम संयुक्त रूप से:

1. एक विभाग, एक या अधिक उपयुक्त सेवाएँ, और 3–5 जिले चुनें।
2. उपलब्ध इतिहास, complaint volume, category quality, reopen/repeat संकेतक और location granularity की पुष्टि करें।
3. वर्तमान baseline और repeat complaint की संचालनात्मक परिभाषा तय करें।
4. डेटा उपयोग की अनुमति, de-identification, access roles, retention और incident-response प्रक्रिया स्वीकृत करें।
5. अधिकारी reviewers, sample-review प्रक्रिया और intervention owner तय करें।

ऐतिहासिक उपयोग या volume के बारे में कोई अनुमान पायलट baseline के रूप में न लें; वर्तमान आंकड़े विभाग से लेकर सत्यापित करें।

## प्रस्तावित समयरेखा

| अवधि | गतिविधि | अपेक्षित परिणाम |
|---|---|---|
| सप्ताह 1–2 | Scope, data access, baseline, definitions और governance | स्वीकृत pilot charter और data specification |
| सप्ताह 3–5 | Data preparation, taxonomy mapping, शुरुआती clustering और dashboard | सुरक्षित prototype और reviewed test sample |
| सप्ताह 6–8 | Shadow-mode trial, officer review और feedback | उपयोगिता/गुणवत्ता के निष्कर्ष, संशोधित clusters |
| सप्ताह 9–12 (वैकल्पिक) | चुने गए interventions की tracking और प्रारंभिक outcome analysis | विस्तार, संशोधन या रोकने का निर्णय |

अवधि डेटा की गुणवत्ता, विभागीय उपलब्धता और खरीद/तकनीकी अनुमतियों के अनुसार बदली जा सकती है।

## पायलट में शामिल कार्य

- उपलब्ध Hindi/English grievance text का de-identified analysis।
- मौजूदा category/department taxonomy से mapping।
- संभावित duplicate/near-duplicate और recurring cluster suggestions।
- Aggregated location और समय के आधार पर trend visualization।
- Cluster summary, confidence और de-identified supporting examples।
- Officer review actions और feedback capture।
- Preventive intervention तथा closure-status tracking।
- Repeat/reopen trend का baseline के साथ मूल्यांकन।

## पायलट में शामिल नहीं

- शिकायतों का स्वतः निपटारा, बंद करना या अस्वीकार करना।
- शिकायतकर्ता या अधिकारी की व्यक्तिगत risk/performance ranking।
- बिना सहमति audio recording या speech-to-text।
- व्यक्तिगत पते या छोटे समूहों की पहचान उजागर करने वाले नक्शे।
- मॉडल द्वारा सुझाए गए कारण को बिना मानव समीक्षा के तथ्य मानना।
- पायलट के निष्कर्षों के आधार पर स्वतः राज्यव्यापी rollout।

## मूल्यांकन पद्धति

### विश्लेषण की गुणवत्ता

- विभाग द्वारा label किए गए प्रतिनिधि sample पर classification F1।
- Officer-reviewed clusters में स्वीकार/सुधार/खारिज का अनुपात।
- Duplicate/repeat suggestions के false positives और false negatives।
- Insight बनने और अधिकारी द्वारा review होने तक का समय।
- Hindi/English, सेवा और जिले के अनुसार त्रुटियों का अंतर।

### सेवा परिणाम

- दोहराई/पुनः खोली गई शिकायतों की दर; denominator और repeat की परिभाषा पहले तय हो।
- Intervention दर्ज होने से closure तक का समय और closure rate।
- हस्तक्षेप के बाद बदलाव; तुलना के लिए अवधि/सेवा/जिले का चयन पहले से तय हो।
- शिकायतों की कुल संख्या और access संकेतक भी देखें, ताकि घटती शिकायत संख्या को स्वतः बेहतर सेवा न माना जाए।

यदि comparison group उपलब्ध न हो, तो परिणाम को सहसंबंध/प्रारंभिक संकेत के रूप में रिपोर्ट करें—कारणात्मक प्रभाव के प्रमाण के रूप में नहीं।

## Go / revise / stop निर्णय

**आगे बढ़ें** यदि डेटा सुरक्षित रूप से उपलब्ध हो, अधिकारियों को clusters उपयोगी लगें, false positives स्वीकार्य हों, और interventions को जिम्मेदार विभाग track कर सके।

**संशोधित करें** यदि taxonomy, data quality, भाषा-विशिष्ट प्रदर्शन या workflow उपयोगिता में सुधार संभव हो।

**रोकें** यदि पहचान-जोखिम को नियंत्रित न किया जा सके, डेटा उपयोग की अनुमति स्पष्ट न हो, अधिकारी insights की पुष्टि न कर सकें, या प्रणाली मौजूदा प्रक्रिया में अनुचित/हानिकारक निर्णय को बढ़ावा दे।

Pilot exit threshold (जैसे acceptance rate या repeat-rate लक्ष्य) विभाग baseline और sample review के बाद तय करे; बिना baseline के संख्यात्मक वादा न किया जाए।

## अपेक्षित पायलट deliverables

- स्वीकृत data dictionary और de-identification प्रक्रिया।
- Reviewed taxonomy और officer-labeled evaluation sample।
- Shadow-mode dashboard/cluster report।
- Intervention log और feedback summary।
- सुरक्षा, गुणवत्ता और outcome मूल्यांकन रिपोर्ट।
- विस्तार/संशोधन/रोकने की सिफारिश, सीमाओं सहित।
