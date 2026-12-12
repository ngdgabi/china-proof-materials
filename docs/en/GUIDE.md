# Preparing teaching, research, and software materials for use in mainland China

**Author:** Dr. habil. Gábor Dániel Nagy, sociologist-economist, University of Szeged  
**Version date:** 12 December 2026  
**Sources last checked:** 12 December 2026

This is a practical guide for people who write courses, papers, datasets, websites, or software that may be opened in mainland China, assigned with a Chinese partner, translated into Chinese, or placed on a Chinese platform. It is not a guide to one product. It is not legal advice. A lawyer qualified in the People’s Republic of China has to apply these instruments to a real distribution plan.

AI assisted in preparing the draft and the author reviewed and finalised it.

## 0. How to read this guide

Three labels are used throughout, and the checker uses the same three.

**Rule.** A text has been published by a state body and is in force on the date given. The sentence describes what that text says. It does not mean that your file violates it. Scope is everything: many of these instruments apply to a service offered to the mainland public, or to a map, or to a business activity, and not to a PDF on a desk in Szeged.

**Measurement.** A statement about whether a host answers from inside mainland China, or whether a vendor lists mainland China as a supported region. Measurements move. The date is the date of the page used here.

**Interpretive.** A judgment about how a platform moderator, a university teaching office, or a partner’s editor might read a passage. It is not a claim that the passage is unlawful. Where this guide is unsure, it says so.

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
| WeChat, Bilibili, a Chinese journal platform, a Chinese app store | Content review, labeling if the media are synthetic, filing if the app provides an internet information service | — |
| A feature that generates text, image, audio, or video for people in mainland China | The 2023 generative-AI measures, and often the algorithm and labeling rules | The comfortable assumption that “it is only for teaching” |

The useful habit is to keep two editions when the audiences really differ. The international edition keeps the scholarly text. The China edition changes distribution choices: hosts, maps, labels, and a smaller set of sentences. Cutting the international edition in order to simplify the China edition throws away the research record for readers who were never the problem.

## 2. The regulatory layer

### 2.1 Generative artificial intelligence

The *Interim Measures for the Management of Generative Artificial Intelligence Services* were promulgated on 10 July 2023 and took effect on 15 August 2023. The official text is on the central government site, and China Law Translate published an English version on 13 July 2023.

Article 2 applies the measures to the use of generative AI to provide the public in the mainland with generated text, images, audio, video, or other content. The same article says they do not apply where industry associations, enterprises, education and research institutions, and similar bodies research, develop, and use the technology but have not provided generative AI services to that public. Article 22 adds that a provider includes someone who offers the service through a programmable interface. Article 17 sends services with public-opinion attributes or social-mobilisation capacity through a security assessment and through the algorithm-filing rules. Article 20 says that where a service from outside the mainland does not comply, the state cyberspace authority notifies institutions to take technical and other necessary measures.

Article 4 is the content clause. Providing and using a generative service must uphold the core socialist values, and must not generate content that incites subversion of state power or the overthrow of the socialist system, endangers national security and interests or harms the national image, incites splitting the country or undermining national unity and social stability, promotes terrorism or extremism, promotes ethnic hatred or discrimination, or promotes violence, obscenity, or false and harmful information, among other content prohibited by laws and administrative regulations. Those duties sit on providers and users of a covered service. They are not a general index of banned words for a static handout.

A classroom build that never calls a model is outside Article 2. A build that calls a model at runtime for students in China is a different object, and Article 2’s research carve-out has to be read against the fact of a service, not against the word “teaching” on a title page.

The recommended national standard GB/T 45654-2025, *Cybersecurity technology — Basic security requirements for generative artificial intelligence service*, was published on 25 April 2025 and took effect on 1 November 2025. Its Annex A, which is informative, lists 31 safety risks in five groups. Group A.1 is content that violates the core socialist values and has eight items, from inciting subversion to other content prohibited by law. The Center for Security and Emerging Technology at Georgetown published an English translation. The same 31-category structure appears in the earlier technical document TC260-003 of 29 February 2024, also translated by CSET. Both documents are written for service providers and for assessors of training data and model output. Using A.1 as a thesaurus for a history syllabus is an analogy, and this guide marks that analogy as interpretive.

### 2.2 Labeling of AI-generated and synthetic content

