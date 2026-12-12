# Preparing teaching, research, and software materials for use in mainland China

**Author:** Dr. habil. Gábor Dániel Nagy, sociologist-economist, University of Szeged

**Version date:** 12 December 2026

**Sources last checked:** 12 December 2026

This is a practical guide for people who write courses, papers, datasets, websites, or software that may be opened in mainland China, used with a Chinese partner, translated into Chinese, or placed on a Chinese platform. It is not a guide to one product. It is not legal advice. A lawyer qualified in the People’s Republic of China has to apply these instruments to a real distribution plan.

AI assisted in preparing the draft, and the author reviewed and finalised it.

## 0. How to read this guide

Three labels are used throughout, and the checker uses the same three.

**Rule.** A text has been published by a state body and is in force on the date given. The sentence describes what that text says. It does not mean that your file violates it. Scope is everything: many of these instruments apply to a service offered to the mainland public, or to a map, or to a business activity, and not to a PDF on a desk in Szeged.

**Measurement.** A statement about whether a host answers when contacted from inside mainland China, or whether a vendor lists mainland China as a supported region. Measurements move. The date is the date of the page used here.

**Interpretive.** A judgement about how a platform moderator, a university teaching office, or a partner’s editor might read a passage. It is not a claim that the passage is unlawful. Where this guide is unsure, it says so.

“China-proof”, in the name of this project, means only this: reduce the avoidable political, regulatory, and access problems before you hand material to someone who will use it in mainland China. It is not a guarantee, and it is not a reason to hollow out a scholarly argument that you are not in fact distributing there.

```
Who will actually use the material?
                 |
     +-----------+-----------+---------------------------+
     |                       |                           |
 Only outside          A Chinese partner,          A Chinese platform,
 mainland China.       students in China,          app store, or a
 No Chinese            or a Chinese-language       generative service
 platform.             edition.                    offered to people
     |                       |                     in mainland China.
 Keep the              Review the content-               |
 international         sensitivity layer.          The regulatory
 edition. The          A separate China            layer applies in
 regulatory layer      edition is a choice,        its own words,
 usually does not      not a duty to cut           plus the content
 apply.                the research record.        layer.
```

Source: own editing with AI assistance

## 1. When any of this matters

| Situation | What is actually in play | What can usually wait |
| --- | --- | --- |
| Offline use in Hungarian or English, outside mainland China | Nothing in this guide | The whole checklist |
| A public page that a reader in China might open | Whether the page’s scripts, fonts, and links load (measurement) | Generative-AI licensing, app filing, map drawings, if you do not offer those things |
| A Chinese partner, Chinese students, or a Chinese-language edition | Wording, translation, and institutional review (interpretive, and sometimes a university’s own rule) | A claim that a static seminar text is a generative-AI service |
| WeChat, Bilibili, a Chinese journal platform, a Chinese app store | Content review, labelling if the media are synthetic, filing if the app provides an internet information service | — |
| A feature that generates text, image, audio, or video for people in mainland China | The 2023 generative-AI measures, and often the algorithm and labelling rules | The comfortable assumption that “it is only for teaching” |

The useful habit is to keep two editions when the audiences really differ. The international edition keeps the scholarly text. The China edition changes distribution choices: hosts, maps, labels, and a smaller set of sentences. Cutting the international edition in order to simplify the China edition throws away the research record for readers who were never the problem.

## 2. The regulatory layer

### 2.1 Generative artificial intelligence

The *Interim Measures for the Management of Generative Artificial Intelligence Services* were promulgated on 10 July 2023 and took effect on 15 August 2023. The official text is on the central government site, and China Law Translate published an English version on 13 July 2023.

Article 2 applies the measures to the use of generative AI to provide the public in the mainland with generated text, images, audio, video, or other content. The same article says they do not apply where industry associations, enterprises, education and research institutions, and similar bodies research, develop, and use the technology but have not provided generative AI services to that public. Article 22 adds that a provider includes someone who offers the service through a programmable interface. Article 17 sends services with public-opinion attributes or social-mobilisation capacity through a security assessment and through the algorithm-filing rules. Article 20 says that where a service from outside the mainland does not comply, the state cyberspace authority notifies institutions to take technical and other necessary measures.

Article 4 is the content clause. Providing and using a generative service must uphold the core socialist values, and must not generate content that incites subversion of state power or the overthrow of the socialist system, endangers national security and interests or harms the national image, incites splitting the country or undermining national unity and social stability, promotes terrorism or extremism, promotes ethnic hatred or discrimination, or promotes violence, obscenity, or false and harmful information, among other content prohibited by laws and administrative regulations. Those duties fall on providers and users of a covered service. They are not a general index of banned words for a static handout.

A classroom build that never calls a model is outside Article 2. A build that calls a model at runtime for students in China is a different object, and Article 2’s research carve-out has to be read against the fact of a service, not against the word “teaching” on a title page.

The recommended national standard GB/T 45654-2025, *Cybersecurity technology — Basic security requirements for generative artificial intelligence service*, was published on 25 April 2025 and took effect on 1 November 2025. Its Annex A, which is informative, lists 31 safety risks in five groups. Group A.1 is content that violates the core socialist values and has eight items, from inciting subversion to other content prohibited by law. The Center for Security and Emerging Technology at Georgetown published an English translation. The same 31-category structure appears in the earlier technical document TC260-003 of 29 February 2024, also translated by CSET. Both documents are written for service providers and for assessors of training data and model output. Using A.1 as a thesaurus for a history syllabus is an analogy, and this guide marks that analogy as interpretive.

### 2.2 Labelling of AI-generated and synthetic content

Four bodies issued the *Measures for the Labeling of Artificial Intelligence-Generated Synthetic Content* (国信办通字〔2025〕2号) on 7 March 2025. They took effect on 1 September 2025. China Law Translate’s English page is the convenient parallel text. The mandatory standard GB 45438-2025, *Cybersecurity technology — Labeling method for content generated by artificial intelligence*, was published on 28 February 2025 and took effect on the same day as the measures, 1 September 2025.

The measures divide labels into explicit ones, which a person can see or hear, and implicit ones, written into file metadata. Article 4 sets explicit-label expectations for text, audio, images, video, and virtual scenes, in the situations already covered by the deep-synthesis rules, the algorithm rules, and the generative-AI measures. Article 5 requires implicit metadata: that the content is generated or synthetic, the provider’s name or code, and a content number. Article 6 tells platforms that distribute content to check metadata and to add a public prompt. Article 10 tells users who publish synthetic content to declare it and to use the labelling function they are given, and it forbids malicious removal, tampering, forgery, or hiding of labels.

