# CM Helpline 181: Repeat-to-Resolve

## समाधान प्रस्ताव

**उद्देश्य:** CM Helpline 181 और विभागीय grievance workflows में दर्ज शिकायतों से बार-बार उभर रही सेवा-समस्याओं को पहचानना, संभावित कारणों की अधिकारी द्वारा समीक्षा कराना, और रोकथाम के लिए किए गए कार्यों का असर मापना।

यह ticket classification का विकल्प नहीं है। यह मौजूदा प्रणालियों के ऊपर एक **decision-support analytics layer** है। मॉडल किसी शिकायत को बंद, अस्वीकार या प्राथमिकता से बाहर नहीं करेगा और न ही शिकायतकर्ता या अधिकारी के विरुद्ध स्वतः कोई कार्रवाई करेगा।

## समस्या और प्रस्तावित बदलाव

आज शिकायतें अलग-अलग टिकटों के रूप में निपटाई जा सकती हैं, जबकि एक ही सेवा, स्थान या प्रक्रिया से जुड़ी शिकायतें बार-बार आती रहें। Repeat-to-Resolve का लक्ष्य ऐसी recurring patterns को एक साथ दिखाना है ताकि विभाग केवल शिकायतों का वर्गीकरण न करे, बल्कि संभावित सेवा-delivery bottleneck की जांच और रोकथाम भी कर सके।

**मुख्य बदलाव:** ticket-level NLP से आगे जाकर repeat patterns → human-validated root-cause hypotheses → preventive actions → outcome tracking की पूरी प्रक्रिया बनाना।

## उपयोगकर्ता और भूमिकाएँ

- **विभागीय अधिकारी:** pattern की समीक्षा, कारण की पुष्टि/सुधार और intervention दर्ज करना।
- **जिला/सेवा नोडल अधिकारी:** अपने अधिकार-क्षेत्र के aggregated trends और action status देखना।
- **राज्य कार्यक्रम/हेल्पलाइन टीम:** cross-district trends, taxonomy quality और action closure की निगरानी।
- **डेटा/सिस्टम प्रशासक:** access, retention, audit logs, model versions और data quality का प्रबंधन।

भूमिका-आधारित पहुँच लागू होगी; प्रत्येक उपयोगकर्ता को केवल अपने काम के लिए आवश्यक डेटा दिखेगा।

## समाधान कैसे काम करेगा

1. **सुरक्षित डेटा तैयारी:** de-identified grievance text, category, department, timestamps, status, reopen/repeat indicators और उपयुक्त रूप से aggregated location का ingestion।
2. **पैटर्न पहचान:** Hindi/English text और structured fields के आधार पर समान शिकायतों के clusters, संभावित duplicates और समय/स्थान/सेवा के trends।
3. **व्याख्यायोग्य insight:** cluster का सरल सार, trend, confidence, लागू service standard और de-identified supporting examples। कारण को प्रमाणित तथ्य नहीं, अधिकारी द्वारा जांचे जाने योग्य hypothesis के रूप में दिखाया जाएगा।
4. **मानव समीक्षा:** अधिकारी cluster को स्वीकार, संशोधित या खारिज कर सकेगा; कारण और feedback रिकॉर्ड होंगे।
5. **रोकथाम की कार्रवाई:** अधिकारी intervention, जिम्मेदार इकाई, due date और स्थिति दर्ज करेगा।
6. **परिणाम मापन:** intervention से पहले/बाद repeat या reopened complaints में बदलाव देखा जाएगा; जहां संभव हो, तुलना के लिए उपयुक्त service/district या अवधि रखी जाएगी।

## अधिकारी के लिए मुख्य स्क्रीन

- **Emerging issues:** हाल में बढ़ते clusters, वृद्धि की अवधि और अलर्ट का कारण।
- **Cluster details:** aggregated trend, क्षेत्र/सेवा विवरण, confidence, de-identified उदाहरण और मॉडल द्वारा देखे गए प्रमुख संकेत।
- **Review queue:** स्वीकार/सुधार/खारिज करने और टिप्पणी दर्ज करने के विकल्प।
- **Intervention tracker:** कार्रवाई, जिम्मेदार इकाई, तारीख, स्थिति और closure evidence।
- **Outcome view:** repeat/reopen दर का समयानुसार बदलाव तथा तुलना की सीमाएँ।

किसी map या chart में छोटे समूहों को छिपाया/aggregate किया जाएगा ताकि व्यक्ति या छोटे समुदाय की पहचान न हो।

## तकनीकी रूपरेखा