Four bodies issued the *Measures for the Labeling of Artificial Intelligence-Generated Synthetic Content* (国信办通字〔2025〕2号) on 7 March 2025. They took effect on 1 September 2025. China Law Translate’s English page is the convenient parallel text. The mandatory standard GB 45438-2025, *Cybersecurity technology — Labeling method for content generated by artificial intelligence*, was published on 28 February 2025 and took effect on the same day as the measures, 1 September 2025.

The measures divide labels into explicit ones, which a person can see or hear, and implicit ones, written into file metadata. Article 4 sets explicit-label expectations for text, audio, images, video, and virtual scenes, in the situations already covered by the deep-synthesis rules, the algorithm rules, and the generative-AI measures. Article 5 requires implicit metadata: that the content is generated or synthetic, the provider’s name or code, and a content number. Article 6 tells platforms that distribute content to check metadata and to add a public prompt. Article 10 tells users who publish synthetic content to declare it and to use the labeling function they are given, and it forbids malicious removal, tampering, forgery, or hiding of labels.

A voice file on a lecturer’s laptop is not, by that fact, any of those services. A synthetic narration uploaded to a Chinese platform, or a feature that generates speech for users, is the case the articles are about. The deep-synthesis provisions, issued on 25 November 2022 and effective on 10 January 2023, already required a noticeable prompt for synthetic voice, face generation, and similar functions that could confuse the public (Article 17), and a technical mark that does not interfere with use (Article 16).

A visible line such as “AI-generated synthetic voice” / “人工智能生成合成语音”, plus a metadata label that follows GB 45438-2025, is the practical pair. The checker can see the words in a text file. It cannot open an MP4 and read its metadata.

### 2.3 Algorithms and deep synthesis

The *Provisions on the Administration of Algorithmic Recommendation in Internet Information Services* were issued on 31 December 2021 and took effect on 1 March 2022. They apply to the use of algorithmic recommendation, including generation-synthesis, personalised push, ranking, retrieval filtering, and scheduling, to provide internet information services inside the PRC. Providers with public-opinion attributes or social-mobilisation capacity file the algorithm. A static site with no recommendation and no generation is not that provider.

The deep-synthesis provisions, cited above, are the more relevant text for synthetic voice and face. They also require real-name registration before a deep-synthesis service lets a user publish information (Article 9), and they tell app stores to check filing and security assessment when a deep-synthesis app is listed (Article 13).

### 2.4 Online information content

The *Provisions on the Governance of the Online Information Content Ecosystem* were issued on 15 December 2019 and took effect on 1 March 2020. They apply to content-ecosystem governance inside the PRC. Article 6 lists illegal information that producers must not create, copy, or publish. The list includes opposing the basic principles of the constitution; endangering national security, leaking state secrets, subverting state power, and undermining national unity; damaging the honour and interests of the state; distorting or insulting heroes and martyrs; promoting terrorism or extremism; inciting ethnic hatred or discrimination; undermining the state’s religious policy or promoting cults and feudal superstition; spreading rumours that disturb economic and social order; obscenity, gambling, and violence; and insult or defamation. Article 7 is a second list, of undesirable rather than illegal information, including misleading headlines, vulgarity, and regional discrimination.

These articles bind producers of online information content in the PRC. A journal article hosted in Europe is not automatically that act. The same phrases are still the ones a Chinese platform’s review will recognise, which is why the checker looks for close wordings and why a China edition should not leave them as unmarked slogans.

### 2.5 Personal information, data, and the network

The Personal Information Protection Law was adopted on 20 August 2021 and took effect on 1 November 2021. A Library of Congress report summarises the extraterritorial triggers in Article 3: processing, outside China, of personal information of people inside China, in order to provide products or services to them, or in order to analyse or assess their conduct. A handout that contains no student data does not do this. A form that collects names of students in China and stores them on a foreign server can.

On 22 March 2024 the Cyberspace Administration published the *Provisions on Promoting and Regulating Cross-border Data Flows*, effective that day. Data collected or produced in international trade, cross-border transport, academic cooperation, and similar activities, and provided abroad without personal information or important data, are exempt from the security assessment, the standard contract, and certification (Article 3). Personal information has volume thresholds and a separate duty to inform and, where the law requires it, to obtain separate consent (Article 10). The numbers are in the order. They should be applied to a real data flow by someone who can see the flow. This guide does not turn them into a compliance worksheet.