A voice file on a lecturer’s laptop is not, by that fact, any of those services. A synthetic narration uploaded to a Chinese platform, or a feature that generates speech for users, is the case the articles are about. The deep-synthesis provisions, issued on 25 November 2022 and effective on 10 January 2023, already required a noticeable prompt for synthetic voice, face generation, and similar functions that could confuse the public (Article 17), and a technical mark that does not interfere with use (Article 16).

A visible line such as “AI-generated synthetic voice” / “人工智能生成合成语音”, plus a metadata label that follows GB 45438-2025, is the practical pair. The checker can see the words in a text file. It cannot open an MP4 and read its metadata.

### 2.3 Algorithms and deep synthesis

The *Provisions on the Administration of Algorithmic Recommendation in Internet Information Services* were issued on 31 December 2021 and took effect on 1 March 2022. They apply to the use of algorithmic recommendation, including generation-synthesis, personalised push, ranking, retrieval filtering, and scheduling, to provide internet information services inside the PRC. Providers with public-opinion attributes or social-mobilisation capacity file the algorithm. A static site with no recommendation and no generation is not that provider.

The deep-synthesis provisions, cited above, are the more relevant text for synthetic voice and face. They also require real-name registration before a deep-synthesis service lets a user publish information (Article 9), and they tell app stores to check filing and security assessment when a deep-synthesis app is listed (Article 13).

### 2.4 Online information content

The *Provisions on the Governance of the Online Information Content Ecosystem* were issued on 15 December 2019 and took effect on 1 March 2020. They apply to content-ecosystem governance inside the PRC. Article 6 lists illegal information that producers must not create, copy, or publish. The list includes opposing the basic principles of the constitution; endangering national security, leaking state secrets, subverting state power, and undermining national unity; damaging the honour and interests of the state; distorting or insulting heroes and martyrs; promoting terrorism or extremism; inciting ethnic hatred or discrimination; undermining the state’s religious policy or promoting cults and feudal superstition; spreading rumours that disturb economic and social order; obscenity, gambling, and violence; and insult or defamation. Article 7 is a second list, of undesirable rather than illegal information, including misleading headlines, vulgarity, and regional discrimination.

These articles bind producers of online information content in the PRC. A journal article hosted in Europe does not automatically constitute that act. The same phrases are still the ones a Chinese platform’s review will recognise, which is why the checker looks for close wordings and why a China edition should not leave them as unmarked slogans.

### 2.5 Personal information, data, and the network

The Personal Information Protection Law was adopted on 20 August 2021 and took effect on 1 November 2021. A Library of Congress report summarises the extraterritorial triggers in Article 3: processing, outside China, of personal information of people inside China, in order to provide products or services to them, or in order to analyse or assess their conduct. A handout that contains no student data does not do this. A form that collects names of students in China and stores them on a foreign server can.

On 22 March 2024 the Cyberspace Administration published the *Provisions on Promoting and Regulating Cross-border Data Flows*, effective that day. Data collected or produced in international trade, cross-border transport, academic cooperation, and similar activities, and provided abroad without personal information or important data, are exempt from the security assessment, the standard contract, and certification (Article 3). Personal information has volume thresholds and a separate duty to inform and, where the law requires it, to obtain separate consent (Article 10). The numbers are in the Order. They should be applied to a real data flow by someone who can see the flow. This guide does not turn them into a compliance worksheet.

The Cybersecurity Law has been in force since 2017. The Standing Committee of the National People’s Congress adopted a decision to amend it on 28 October 2025, effective 1 January 2026. That date is recorded in a WTO trade-concern entry. A law-firm note of 8 January 2026 describes the amendment as adding an artificial-intelligence article, raising penalties, and widening extraterritorial language. The firm’s note is a secondary explanation, not the statute. For a materials project, the practical point is narrower: do not collect personal information you do not need, and do not send telemetry about people in China to a foreign analytics host “because the template had it”.

### 2.6 Maps and borders

The Ministry of Natural Resources issued the *Specification for the Content Representation of Public Maps* (自然资规〔2023〕2号) on 6 February 2023. The notice says it applies from the date of issue and that its term is five years. It regulates public maps and products that carry map graphics. A map of China has to express the territorial extent the specification describes, including Taiwan, the islands of the South China Sea, and Diaoyu Island and its affiliated islands, and boundaries are to follow the State Council’s published standard drawings. Important islands must not be covered by other content. The specification also limits the precision of public maps of places inside China and lists facilities that must not be shown.

A sentence that names a sea is not a map. A cropped image that shows only the mainland coastline is a map, and it is the usual failure. So is a live tile layer from a foreign map service: it raises the content question and, separately, often will not load. The checker looks for border vocabulary and for embed addresses. It does not see pixels. A person has to open the image.

### 2.7 Virtual currency

The People’s Bank of China and seven other departments issued 银发〔2026〕42号 on 6 February 2026, effective that day. The People’s Bank and the China Securities Regulatory Commission both published the text. Sina Finance carried a secondary republication the same day.

The notice says that Bitcoin, Ether, Tether, and similar virtual currencies have no legal-tender status and must not circulate as money. It prohibits, inside the mainland, exchange between legal tender and virtual currency, exchange between virtual currencies, acting as a central counterparty, providing information-intermediation and pricing services, token fundraising, and trading of related financial products. Overseas parties must not illegally provide those services to parties inside the mainland. It tells internet companies not to provide business premises, commercial display, marketing, or paid traffic for the prohibited activities. It tells the market regulator that a registered name or business scope may not contain words such as “虚拟货币”, “加密货币”, “稳定币”, or “现实世界资产代币化”. It continues the shutdown of virtual-currency mining and forbids selling mining machines inside the mainland. Real-world-asset tokenisation inside the mainland is prohibited except where the competent authority has agreed and the activity uses a designated financial infrastructure.

A sentence in an economic-history lecture that says what Bitcoin is, and when the white paper appeared, is not an exchange, a pricing service, or a marketing page. The rule is real, and its scope is narrower than “do not use the word”. The practical risk is a China edition that links to an exchange, shows a live price, explains how to move funds, or reads as a promotion. Platform review often does not pause to draw that distinction. The repair is a short neutral description, with the commercial apparatus removed. It is not a rewritten how-to.

### 2.8 Filing, and where a site is hosted