```text
CM Helpline / विभागीय स्रोत
          |
          v
नियंत्रित ingestion और data-quality checks
          |
          v
De-identification, minimization और access controls
          |
          v
Hindi/English processing + taxonomy mapping
          |
          v
Near-duplicate और recurring-pattern analysis
          |
          v
व्याख्यायोग्य clusters और trend alerts
          |
          v
अधिकारी समीक्षा -> intervention tracker -> outcome evaluation
```

सिस्टम को पहले उपलब्ध मौजूदा departmental infrastructure पर, केवल स्वीकृत data boundary के भीतर चलाने की व्यवहार्यता जाँची जानी चाहिए। शुरुआत में speech-to-text आवश्यक नहीं है; इसे केवल स्पष्ट सहमति और स्वीकृत प्रक्रिया होने पर अलग से जोड़ा जा सकता है।

## सफलता का माप

**विश्लेषण गुणवत्ता**

- विभाग द्वारा review किए गए sample पर classification F1।
- सुझाए गए clusters/root-cause hypotheses की officer acceptance rate।
- duplicate/repeat detection का false-positive rate।
- उभरते pattern से reviewed, actionable insight तक का समय।

**सेवा परिणाम**

- चुनी हुई सेवा में repeat/reopened complaints की दर।
- पहचाने गए issues पर action closure rate और closure time।
- intervention के बाद repeat समस्या में बदलाव, baseline और comparison method के साथ।
- शिकायत दर्ज करने या उचित escalation के उपयोग में अनपेक्षित गिरावट न होना।

F1 अकेला सफलता का प्रमाण नहीं है। मुख्य सफलता यह होगी कि validated insight से उपयोगी कार्रवाई हो और repeat समस्या घटे, बिना शिकायत तक पहुंच कम किए।

## प्रारंभिक निर्णय/सीमाएँ

- CM Helpline के वर्तमान volume, baseline और उपलब्ध fields के आंकड़े संबंधित विभाग से प्राप्त और सत्यापित किए जाने हैं।
- Data availability, lawful access, de-identification और retention अवधि की पुष्टि पायलट शुरू होने से पहले जरूरी है।
- Root cause का अंतिम निर्धारण और intervention का चयन अधिकारी करेंगे।
- कोई automated adverse action, complainant/officer scoring या शिकायत बंद करने का निर्णय इस प्रस्ताव के दायरे में नहीं है।
- पायलट के लिए चुनी गई सेवा/जिले की उपयुक्तता data volume और विभागीय सहमति के आधार पर तय होगी।

## इस फ़ोल्डर में

- [`index.html`](index.html): चलने योग्य dashboard prototype का entry point।
- [`styles.css`](styles.css): responsive dashboard styling।
- [`app.js`](app.js): synthetic data, filters, human review और demo action tracker।
- [`package.json`](package.json), [`build.js`](build.js), [`vercel.json`](vercel.json): dependency-free static build और Vercel output configuration।
- [`pilot-plan.md`](pilot-plan.md): 8–12 सप्ताह का पायलट, चरण और मूल्यांकन।
- [`data-and-governance.md`](data-and-governance.md): न्यूनतम डेटा, सुरक्षा, गोपनीयता और जिम्मेदार उपयोग।

## डेमो कैसे चलाएँ / Run the demo

1. `index.html` को किसी आधुनिक browser में खोलें / Open `index.html` in a modern browser.
2. ऊपर **English / हिंदी** बटन से भाषा बदलें / Use the **English / हिंदी** button at the top to switch languages.
3. जिला/विभाग filter बदलें और अलग-अलग pattern चुनें / Filter by district or department and select a pattern.
4. Pattern review करें, कार्रवाई जोड़ें और उसका status बदलें / Review a pattern, add an action, and update its status.

यह Hindi और English दोनों भाषाओं वाला static frontend demo है: इसमें कोई backend, login या असली CM Helpline data integration नहीं है। उदाहरण काल्पनिक हैं और review/action changes केवल खुले browser session में रहते हैं। This is a bilingual Hindi/English static frontend demo with no backend, login, or real CM Helpline integration. Examples are synthetic, and review/action changes remain only in the open browser session.

## Vercel deployment

- **Root Directory:** `CM-Helpline-Repeat-to-Resolve`
- **Framework Preset:** `Other`
- **Build Command:** `npm run build` (also set in `vercel.json`)
- **Output Directory:** `dist` (also set in `vercel.json`)
- **Install Command:** leave blank; this project has no external dependencies.
- **Environment Variables:** none required.

The build script copies only the dashboard's HTML, CSS, and JavaScript into `dist/`. No package installation is needed.

इसे production में लगाने से पहले स्वीकृत backend/API, authentication, authorization, audit logging, de-identification pipeline, retention controls, security review और विभागीय data approval की आवश्यकता होगी. Production use requires an approved backend/API, authentication, authorization, audit logging, a de-identification pipeline, retention controls, security review, and departmental data approval.