The Cybersecurity Law has been in force since 2017. The Standing Committee of the National People’s Congress adopted a decision to amend it on 28 October 2025, effective 1 January 2026. That date is recorded in a WTO trade-concern entry. A law-firm note of 8 January 2026 describes the amendment as adding an artificial-intelligence article, raising penalties, and widening extraterritorial language. The firm’s note is a secondary explanation, not the statute. For a materials project, the practical point is narrower: do not collect personal information you do not need, and do not send telemetry about people in China to a foreign analytics host “because the template had it”.

### 2.6 Maps and borders

The Ministry of Natural Resources issued the *Specification for the Content Representation of Public Maps* (自然资规〔2023〕2号) on 6 February 2023. The notice says it applies from the date of issue and that its term is five years. It regulates public maps and products that carry map graphics. A map of China has to express the territorial extent the specification describes, including Taiwan, the islands of the South China Sea, and Diaoyu Island and its affiliated islands, and boundaries are to follow the State Council’s published standard drawings. Important islands must not be covered by other content. The specification also limits the precision of public maps of places inside China and lists facilities that must not be shown.

A sentence that names a sea is not a map. A cropped image that shows only the mainland coastline is a map, and it is the usual failure. So is a live tile layer from a foreign map service: it raises the content question and, separately, often will not load. The checker looks for border vocabulary and for embed addresses. It does not see pixels. A person has to open the image.

### 2.7 Virtual currency

The People’s Bank of China and seven other departments issued 银发〔2026〕42号 on 6 February 2026, effective that day. The People’s Bank and the China Securities Regulatory Commission both published the text. Sina Finance carried a secondary republication the same day.

The notice says that Bitcoin, Ether, Tether, and similar virtual currencies have no legal-tender status and must not circulate as money. It prohibits, inside the mainland, exchange between legal tender and virtual currency, exchange between virtual currencies, acting as a central counterparty, providing information-intermediation and pricing services, token fundraising, and trading of related financial products. Overseas parties must not illegally provide those services to parties inside the mainland. It tells internet companies not to provide business premises, commercial display, marketing, or paid traffic for the prohibited activities. It tells the market regulator that a registered name or business scope may not contain words such as “虚拟货币”, “加密货币”, “稳定币”, or “现实世界资产代币化”. It continues the shutdown of virtual-currency mining and forbids selling mining machines inside the mainland. Real-world-asset tokenisation inside the mainland is prohibited except where the competent authority has agreed and the activity uses a designated financial infrastructure.

A sentence in an economic-history lecture that says what Bitcoin is, and when the white paper appeared, is not an exchange, a pricing service, or a marketing page. The rule is real, and its scope is narrower than “do not use the word”. The practical risk is a China edition that links to an exchange, shows a live price, explains how to move funds, or reads as a promotion. Platform review often does not pause to draw that distinction. The repair is a short neutral description, with the commercial apparatus removed. It is not a rewritten how-to.

### 2.8 Filing, and where a site is hosted

Non-commercial internet information services provided inside the PRC are filed with the provincial communications administration under the *Measures for the Archival Administration of Non-commercial Internet Information Services* (MIIT Order No. 33, as amended by MIIT Order No. 68 on 18 January 2024). On 21 July 2023 MIIT issued 工信部信管〔2023〕105号, requiring the organiser of a mobile app that provides internet information services inside the PRC to file the app, and forbidding access, store listing, and pre-installation of an unfiled app. Apps in news, publishing, education, film and television, or religion must also submit the competent authority’s approval. The filing number is shown on the app.

An academic page hosted outside China, which a reader in China may or may not be able to open, is not the same act as running a website or an app on mainland infrastructure. Treating every foreign teaching page as an ICP case overreads the measures. A networked app that you distribute through a Chinese store, or a site you host in the mainland, is the filing case. Whether a purely offline app “provides internet information services” is a reading of the notice’s own first sentence; this guide marks that reading as interpretive and leaves it to the lawyer who sees the app.

### 2.9 Services that often do not load

Reachability is not a content offence. It is still the thing that makes a lecture fail at 9:00.

GreatFire’s domain page for github.io, retrieved for this guide on 12 December 2026, showed a latest test on 11 December 2026. Of 1,156 tested URLs, 163 were blocked, 758 were disrupted some of the time, and 129 loaded normally. GitHub’s website and GitHub Pages are different hosts. This guide does not treat them as one fact. Check the tracker again before you promise that a Pages site will open, because the numbers move. The checker flags `github.io` for that reason.