Non-commercial internet information services provided inside the PRC are filed with the provincial communications administration under the *Measures for the Archival Administration of Non-commercial Internet Information Services* (MIIT Order No. 33, as amended by MIIT Order No. 68 on 18 January 2024). On 21 July 2023 MIIT issued 工信部信管〔2023〕105号, requiring the organiser of a mobile app that provides internet information services inside the PRC to file the app, and forbidding access to, store listing of, and pre-installation of an unfiled app. Apps in news, publishing, education, film and television, or religion must also submit the competent authority’s approval. The filing number is shown on the app.

An academic page hosted outside China, which a reader in China may or may not be able to open, is not the same act as running a website or an app on mainland infrastructure. Treating every foreign teaching page as an ICP case goes beyond what those measures’ own sentences say. A networked app that you distribute through a Chinese store, or a site you host in the mainland, is the filing case. Whether a purely offline app “provides internet information services” is a reading of the notice’s own first sentence; this guide marks that reading as interpretive and leaves it to the lawyer who sees the app.

### 2.9 Services that may not load

Whether a page opens is a different question from whether a statute covers its text. A font or script that does not load may still stop a class. Appendix B records what GreatFire reported, page by page, when this guide was revised on 12 December 2026. Those figures are third-party measurements. They may vary by place, network, time, and method, and they may change. Appendix C records what official PRC texts say about international connections and network information. The official texts cited there do not use the expression “Great Firewall” or 防火长城. A GreatFire verdict is not a statement of those texts, and those texts are not a measurement of a host.

GitHub’s website and `github.io` are different hosts. This guide does not treat them as one fact. On 12 December 2026 the OpenAI API supported-country list, the Anthropic Supported Regions Policy (the page’s own date was 12 November 2026), and the Gemini API region list did not include mainland China. A teaching app that calls those APIs at runtime may therefore be outside the service those vendors describe. That is a reading of their pages on that date, not a Chinese statute. A citation the reader can also find on a source card is a smaller practical problem than a font or a script without which the page may not paint.

## 3. The content-sensitivity layer

This layer is mostly interpretive. It exists because partners, platforms, and teaching offices review text, and because the published content rules in section 2 use categories that a reviewer will recognise. It is not a list of topics that scholarship must abandon.

### 3.1 Places, events, and organisations that draw review

Taiwan, Tibet, Xinjiang, and Hong Kong can appear in a bibliography as places of publication and in a sociology course as places where people live. They also appear in political claims about status, unrest, and human rights. Public-map rules make Taiwan’s depiction a regulatory question when the object is a map. Platform practice makes the political vocabulary a distribution question even when no statute names the place.

Reports of platform practice have often described Tiananmen in 1989, and June Fourth, as difficult to post on mainland platforms. This guide has not measured that. There is no statute that can be cited as “the law of 4 June”. A history course that teaches the event may keep it in the international edition, and may not want to assume that a mainland platform will display the page.

Falun Gong is a high-sensitivity string for a published reason and a practical one. Article 6 of the 2020 content provisions prohibits producing information that promotes cults (邪教). Official classifications have placed Falun Gong under that heading. A scholarly description is not the same act as promotion. An editor of a mainland edition may want a native-speaker read before an unmarked sentence uses the name. References to the Dalai Lama are reported, in the same practical sense, as drawing closer review than the bare word “Tibet”.

The checker’s suggested fix, for all of these, is review and a conscious edition choice. It is not deletion as a default.

### 3.2 Leadership

Naming a current leader is ordinary political science. Insults, rumours, and memes are a frequent reason a platform takes a page down. GB/T 45654-2025’s Annex A.1 includes harm to the national image among the risks assessors look for in generative services. In a China edition, keep analysis sourced and descriptive. The international edition can keep its own voice.

### 3.3 Religion

Teaching religion is not forbidden. Article 6 prohibits content that undermines the state’s religious policy or promotes cults and feudal superstition. The 2023 app-filing notice says that an education or religion app must submit the competent authority’s approval with the filing. A sociology-of-religion syllabus will trip a keyword list constantly. The checker therefore marks generic religious words at info level. Falun Gong and the Dalai Lama stay higher, for the reasons above.

### 3.4 Framings named in the 2013 communiqué known as Document 9

A text dated 22 April 2013, and called Document 9 because it is reported to have been the ninth paper of that year from the Party General Office, circulates outside official gazettes. The PRC has not, in any source read for this guide, confirmed it or published it as law. Mingjing Magazine is reported to have printed a Chinese text in September 2013. ChinaFile published an English translation on 8 November 2013 and wrote that its editors were confident the text was authentic. That confidence is the translators’ statement, not an official confirmation. Appendix A sets out the reported structure, the seven headings, short quotations attributed to that translation, the Chinese phrases reported for those headings, and a separate note on the expression 七不讲, which is not the same list. The full translation is at ChinaFile. This guide does not reproduce it.

A course in sociology or political economy may use several of these phrases as ordinary terms of art. The reported text is not a statute and does not, by itself, override that usage outside China. A reader who treats the reported text as guidance might hear an endorsing tone differently from a citation. That is an interpretation. It is not a finding that a particular review will happen. In a China edition, one available edit is to define the term, attribute it, and avoid a sentence that reads as a call to adopt it. Quoting the reported text in order to explain it is a reason to mark the line as reviewed.

### 3.5 Anti-state wording, and “exit”

Article 4 of the generative-AI measures and Article 6 of the content-ecosystem provisions do name subversion of state power, overthrow of the socialist system, and undermining national unity. Those are rules, for the producers and services they cover. A seminar text that quotes the article should look like a quotation.

There is no published rule, in the set checked for this guide, that forbids discussing migration or institutional constraint. A narrative that invites the reader to withdraw from a system described as coercive can still be read next to the “national image” and “national security” categories in the generative-AI safety texts. That reading is interpretive. The international edition can keep a precise theoretical term. A China edition can often say “institutional constraint” or “regulatory burden” without changing the empirical claim. The English word “exit” by itself is a noisy pattern: it collides with exit codes and buttons. The checker looks for the framing, not the bare word.

### 3.6 What this layer does not say

It does not say that comparative research on constitutions, markets, religion, or media is improper. It does not say that a Chinese translation must flatter anyone. It does not rank countries. It says that distribution into a review system has a vocabulary, that some of that vocabulary is written down in statutes and standards, and that some of it is a matter of how reviewers read. Keeping those two piles apart is the point of the labels in section 0.

## 4. A checklist for any material

Use this on a syllabus, a paper, a slide deck, a dataset card, a website, or an app. Stop at the first row that matches the real audience.

| Question | If the answer is yes |
| --- | --- |
| Will anyone in mainland China be asked to rely on this file? | If no, keep the international edition and stop. |
| Does the file call a generative model, or ship synthetic voice, image, or video? | Decide whether Article 2’s definition of a service is met. If the media will sit on a Chinese platform, add an explicit label and a GB 45438-2025 metadata label. |
| Does the running software call Google, YouTube, a `github.io` page, Wikipedia, X, Facebook, or a foreign analytics host? | Vendor the file, or replace the link with a source card. Remove telemetry from the China build. |
| Does a Chinese-language text come from a machine translation that nobody read? | Have a native speaker, ideally familiar with mainland usage, read it before release. Watch 民间, 强制, 退出, 罢工, and similar words that are correct and still politically loud. |
| Is there a map, or a picture of a map? | Open the image. Apply 自然资规〔2023〕2号 or remove the map. |
| Does the China edition explain how to trade virtual currency, show a price, or link to an exchange? | Remove that apparatus. A neutral historical sentence can stay. |
| Do you collect names, emails, or device identifiers of people in China? | Read the PIPL and the 2024 cross-border provisions with a lawyer before moving the data. |
| Will a Chinese store or a mainland server carry the app or the site? | File under 工信部信管〔2023〕105号 or the ICP measures, and submit the extra approval if the service is education or religion. |
| Does the prose endorse a Document 9 category, or use anti-state slogans, rather than define them? | Rewrite the China edition’s tone. Keep the international edition. |
| Have you quoted a statute that itself contains a prohibited phrase? | Mark it as a quotation so a later reader and the checker can see that you did. |

## 5. Recommended fixes

**A China edition, not a quieter international text.** Keep the full argument where the audience is not subject to mainland review. Put distribution changes in a separate build, branch, or folder, and say in the README which one is which.

**Neutral descriptive wording.** Replace a slogan with the claim you can actually defend. “The model treats institutional constraint as a variable” survives contact with a reviewer better than “exit the coercive system”, and it is often the sentence the author meant.

**A person reads the Chinese.** Machine translation is a draft. The reader should be a native speaker. For a mainland edition, a reader who knows mainland public usage will catch words that are lexically correct and politically noisy. Do not ask the model to “avoid censorship” and then ship its output. Ask a person to say whether the Chinese says what you think it says.

**Labels on synthetic media.** Visible label, metadata label, and a line in the documentation that names the tool (for example a speech-synthesis vendor). If you only cite the vendor and do not ship the media, the citation does not need a content label.

**Offline source cards.** For each link a reader in China may not be able to open, keep author, title, date, and a stable identifier (DOI or statute number), and the file itself when you have the rights. The card is a substitute for the network, not a substitute for the citation.

**No blocked runtime dependencies.** Fonts, scripts, map tiles, and analytics belong in the project or not at all. A China build should paint its page with the files it shipped.

**Do not add a workaround that conceals the problem.** Do not leave the sensitive sentence in the same build and cover it with a keyword trick. An allow-list mark in the checker is for a line a person has read, such as a quotation of Article 6. It is not a distribution strategy.

## 6. What the checker does

The checker in this repository is a local pattern screen. The web page runs in the browser on files you choose. The command-line tool walks a folder. Neither contacts the network. Rules live in `checker/rules/rules.json`, generated from `checker/rules/build.mjs`, and each rule carries a severity, a status, a rationale, a suggested fix, and dated sources, in Hungarian, English, and simplified Chinese.

It looks for sensitive-topic wording, Document 9 framings, virtual-currency wording, map and border wording, links to hosts that are blocked or contractually unavailable, foreign CDNs, generative-API endpoints and key-shaped strings, telemetry snippets, and synthetic-media wording that lacks a label phrase in the same file. It reads text, Markdown, HTML, JSON, source code, and the text of DOCX, PPTX, and simple PDFs.

It will miss a scanned PDF that has no text layer, a slogan burned into a photograph, a map that is only pixels, and a paraphrase that avoids the listed words. It will also fire on a place name in a bibliography. Word boundaries are there so that “cryptographic” is not “crypto” and “exit code” is not an exit narrative. A line you have reviewed can end with `china-proof-allow: rule.id`, or `china-proof-allow: *` for every rule on that line.

The guide, the rule files, and these READMEs are excluded when you scan this repository with the default allow-list, because they name the topics they teach. Your own folder is not excluded. Run the samples in `checker/samples/` if you want a known positive and a known quiet file.

## 7. Sources

Official and primary pages are listed first inside each row. English translations and trackers are identified as such. All of these addresses were retrieved while this guide was prepared, on or before 12 December 2026.