On 12 December 2026 the OpenAI API supported-country list, the Anthropic Supported Regions Policy (the page’s own date was 12 November 2026), and the Gemini API region list did not include mainland China. A teaching app that calls those APIs at runtime will not work there, whatever view one takes of Chinese AI law. The same is true, as a measurement rather than a contract term, of pages that need Google, YouTube, Facebook, Instagram, X, or Wikipedia in order to render. GreatFire’s analyzer is the place to confirm a host on the day you care about. A citation the reader can also find on a source card is a smaller problem than a font or a script the page cannot paint without.

## 3. The content-sensitivity layer

This layer is mostly interpretive. It exists because partners, platforms, and teaching offices review text, and because the published content rules in section 2 use categories that a reviewer will recognise. It is not a list of topics that scholarship must abandon.

### 3.1 Places, events, and organisations that draw review

Taiwan, Tibet, Xinjiang, and Hong Kong can appear in a bibliography as places of publication and in a sociology course as places where people live. They also appear in political claims about status, unrest, and human rights. Public-map rules make Taiwan’s depiction a regulatory question when the object is a map. Platform practice makes the political vocabulary a distribution question even when no statute names the place.

Tiananmen in 1989, and June Fourth, are heavily filtered on mainland platforms. That is a measurement of practice, not a statute that this guide can cite as “the law of 4 June”. A history course that teaches the event should keep it in the international edition and should not assume a mainland platform will display the page.

Falun Gong is a high-sensitivity string for a more specific published reason and a practical one. Article 6 of the 2020 content provisions prohibits producing information that promotes cults (邪教). Chinese authorities classify Falun Gong under that heading. A scholarly description is not the same act as promotion. The name is still a poor candidate for an unmarked sentence in a China edition. The same is true of references to the Dalai Lama, which platforms treat more strictly than the bare word “Tibet”.

The checker’s suggested fix, for all of these, is review and a conscious edition choice. It is not deletion as a default.

### 3.2 Leadership

Naming a current leader is ordinary political science. Insults, rumours, and memes are a frequent reason a platform takes a page down. GB/T 45654-2025’s Annex A.1 includes harm to the national image among the risks assessors look for in generative services. In a China edition, keep analysis sourced and descriptive. The international edition can keep its own voice.

### 3.3 Religion

Teaching religion is not forbidden. Article 6 prohibits content that undermines the state’s religious policy or promotes cults and feudal superstition. The 2023 app-filing notice says that an education or religion app must bring the competent authority’s approval to the filing. A sociology-of-religion syllabus will trip a keyword list constantly. The checker therefore marks generic religious words at info level. Falun Gong and the Dalai Lama stay higher, for the reasons above.

### 3.4 Framings named in the 2013 communiqué known as Document 9

In April 2013 the General Office of the Communist Party’s Central Committee circulated a communiqué on the ideological sphere. It was the ninth such paper that year, so it is called Document 9. The Party did not publish it as law. Mingjing Magazine printed a Chinese text in September 2013. ChinaFile published an English translation on 8 November 2013 and said it was confident the text was authentic. The translation is the text this guide uses. It is an internal Party document. Citing it is not the same thing as citing a statute.

The communiqué tells Party organs to resist seven trends. In the ChinaFile translation they are:

1. Promoting Western constitutional democracy, including separation of powers, a multi-party system, general elections, and an independent judiciary.
2. Promoting “universal values”.
3. Promoting civil society, described as a theory on which individual rights in the social sphere ought to be immune from the state.
4. Promoting neoliberalism, described as “unrestrained economic liberalization, complete privatization, and total marketization” opposed to state regulation.
5. Promoting the West’s idea of journalism, tied to “freedom of the press” where that idea rejects Party discipline over media.
6. Promoting historical nihilism, described as rejecting Party history and the history of the People’s Republic, including by setting the period before Reform and Opening against the period after it.
7. Questioning Reform and Opening and the socialist nature of socialism with Chinese characteristics.