| Instrument or page | Date used here | Address |
| --- | --- | --- |
| Interim Measures for the Management of Generative Artificial Intelligence Services (promulgated 2023-07-10, effective 2023-08-15) | Effective 2023-08-15 | https://www.gov.cn/zhengce/zhengceku/202307/content_6891752.htm |
| China Law Translate, English text of those measures | Translation page 2023-07-13 | https://www.chinalawtranslate.com/en/generative-ai-interim/ |
| Measures for the Labeling of AI-Generated Synthetic Content, 国信办通字〔2025〕2号 | Issued 2025-03-07, effective 2025-09-01 | https://www.gov.cn/zhengce/zhengceku/202503/content_7014286.htm |
| China Law Translate, English text of the labelling measures | Translation page | https://www.chinalawtranslate.com/en/ai-labeling/ |
| GB 45438-2025 | Published 2025-02-28, effective 2025-09-01 | https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=F32EA2A561F1886CD8D606513512D547 |
| GB/T 45654-2025 | Published 2025-04-25, effective 2025-11-01 | https://std.samr.gov.cn/gb/search/gbDetailed?id=33D40F1160BF5D92E06397BE0A0A5B93 |
| CSET English translation of GB/T 45654-2025 | Translation of the 2025 standard | https://cset.georgetown.edu/wp-content/uploads/t0661_gen_ai_safety_standard_final_EN.pdf |
| CSET English translation of TC260-003 | Technical document 2024-02-29 | https://cset.georgetown.edu/wp-content/uploads/t0588_generative_AI_safety_EN.pdf |
| Algorithmic-recommendation provisions | Issued 2021-12-31, effective 2022-03-01 | https://www.gov.cn/zhengce/zhengceku/2022-01/04/content_5666429.htm |
| Deep-synthesis provisions | Issued 2022-11-25, effective 2023-01-10 | https://www.cac.gov.cn/2022-12/11/c_1672221949354811.htm |
| Online information content ecosystem provisions | Issued 2019-12-15, effective 2020-03-01 | https://www.cac.gov.cn/2019-12/20/c_1578375159509309.htm |
| ChinaFile translation of Document 9 | Communiqué dated 2013-04-22; translation published 2013-11-08 | https://www.chinafile.com/document-9-chinafile-translation |
| 银发〔2026〕42号, People’s Bank of China text | Published and effective 2026-02-06 | https://www.pbc.gov.cn/tiaofasi/144941/3581332/2026020619591971323/index.html |
| The same notice on the CSRC site | 2026-02-06 | https://www.csrc.gov.cn/csrc/c100028/c7614318/content.shtml |
| Sina Finance republication (secondary) | 2026-02-06 | https://finance.sina.com.cn/stock/bxjj/2026-02-06/doc-inhkwwyc1982756.shtml |
| Public-map content specification, 自然资规〔2023〕2号 | Issued 2023-02-06, stated term of five years | https://www.gov.cn/gongbao/content/2023/content_5752310.htm |
| Cross-border data-flow provisions, CAC Order No. 16 | Effective 2024-03-22 | https://www.cac.gov.cn/2024-03/22/c_1712776611775634.htm |
| Library of Congress report summarising the Personal Information Protection Law (effective 2021-11-01) | Report text | https://tile.loc.gov/storage-services/service/ll/llglrd/2023555933/2023555933.pdf |
| WTO record of the Cybersecurity Law amendment | Adopted 2025-10-28, effective 2026-01-01 | https://tradeconcerns.wto.org/eS/stcs/details?domainId=TBT&imsId=526 |
| JunHe note on that amendment (secondary, law firm) | 2026-01-08 | https://junhe.com/legal-updates/2879 |
| MIIT app-filing notice, 工信部信管〔2023〕105号 | 2023-07-21 | https://www.gov.cn/zhengce/zhengceku/202308/content_6897341.htm |
| Non-commercial internet information service filing measures, as amended 2024 | MIIT page updated 2024-02-02; amendment 2024-01-18 | https://www.miit.gov.cn/gyhxxhb/jgsj/cyzcyfgs/bmgz/xxtxl/art/2024/art_84a0cfa0ebd049bbbe751dca9a008e56.html |
| GreatFire, github.io | Page retrieved 2026-12-12; latest test shown 2026-12-11 | https://en.greatfire.org/domain/github.io |
| GreatFire analyzer | Use on the day you need a host | https://en.greatfire.org/analyzer |
| OpenAI API supported countries | Page retrieved 2026-12-12; mainland China not listed | https://developers.openai.com/api/docs/supported-countries |
| Anthropic Supported Regions Policy | Page date 2026-11-12; mainland China not listed | https://www.anthropic.com/legal/supported-regions |
| Gemini API available regions | Page retrieved 2026-12-12; mainland China not listed | https://aistudio.google.com/docs/available-regions |

## 8. What remains uncertain

Document 9 is not an official publication. No PRC gazette consulted for this guide confirms it. The ChinaFile translation is an unofficial English text, and ChinaFile’s editors wrote that they were confident in it. If an official text is later published and differs, that official text is the one to cite, and Appendix A should be revised.

GB/T 45654-2025 is a recommended national standard. Its Annex A is informative. It is aimed at generative-AI service providers. Treating its 31 risks as a style guide for static teaching materials is an analogy. TC260-003 is the 2024 predecessor, not a second statute.

The virtual-currency notice prohibits business activities, marketing, and paid traffic. It does not contain a sentence that says a university lecture may not define Bitcoin. The checker still flags the words, because the dangerous case and the historical sentence share a vocabulary, and because the notice does forbid those words in a registered business scope. That is a rule about registration, reported here so that it is not silently widened into a rule about lectures.

The Library of Congress page that summarises the amended Cybersecurity Law returned an access challenge when accessed from the network used to prepare this guide. The amendment’s dates are taken from the WTO record cited above, and the description of its contents is taken from the JunHe note, which is marked as secondary. The Personal Information Protection Law is cited through the Library of Congress’ earlier AI-regulation report, which quotes Article 3’s structure. The Chinese text of that law remains the authority for anyone applying it.

GreatFire’s counts are a snapshot. Appendix B records the pages retrieved on 12 December 2026. The same page can show a slightly different count later the same day, and the Chinese-language edition of the tracker has at times differed by a handful of URLs. Quote the page and the date. Do not treat a GreatFire row as what a statute says; that separation is Appendix C.

Nothing in this guide is a prediction of what a particular university teaching office will do. Institutional textbook reviews exist and they differ by school. They are not restated here as if they were national statutes.

## Appendix A. The reported 2013 communiqué (Document 9)