A course in sociology or political economy will use several of these phrases as ordinary terms of art. Document 9 does not repeal that usage outside China. It does tell you how a reviewer formed by this document may hear an endorsing tone. The interpretive repair, in a China edition, is to define the term, to attribute it, and to avoid a sentence that reads as a call to adopt it against the constitutional order. Quoting the communiqué in order to explain it is a reason to mark the line as reviewed, not a reason to pretend the communiqué is a statute.

### 3.5 Anti-state wording, and “exit”

Article 4 of the generative-AI measures and Article 6 of the content-ecosystem provisions do name subversion of state power, overthrow of the socialist system, and undermining national unity. Those are rules, for the producers and services they cover. A seminar text that quotes the article should look like a quotation.

There is no published rule, in the set checked for this guide, that forbids discussing migration or institutional constraint. A narrative that invites the reader to withdraw from a system described as coercive can still be read next to the “national image” and “national security” categories in the generative-AI safety texts. That reading is interpretive. The international edition can keep a precise theoretical term. A China edition can often say “institutional constraint” or “regulatory burden” without changing the empirical claim. The English word “exit” by itself is a terrible signal: it collides with exit codes and buttons. The checker looks for the framing, not the bare word.

### 3.6 What this layer does not say

It does not say that comparative research on constitutions, markets, religion, or media is improper. It does not say that a Chinese translation must flatter anyone. It does not rank countries. It says that distribution into a review system has a vocabulary, that some of that vocabulary is written down in statutes and standards, and that some of it is a matter of how reviewers read. Keeping those two piles apart is the point of the labels in section 0.

## 4. A checklist for any material

Use this on a syllabus, a paper, a slide deck, a dataset card, a website, or an app. Stop at the first column that matches the real audience.

| Question | If the answer is yes |
| --- | --- |
| Will anyone in mainland China be asked to rely on this file? | If no, keep the international edition and stop. |
| Does the file call a generative model, or ship synthetic voice, image, or video? | Decide whether Article 2’s service line is met. If the media will sit on a Chinese platform, add an explicit label and a GB 45438-2025 metadata label. |
| Does the running software request Google, YouTube, a `github.io` page, Wikipedia, X, Facebook, or a foreign analytics host? | Vendor the file, or replace the link with a source card. Remove telemetry from the China build. |
| Does a Chinese-language text come from a machine translation that nobody read? | A native speaker, ideally familiar with mainland usage, reads it before release. Watch 民间, 强制, 退出, 罢工, and similar words that are correct and still politically loud. |
| Is there a map, or a picture of a map? | Open the image. Apply 自然资规〔2023〕2号 or remove the map. |
| Does the China edition explain how to trade virtual currency, show a price, or link to an exchange? | Remove that apparatus. A neutral historical sentence can stay. |
| Do you collect names, emails, or device identifiers of people in China? | Read the PIPL and the 2024 cross-border provisions before the data move, with a lawyer. |
| Will a Chinese store or a mainland server carry the app or the site? | File under 工信部信管〔2023〕105号 or the ICP measures, and bring the extra approval if the service is education or religion. |
| Does the prose endorse a Document 9 category, or use anti-state slogans, rather than define them? | Rewrite the China edition’s tone. Keep the international edition. |
| Have you quoted a statute that itself contains a prohibited phrase? | Mark it as a quotation so a later reader, and the checker, can see that you did. |

## 5. Recommended fixes

**A China edition, not a quieter international text.** Keep the full argument where the audience is not a mainland review. Put distribution changes in a separate build, branch, or folder, and say in the README which one is which.

**Neutral descriptive wording.** Replace a slogan with the claim you can actually defend. “The model treats institutional constraint as a variable” survives contact with a reviewer better than “exit the coercive system”, and it is often the sentence the author meant.

**A person reads the Chinese.** Machine translation is a draft. The reader should be a native speaker. For a mainland edition, a reader who knows mainland public usage will catch words that are lexically correct and politically noisy. Do not ask the model to “avoid censorship” and then ship its output. Ask a person to say whether the Chinese says what you think it says.

**Labels on synthetic media.** Visible label, metadata label, and a line in the documentation that names the tool (for example a speech-synthesis vendor). If you only cite the vendor and do not ship the media, the citation does not need a content label.

**Offline source cards.** For each link a reader in China may not be able to open, keep author, title, date, and a stable identifier (DOI or statute number), and the file itself when you have the rights. The card is a substitute for the network, not a substitute for the citation.

**No blocked runtime dependencies.** Fonts, scripts, map tiles, and analytics belong in the project or not at all. A China build should paint its page with the files it shipped.

**Do not add a workaround that hides the ball.** Do not leave the sensitive sentence in the same build and cover it with a keyword trick. An allow-list mark in the checker is for a line a person has read, such as a quotation of Article 6. It is not a distribution strategy.

## 6. What the checker does

The checker in this repository is a local pattern screen. The web page runs in the browser on files you choose. The command-line tool walks a folder. Neither contacts the network. Rules live in `checker/rules/rules.json`, generated from `checker/rules/build.mjs`, and each rule carries a severity, a status, a rationale, a suggested fix, and dated sources, in Hungarian, English, and simplified Chinese.

It looks for sensitive-topic wording, Document 9 framings, virtual-currency wording, map and border wording, links to hosts that are blocked or contractually unavailable, foreign CDNs, generative-API endpoints and key-shaped strings, telemetry snippets, and synthetic-media wording that lacks a label phrase in the same file. It reads text, Markdown, HTML, JSON, source code, and the text of DOCX, PPTX, and simple PDFs.

It will miss a scanned PDF that has no text layer, a slogan burned into a photograph, a map that is only pixels, and a paraphrase that avoids the listed words. It will also fire on a place name in a bibliography. Word boundaries are there so that “cryptographic” is not “crypto” and “exit code” is not an exit narrative. A line you have reviewed can end with `china-proof-allow: rule.id`, or `china-proof-allow: *` for every rule on that line.

The guide, the rule files, and these READMEs are excluded when you scan this repository with the default allow-list, because they name the topics they teach. Your own folder is not excluded. Run the samples in `checker/samples/` if you want a known positive and a known quiet file.

## 7. Sources

Official and primary pages are listed first inside each row. English translations and trackers are identified as such. All of these addresses were requested while this guide was prepared, on or before 12 December 2026.

| Instrument or page | Date used here | Address |
| --- | --- | --- |
| Interim Measures for the Management of Generative Artificial Intelligence Services (promulgated 2023-07-10, effective 2023-08-15) | Effective 2023-08-15 | https://www.gov.cn/zhengce/zhengceku/202307/content_6891752.htm |
| China Law Translate, English text of those measures | Translation page 2023-07-13 | https://www.chinalawtranslate.com/en/generative-ai-interim/ |
| Measures for the Labeling of AI-Generated Synthetic Content, 国信办通字〔2025〕2号 | Issued 2025-03-07, effective 2025-09-01 | https://www.gov.cn/zhengce/zhengceku/202503/content_7014286.htm |
| China Law Translate, English text of the labeling measures | Translation page | https://www.chinalawtranslate.com/en/ai-labeling/ |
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

Document 9 is not an official publication. The ChinaFile translation is the English text used here, and ChinaFile’s editors wrote that they were confident in it. If a later official text differs, the official text wins, and this section should be revised.

GB/T 45654-2025 is a recommended national standard. Its Annex A is informative. It is aimed at generative-AI service providers. Treating its 31 risks as a style guide for static teaching materials is an analogy. TC260-003 is the 2024 predecessor, not a second statute.

The virtual-currency notice prohibits business activities, marketing, and paid traffic. It does not contain a sentence that says a university lecture may not define Bitcoin. The checker still flags the words, because the dangerous case and the historical sentence share a vocabulary, and because the notice does forbid those words in a registered business scope. That is a rule about registration, reported here so that it is not silently widened into a rule about lectures.

The Library of Congress page that summarises the amended Cybersecurity Law returned an access challenge from the network used to prepare this guide. The amendment’s dates are taken from the WTO record cited above, and the description of its contents from the JunHe note, which is marked as secondary. The Personal Information Protection Law is cited through the Library of Congress’ earlier AI-regulation report, which quotes Article 3’s structure. The Chinese text of that law remains the authority for anyone applying it.

GreatFire’s github.io counts are a snapshot. The Chinese-language page of the same tracker has at times shown figures that differ by a handful of URLs. Quote the page, and the date, rather than a round number from memory.

Nothing in this guide is a prediction of what a particular university teaching office will do. Institutional textbook reviews exist and they differ by school. They are not restated here as if they were national statutes.

## 9. Disclosure

AI assisted in preparing the draft and the author reviewed and finalised it.

The diagram in section 0 carries this line: Source: own editing with AI assistance.