**Status.** This appendix describes a text that is reported, not a statute. It is widely called Document 9, and in English “Communiqué on the Current State of the Ideological Sphere”. Accounts say it was circulated inside the Party by the General Office and dated 22 April 2013. No official gazette consulted for this guide publishes it, and no PRC authority consulted here has confirmed that the leaked text is authentic. Mingjing Magazine, a magazine based outside mainland China, is reported to have printed a Chinese text in its September 2013 issue. ChinaFile published an English translation on 8 November 2013 and wrote that its editors were confident in the text they had, which they said they reprinted with Mingjing’s permission: [Document 9: A ChinaFile Translation](https://www.chinafile.com/document-9-chinafile-translation). That confidence is ChinaFile’s. The translation is unofficial. This guide does not reproduce it. The full English text, if the reader wants it, is at that URL.

A China Digital Times report of 8 September 2013 says Mingjing presented the text under the title 关于当前意识形态领域情况的通报, with a transmittal note dated 22 April 2013 and a marking that it was sent down to prefectural and divisional level (此件发至市地师级). That report, and later republications that say they follow the Mingjing printing, are secondary. They are not a State Council gazette.

**Reported shape.** In the ChinaFile translation, the text is arranged as a notice, an introduction, a section headed “Noteworthy Problems Related to the Current State of the Ideological Sphere”, and a later section on paying close attention to ideological work. The “noteworthy problems” section opens, in ChinaFile’s wording, with the statement that “the following false ideological trends, positions, and activities all deserve note”, followed by seven numbered items. China Digital Times’ Chinese report of the Mingjing text describes a similar shape: a section on the mainstream situation, a section on seven “erroneous trends, positions, and activities”, and a closing section that asks Party committees to pay attention to ideological work, with four reported tasks (leadership of that work, distinguishing theoretical questions, the principle that the Party manages the media, and management of ideological positions). The paraphrase in the last column below is this guide’s, not a translation.

| # | Chinese heading reported for the Mingjing text | Short quotation from the ChinaFile translation (8 November 2013) | Paraphrase in this guide |
| --- | --- | --- | --- |
| 1 | 宣扬西方宪政民主 | “Promoting Western Constitutional Democracy: An attempt to undermine the current leadership and the socialism with Chinese characteristics system of governance.” | The reported item treats constitutional democracy, including a separation of powers, multiparty elections, and an independent judiciary, as a political programme rather than as a topic of study. |
| 2 | 宣扬“普世价值” | “Promoting ‘universal values’ in an attempt to weaken the theoretical foundations of the Party’s leadership.” | The reported item objects to presenting freedom, democracy, and human rights as values that apply regardless of time, country, or class. |
| 3 | 宣扬公民社会 | “Promoting civil society in an attempt to dismantle the ruling party’s social foundation.” | The reported item describes civil society as a Western theory according to which individual rights in society should not be obstructed by the state, and treats advocacy of it as a political project. |
| 4 | 宣扬新自由主义 | “Promoting Neoliberalism, attempting to change China’s Basic Economic System.” The same item says neoliberalism “advocates unrestrained economic liberalization, complete privatization, and total marketization” and “opposes any kind of interference or regulation by the state.” | The reported item is about economic policy: it describes a programme of privatisation and markets without state regulation, and it says that programme aims to change China’s basic economic system. |
| 5 | 宣扬西方新闻观 | “Promoting the West’s idea of journalism, challenging China’s principle that the media and publishing system should be subject to Party discipline.” | The reported item names “freedom of the press” as a pretext, in its wording, for rejecting Party leadership of the media. |
| 6 | 宣扬历史虚无主义 | “Promoting historical nihilism, trying to undermine the history of the CCP and of New China.” | The reported item objects to accounts that, in its wording, reassess Party history so as to reject it, including by setting the period before Reform and Opening against the period after it. |
| 7 | 质疑改革开放 | “Questioning Reform and Opening and the socialist nature of socialism with Chinese characteristics.” | The reported item groups together criticisms that say reform has gone too far and criticisms that say it has not gone far enough, and it reads both as questioning the socialist character of the post-1978 path. |

**七不讲 is a different reported list.** In May 2013, before Mingjing’s printing, news reports said universities had orally conveyed a “seven do-not-discuss” instruction (七不讲 or 七个不要讲). Radio France Internationale, on 10 and 11 May 2013, reported the list then in circulation as: 普世价值, 新闻自由, 公民社会, 公民权利, 党的历史错误, 权贵资产阶级, and 司法独立. BBC Chinese, on 28 May 2013, reported the same seven phrases and said some commentators treated them as coming from Document 9. China Digital Times’ Chinese article of 8 September 2013 said that, once Mingjing printed the text, readers could compare it with the campus list, and that the wording in circulation had already diverged from the seven items in the printed text. This guide therefore does not treat 七不讲 as the title, or as a word-for-word summary, of the text ChinaFile translated. Overlap in some phrases (普世价值, 公民社会, and themes of the press, history, and courts) is reported; identity of the two lists is not.

Nothing in this appendix is a finding that a sentence which uses one of these phrases is unlawful. Section 3.4 is the interpretive note for a China edition. The statutes that do name related conduct are the ones cited in sections 2.1 and 2.4, and they have their own scope.

## Appendix B. What GreatFire reported on 12 December 2026

GreatFire.org publishes measurements of whether particular URLs answer from inside mainland China, using probes it places there. Each row below is what the named page displayed when this guide was revised on 12 December 2026. It is not a law, not a prediction, and not a result from every network or every city. GreatFire’s own pages say that a URL’s headline is its verdict over a recent window, often the last 90 days, and that the method can include a failed connection, a timeout, or a DNS answer that does not match. Counts on the same page have moved within a single day. The Chinese-language edition of the same tracker has at times differed by a small number of URLs. “According to GreatFire on the date in this table” is the strongest wording this guide uses.

The pages also discuss tools for reaching a host from outside the filtering they describe. This guide does not repeat that discussion. The checker flags these hosts because a page may depend on them, not because a measurement is a legal conclusion. What official texts say about international channels and about prohibited information is Appendix C. Read the two appendices as different kinds of statement.

| Host the checker may flag | GreatFire page | Headline on that page | What the page reported | Latest test date the page showed |
| --- | --- | --- | --- | --- |
| github.io | https://en.greatfire.org/domain/github.io | Mixed | Of 1,157 URLs, 161 blocked, 760 disrupted some of the time, 130 loading normally, 106 with no conclusive recent result | 2026-12-11 |
| google.com | https://en.greatfire.org/domain/google.com | Mostly blocked | 2,840 of 2,911 URLs with a verdict blocked; 71 not. The page said https://google.com was blocked | 2026-12-12 |
| youtube.com | https://en.greatfire.org/domain/youtube.com | All blocked | Every URL with a verdict, 680 of them, blocked, including https://youtube.com | 2026-12-11 |
| youtu.be | https://en.greatfire.org/domain/youtu.be | All blocked | Every URL with a verdict, 69 of them, blocked, including https://youtu.be | 2026-12-08 |
| wikipedia.org | https://en.greatfire.org/domain/wikipedia.org | All blocked | Every URL with a verdict, 2,973 of them, blocked, including https://wikipedia.org | 2026-12-12 |
| wikimedia.org | https://en.greatfire.org/domain/wikimedia.org | Mostly blocked | 187 of 202 URLs with a verdict blocked; 15 not. The page said https://wikimedia.org was blocked | 2026-12-11 |
| openai.com | https://en.greatfire.org/domain/openai.com | Mixed | Of 57 URLs, 13 blocked, 38 disrupted some of the time, 6 loading normally | 2026-12-11 |
| chatgpt.com | https://en.greatfire.org/domain/chatgpt.com | All blocked | Every URL with a verdict, 17 of them, blocked, including https://chatgpt.com | 2026-12-06 |
| anthropic.com | https://en.greatfire.org/domain/anthropic.com | Mixed | Of 9 URLs, all 9 disrupted some of the time. The page labelled https://anthropic.com as intermittent | 2026-12-11 |
| claude.ai | https://en.greatfire.org/domain/claude.ai | Mixed | Of 11 URLs, 3 blocked and 8 disrupted some of the time | 2026-12-06 |
| x.com | https://en.greatfire.org/domain/x.com | Mixed | Of 1 URL tested, that URL was disrupted some of the time | 2026-12-11 |
| twitter.com | https://en.greatfire.org/domain/twitter.com | All blocked | Every URL with a verdict, 197 of them, blocked, including https://twitter.com | 2026-12-12 |
| facebook.com | https://en.greatfire.org/domain/facebook.com | All blocked | Every URL with a verdict, 546 of them, blocked, including https://facebook.com | 2026-12-12 |
| instagram.com | https://en.greatfire.org/domain/instagram.com | All blocked | Every URL with a verdict, 115 of them, blocked, including https://instagram.com | 2026-12-10 |
| googleapis.com | https://en.greatfire.org/domain/googleapis.com | Mixed | Of 604 URLs, 270 blocked, 170 disrupted some of the time, 161 loading normally, 3 with no conclusive recent result | 2026-12-11 |
| fonts.googleapis.com | https://en.greatfire.org/domain/fonts.googleapis.com and https://en.greatfire.org/https/fonts.googleapis.com | No data on the domain index; the specific URL page did not use the “blocked” headline | The domain index said no tested URLs were filed under that hostname. The page for https://fonts.googleapis.com, part of the mixed googleapis.com domain, said all 3 recent conclusive tests connected normally, and that the last test was “24 d ago” on the day this table was made | Domain index had no test date; the URL page’s relative date was read on 2026-12-12 |
| gstatic.com | https://en.greatfire.org/domain/gstatic.com | Mixed | Of 180 URLs, 10 blocked, 39 disrupted some of the time, 129 loading normally, 2 with no conclusive recent result | 2026-12-10 |
| jsdelivr.net | https://en.greatfire.org/domain/jsdelivr.net | Mixed | Of 168 URLs, 7 blocked, 139 disrupted some of the time, 19 loading normally, 3 with no conclusive recent result | 2026-12-11 |
| cdn.jsdelivr.net | https://en.greatfire.org/https/cdn.jsdelivr.net | The page’s question was answered “Sometimes” | “25% of the last 4 conclusive tests showed interference.” The same page called the HTTP form intermittent, and said the last test was “24 d ago” | Relative date read on 2026-12-12 |
| unpkg.com | https://en.greatfire.org/domain/unpkg.com and https://en.greatfire.org/https/unpkg.com | Mixed on the domain page | Of 39 URLs, 1 blocked, 32 disrupted some of the time, 6 loading normally. The page for https://unpkg.com said recent conclusive tests had connected and that an earlier “partly disrupted” verdict on that URL had been revised | Domain page: 2026-12-10 |
| cdnjs.cloudflare.com | https://en.greatfire.org/domain/cdnjs.cloudflare.com and https://en.greatfire.org/https/cdnjs.cloudflare.com | No data on the domain index | The domain index said no URLs were filed under that hostname. The page for https://cdnjs.cloudflare.com said the one recent conclusive test connected normally, and called the HTTP form intermittent. The parent domain cloudflare.com was “Mixed”: of 256 URLs, 7 blocked, 222 disrupted some of the time, 22 loading normally, 5 inconclusive (https://en.greatfire.org/domain/cloudflare.com) | cloudflare.com latest test shown: 2026-12-12 |
| google-analytics.com | https://en.greatfire.org/domain/google-analytics.com | Mixed | Of 74 URLs, 10 blocked, 27 disrupted some of the time, 37 loading normally. The page said https://google-analytics.com itself was blocked | 2026-12-08 |
| googletagmanager.com | https://en.greatfire.org/domain/googletagmanager.com | All clear | None of 134 URLs with a verdict blocked. The page said https://googletagmanager.com loaded normally | 2026-12-11 |

The last row matters for the checker. A telemetry finding on that host is about a script that may send data off the page, which can raise the personal-information questions in section 2.5. It is not a claim that GreatFire, on this date, reported the host as blocked.

Vendor terms of service are a third kind of statement. On 12 December 2026 the OpenAI, Anthropic, and Gemini region pages cited in section 2.9 did not list mainland China. That is not a GreatFire row and not a PRC statute.

## Appendix C. What official texts say about international networking and network information

Outside commentary sometimes calls a bundle of technical and administrative measures the “Great Firewall”, and in Chinese 防火长城. The official texts read for this appendix do not use either expression. They state rules about who may run an international connection, what information may be made or carried on a network, and what an operator or an authority is to do when prohibited information appears. This appendix paraphrases those rules and quotes only short clauses. It does not say whether any particular foreign website answered on any particular day. That question, as a third-party measurement, is Appendix B.

**International channels.** The *Provisional Regulations on the Administration of International Networking of Computer Information Networks* were issued by State Council Order No. 195 on 1 February 1996, revised on 20 May 1997, and revised again by State Council Order No. 777 on 10 March 2024, the second revision taking effect on 1 May 2024. The Cyberspace Administration’s page still displays the 1997 text, in which Article 6 says that a computer information network which connects internationally must use an international gateway channel (国际出入口信道) provided by the then Ministry of Posts and Telecommunications’ public telecommunications network, and that no unit or individual may establish or use another channel for international networking: [CAC page, posted 6 February 1996](https://www.cac.gov.cn/1996-02/06/c_126468621.htm). The 2024 text, as carried on the Ministry of Commerce’s foreign-law database with the Ministry of Justice named as the source, keeps Article 6 and changes the provider to “the international gateway channel provided by the national public telecommunications network” (国家公用电信网提供的国际出入口信道). The prohibition on establishing or using another channel remains. Article 8 says an access network connects internationally through an interconnecting network. Article 10 says a user who needs international networking does so through an access network. Article 13 says persons engaged in international networking business must not use it to endanger national security or leak state secrets, and must not produce, consult, copy, or disseminate information that harms public order, or obscene information. The 2024 text is at [policy.mofcom.gov.cn, id 99908](https://policy.mofcom.gov.cn/claw/clawContent.shtml?id=99908).

**Telecommunications content rules, and the article number.** In the 2000 State Council Gazette text of the *Telecommunications Regulations* (State Council Order No. 291, 25 September 2000), Article 57 lists information that no organisation or individual may make, copy, publish, or disseminate on a telecommunications network. The nine items run from opposing the basic principles established by the constitution, through endangering national security, subverting state power, undermining national unity, inciting ethnic hatred, undermining religious policy or promoting cults, rumours that disturb social order, obscenity and violence, and insult or defamation, to other content prohibited by laws and administrative regulations. Article 62 of that 2000 text says a telecommunications operator which finds that information obviously falls within Article 57 shall immediately stop transmission, keep records, and report to the relevant state organ. Article 59(1) of the same text prohibits, as disruption of market order, leasing an international dedicated line, privately installing switching equipment, or using another method to operate international telecommunications services, or services to Hong Kong, Macao, and Taiwan, without authorisation. Gazette text: [gov.cn, 2000 gazette](https://www.gov.cn/gongbao/content/2000/content_60507.htm).

The regulations were amended in 2014 and again on 6 February 2016. On the Ministry of Justice database the content list is Article 56, and Article 57 is a different provision, about harming the security of the telecommunications network (altering functions or data, stealing information, and spreading viruses or attacking facilities). The stop-transmission duty for the content list points to Article 56. Citing “Article 57” without the year can therefore point to two different sentences. Justice database text as revised through 2016: [xzfg.moj.gov.cn, LawID 1623](https://xzfg.moj.gov.cn/front/law/detail?LawID=1623).

**Internet information services.** The *Measures for the Administration of Internet Information Services* (State Council Order No. 292, 25 September 2000, revised 8 January 2011) are on the CAC site: [cac.gov.cn, 30 September 2000](https://www.cac.gov.cn/2000-09/30/c_126193701.htm). Article 4 says commercial internet information services require a licence and non-commercial ones require filing, and that without the licence or the filing, one may not provide the service. Article 15 repeats a nine-item list of information that a provider may not make, copy, publish, or disseminate, in the same sequence as the 2000 telecommunications content list. Article 16 says a provider that finds that its site is carrying information that obviously falls within Article 15 shall immediately stop transmission, keep records, and report.

**Cybersecurity Law, including the 2025 renumbering.** The *Cybersecurity Law* was adopted on 7 November 2016 and took effect on 1 June 2017. A page that still displays that text puts cyberspace sovereignty (网络空间主权) in Article 1, the right to use the network and the list of prohibited uses in Article 12, the operator’s duty to stop prohibited user information in Article 47, and the authorities’ duty, for prohibited information that comes from outside the PRC, to notify institutions to take technical and other necessary measures to block dissemination (阻断传播) in Article 50: [SAMR page displaying the 2017 text](https://www.samr.gov.cn/kjxxhs/zcwj/art/2025/art_b79215d735fc4d3181fb6e46ce256976.html).

The Standing Committee amended the law on 28 October 2025, effective 1 January 2026. The decision is on the NPC site and on gov.cn: [npc.gov.cn](http://www.npc.gov.cn/c2/c30834/202510/t20251028_449048.html), [gov.cn, 29 October 2025](https://www.gov.cn/yaowen/liebiao/202510/content_7046194.htm). The CAC republished the amended text on 29 December 2025: [cac.gov.cn](https://www.cac.gov.cn/2025-12/29/c_1768735112911946.htm). In that text Article 1 still includes 维护网络空间主权. The former Article 12 is Article 13. The former Article 47, the operator’s stop-transmission duty, is Article 49. The former Article 50, including the clause on information from outside the PRC, is Article 52. A new Article 12 is about industry self-regulation, not about users’ conduct. Quoting “Article 12” or “Article 50” after 1 January 2026, without saying which text, may cite a sentence the amendment moved.

**Cross-border access services, 2017.** On 17 January 2017 MIIT issued the *Notice on Cleaning Up and Regulating the Internet Network Access Service Market*, 工信部信管函〔2017〕32号, published on 22 January 2017: [miit.gov.cn](https://www.miit.gov.cn/zwgk/zcwj/wjfb/tz/art/2017/art_a940645e940946e1a62cd6c90a4e994e.html). Under “conducting cross-border business in violation of the rules”, it says that without the approval of the telecommunications authority, one may not independently build or lease a dedicated line, including a virtual private network (VPN), or another channel, in order to conduct cross-border business activities. It also says that when a basic telecommunications enterprise leases an international dedicated line, it shall keep a user file and state that the use is only for the user’s internal office work, and that the line may not be used to connect data centres or business platforms inside and outside the mainland in order to operate a telecommunications business. An MIIT question-and-answer of 24 January 2017 says the sentence is aimed at enterprises or individuals without a licence for international communications who lease an international line or a VPN and privately operate a cross-border telecommunications business, and that a foreign-trade or multinational enterprise which needs a cross-border connection for its own office use may lease it from an operator that has lawfully established an international communications gateway: [miit.gov.cn Q&A](https://www.miit.gov.cn/zwgk/zcjd/art/2020/art_6d942fea3c824343bdd1e01f2d6e12af.html). The notice and the answer are about licensing and the purpose of a leased line. They are not, in their own wording, a measurement of which websites open.

**Network information content, 2020.** The *Provisions on the Governance of the Online Information Content Ecosystem* (issued 15 December 2019, effective 1 March 2020) are summarised in section 2.4. Article 6 is the list of illegal information a producer must not make, copy, or publish. Article 7 is a second list, of undesirable information. Text: [cac.gov.cn, 20 December 2019](https://www.cac.gov.cn/2019-12/20/c_1578375159509309.htm).

**Cyberspace sovereignty, in the words of two official texts.** Article 25 of the *National Security Law*, adopted and effective on 1 July 2015, says the state builds a network and information security system, strengthens network management, prevents, stops, and punishes, according to law, network attacks, intrusions, theft of secrets, and the dissemination of illegal and harmful information, and safeguards the state’s cyberspace sovereignty, security, and development interests (维护国家网络空间主权、安全和发展利益): [gov.cn, 1 July 2015](https://www.gov.cn/c16762/2015-07/01/content_2893902.htm).

The *National Cyberspace Security Strategy*, issued by the CAC on 27 December 2016 with the approval of the then Central Leading Group for Cybersecurity and Informatization, uses 网络空间主权 as a stated principle. In the passage headed “respecting and safeguarding cyberspace sovereignty”, the strategy says cyberspace sovereignty is inviolable, that each country may choose its own model of network management, and that a country has the right, according to its national conditions, to make laws and regulations on cyberspace and to take necessary measures according to law to manage information systems and network activities on its territory, to protect those systems from intrusion, interference, attack, and destruction, and to prevent, stop, and punish the dissemination on its network of harmful information that endangers national security and interests. A later task, “resolutely defending cyberspace sovereignty”, says China manages network activities within its sovereignty according to the constitution and laws, and opposes acts that use the network to subvert state power or undermine sovereignty. Text: [cac.gov.cn, 27 December 2016](https://www.cac.gov.cn/2016-12/27/c_1120195926.htm).

These sentences are what those texts say. They do not, by themselves, report the result of a probe to google.com or to github.io. Appendix B is where this guide records that other kind of statement, with the date of the page.

## 9. Disclosure

AI assisted in preparing the draft, and the author reviewed and finalised it.

The diagram in section 0 carries this line: Source: own editing with AI assistance.
