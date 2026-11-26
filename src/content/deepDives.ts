import type { DeepDiveContent, DeepDiveLink } from '@/components/DeepDive';
import type { Locale } from '@/lib/i18n/dictionary';

/**
 * Long-form copy for pages Google reported as "Crawled - currently not
 * indexed" (each had under ~170 words of real content). Every claim here
 * restates something already published elsewhere on the site (the SLA page,
 * About page, case studies) or describes process, not results; do not add
 * new numbers, guarantees or client names without a source.
 */

type Bilingual = Record<Locale, DeepDiveContent>;

const cs = (slug: string, en: [string, string], zh: [string, string]) => ({
  en: { href: `/case-studies/${slug}`, title: en[0], blurb: en[1] } as DeepDiveLink,
  zh: { href: `/case-studies/${slug}`, title: zh[0], blurb: zh[1] } as DeepDiveLink,
});

const CASES = {
  vmware: cs('vmware-to-hyperv-migration',
    ['VMware to Hyper-V Migration', 'Assessing, piloting and moving workloads in waves after a licensing change.'],
    ['VMware 遷移至 Hyper-V', '授權變動後，如何評估、試行並分批遷移工作負載。']),
  ferry: cs('ferry-company-backup-modernization',
    ['Backup Modernization for a Ferry Operator', 'Cleaning up VMware and Veeam backups across three data centers.'],
    ['渡輪公司備份現代化', '整理三個資料中心的 VMware 與 Veeam 備份架構。']),
  privateAi: cs('building-in-house-private-ai-assistant',
    ['Building an In-House Private AI Assistant', 'Open-weight models on hardware the business controls.'],
    ['自建私有 AI 助理', '在企業自有硬體上運行開源權重模型。']),
  bilingual: cs('bilingual-documentation-global-trade',
    ['Bilingual Documentation for Global Trade', 'Why English-Chinese technical content reduces errors.'],
    ['雙語文件助力國際貿易', '中英文技術內容如何減少錯誤。']),
  fortibleed: cs('fortigate-fortibleed-incident-response',
    ['FortiGate Incident Response', 'Containing and investigating a firewall vulnerability under pressure.'],
    ['FortiGate 資安事件應變', '在壓力下圍堵並調查防火牆漏洞。']),
  outage: cs('missing-it-checklist-outage-recovery',
    ['A Missing Checklist and a Full Outage', 'How one undocumented step took a business offline, and the recovery.'],
    ['缺少檢查表導致全面停機', '一個未記錄的步驟如何讓公司停擺，以及復原過程。']),
  supportModel: cs('choosing-it-support-model',
    ['Choosing the Right IT Support Model', 'Managed services vs. on-demand support vs. consulting.'],
    ['選擇合適的 IT 支援模式', '託管服務、按需支援與顧問服務的比較。']),
  documentation: cs('why-businesses-need-it-documentation',
    ['Why Your Business Needs IT Documentation', 'The cheapest insurance against outages and staff turnover.'],
    ['為什麼企業需要 IT 文件', '防範停機與人員流動最便宜的保險。']),
  governance: cs('it-governance-and-standardized-operations',
    ['IT Governance for Growing Businesses', 'A right-sized path to standardized operations.'],
    ['成長型企業的 IT 治理', '適合規模的標準化營運路徑。']),
  remote: cs('network-security-remote-teams',
    ['Network Security for Remote Teams', 'Protecting staff who work outside the office.'],
    ['遠端團隊的網路安全', '保護在辦公室以外工作的員工。']),
  fragmented: cs('fragmented-it-standardized-infrastructure',
    ['From Fragmented IT to Standardized Infrastructure', 'Consolidating tools, accounts and hardware.'],
    ['從零散 IT 到標準化基礎架構', '整合工具、帳號與硬體。']),
  mistakes: cs('top-it-mistakes-small-businesses',
    ['Top 5 IT Mistakes Small Businesses Make', 'Common, avoidable problems and how to fix them.'],
    ['小企業最常犯的 5 個 IT 錯誤', '常見且可避免的問題與解決方法。']),
};

const pick = (lang: 'en' | 'zh', ...items: { en: DeepDiveLink; zh: DeepDiveLink }[]) =>
  items.map((i) => i[lang]);

const siteLink = (href: string, en: [string, string], zh: [string, string]) => ({
  en: { href, title: en[0], blurb: en[1] },
  zh: { href, title: zh[0], blurb: zh[1] },
});

const LINKS = {
  managed: siteLink('/services/managed-services',
    ['Managed IT Services', 'Proactive monitoring and maintenance that prevent most emergencies.'],
    ['託管 IT 服務', '主動監控與維護，預防大多數緊急狀況。']),
  sla: siteLink('/sla',
    ['Service Level Agreement', 'Response times by priority and what the SLA covers.'],
    ['服務等級協議', '各優先等級的回應時間與涵蓋範圍。']),
  webDev: siteLink('/services/website-development',
    ['Website Development', 'New sites built on Next.js with SEO in place from day one.'],
    ['網站開發', '以 Next.js 建置、從第一天就做好 SEO 的新網站。']),
  webOpt: siteLink('/solutions/website-optimization',
    ['Website Optimization', 'Audits and fixes for speed, indexing and conversions.'],
    ['網站優化', '針對速度、收錄與轉換率的檢測與修正。']),
  testimonials: siteLink('/testimonials',
    ['Client Success Stories', 'Including the Kam Ling International Trading website rebuild.'],
    ['客戶成功案例', '包括 Kam Ling International Trading 網站改版專案。']),
};

export const deepDives: Record<string, Bilingual> = {
  // ---------------------------------------------------------------------
  cloudSolutions: {
    en: {
      sections: [
        {
          heading: 'How a Cloud Project Runs',
          paragraphs: [
            'Most cloud problems are planning problems. Before anything moves, we inventory what you run today: servers, line-of-business applications, file shares, email, backups, and the licenses attached to each. That inventory decides what should move, what should stay, and what should simply be retired.',
          ],
          bullets: [
            'Assess: map every workload, its dependencies, and who uses it.',
            'Plan: choose a target for each workload (SaaS, cloud VM, or on-premises) and write the rollback plan before the migration plan.',
            'Pilot: move one low-risk workload first and confirm backups, access and performance.',
            'Migrate in waves: move the rest in small batches outside business hours, testing after each wave.',
            'Operate: hand over documentation, monitoring and cost alerts so the environment stays tidy after we leave.',
          ],
        },
        {
          heading: 'Cloud, Hybrid or On-Premises?',
          paragraphs: [
            'The cloud is not automatically cheaper or safer. Microsoft 365 or Google Workspace is almost always the right home for email and documents. Line-of-business applications, large file archives and anything with predictable, always-on load can cost less on hardware you own. Many small businesses end up hybrid: collaboration in the cloud, a small on-premises server or NAS for specific workloads, and off-site backups for both.',
            'We give you a recommendation per workload with the reasoning written down, so you can see the tradeoff instead of taking a sales pitch on faith.',
          ],
        },
      ],
      faqHeading: 'Cloud Solutions FAQ',
      faqs: [
        { q: 'Do we have to move everything to the cloud at once?', a: 'No. Moving in small waves is safer and lets your team adjust. Some workloads may never need to move at all.' },
        { q: 'Which platforms do you work with?', a: 'Microsoft Azure and Microsoft 365, Google Cloud and Google Workspace, and AWS. We also run on-premises virtualization such as Hyper-V and VMware when keeping a workload local is the better choice.' },
        { q: 'How do you keep cloud costs under control?', a: 'Right-sizing resources, shutting down what is unused, reserved pricing where it makes sense, and budget alerts so a surprise bill is caught in days, not at the end of the month.' },
        { q: 'Are our backups still our responsibility in the cloud?', a: 'Yes. Cloud providers keep their platform running; protecting your data from deletion, ransomware or account compromise is still on you. We set up independent backups and test restores.' },
      ],
      relatedHeading: 'Related Work',
      related: pick('en', CASES.vmware, CASES.ferry, CASES.privateAi, LINKS.managed),
    },
    'zh-TW': {
      sections: [
        {
          heading: '雲端專案如何進行',
          paragraphs: [
            '大多數雲端問題其實是規劃問題。在搬移任何東西之前，我們會先盤點您目前使用的一切：伺服器、業務系統、共用檔案、電子郵件、備份，以及各自的授權。這份清單決定哪些該搬、哪些該留、哪些可以直接淘汰。',
          ],
          bullets: [
            '評估：列出每個工作負載、相依關係與使用者。',
            '規劃：為每個工作負載選定目標（SaaS、雲端虛擬機或本地端），並先寫好回復計畫再寫遷移計畫。',
            '試行：先搬移一個低風險的工作負載，確認備份、存取權限與效能。',
            '分批遷移：其餘部分在非上班時間小批次搬移，每批完成後都進行測試。',
            '維運：交付文件、監控與費用警示，確保環境在交接後依然整齊。',
          ],
        },
        {
          heading: '雲端、混合或本地端？',
          paragraphs: [
            '雲端不一定比較便宜或比較安全。電子郵件與文件幾乎都適合放在 Microsoft 365 或 Google Workspace。業務系統、大型檔案庫以及負載穩定、需要長時間運作的服務，放在自有硬體上往往更省錢。許多小企業最後採用混合架構：協作放雲端，特定工作負載放在小型本地伺服器或 NAS，兩者都有異地備份。',
            '我們會針對每個工作負載提出建議並寫明理由，讓您看清取捨，而不是只聽銷售說法。',
          ],
        },
      ],
      faqHeading: '雲端解決方案常見問題',
      faqs: [
        { q: '一定要一次把所有東西搬上雲端嗎？', a: '不需要。小批次遷移更安全，也讓團隊有時間適應。有些工作負載甚至完全不需要搬。' },
        { q: '你們支援哪些平台？', a: 'Microsoft Azure 與 Microsoft 365、Google Cloud 與 Google Workspace，以及 AWS。若工作負載留在本地更合適，我們也維運 Hyper-V、VMware 等本地虛擬化環境。' },
        { q: '如何控制雲端費用？', a: '調整資源規格、關閉未使用的資源、在合適時使用預留定價，並設定預算警示，讓意外帳單在幾天內就被發現，而不是月底才知道。' },
        { q: '上了雲端後，備份還是我們的責任嗎？', a: '是的。雲端供應商負責平台運作，但防止資料被刪除、勒索軟體或帳號被盜仍是您的責任。我們會建立獨立備份並實際測試還原。' },
      ],
      relatedHeading: '相關案例',
      related: pick('zh', CASES.vmware, CASES.ferry, CASES.privateAi, LINKS.managed),
    },
  },

  // ---------------------------------------------------------------------
  websiteDevelopment: {
    en: {
      sections: [
        {
          heading: 'How We Build Your Website',
          bullets: [
            'Discovery: who the site is for, what you want visitors to do, and which pages and keywords matter most.',
            'Structure and content: a page map, URL plan and copy outline agreed before design starts, so nothing important is left out.',
            'Build: a Next.js and TypeScript site that is fast on phones, accessible, and easy for you to update.',
            'Launch checklist: redirects from old URLs, an XML sitemap, structured data, analytics, and Google Search Console verification, so search rankings are not lost in the move.',
            'After launch: we watch indexing and performance for the first weeks and fix what real traffic reveals.',
          ],
        },
        {
          heading: 'What You Own',
          paragraphs: [
            'You own the domain, the code, the hosting account and the analytics. We set everything up under your accounts and give you access from day one, so you are never locked in to us. If you later want to bring development in-house or move to another provider, the handover is straightforward.',
          ],
        },
        {
          heading: 'Multilingual and International Sites',
          paragraphs: [
            'We build sites that serve customers in more than one language, including English and Traditional or Simplified Chinese. That covers translated navigation and content, the right language signals for search engines, and forms and contact paths that work for international visitors.',
          ],
        },
      ],
      faqHeading: 'Website Development FAQ',
      faqs: [
        { q: 'How long does a new website take?', a: 'It depends mostly on how much content is ready. A small business site with content in hand can launch in a few weeks; a larger or multilingual site takes longer. We give you a dated plan after discovery.' },
        { q: 'Can you rebuild our existing website without losing Google rankings?', a: 'Yes. We map every old URL to its new home with permanent redirects, keep or improve titles and descriptions, and resubmit the sitemap in Search Console at launch.' },
        { q: 'Will we be able to edit the site ourselves?', a: 'Yes. We agree up front how you want to make updates, whether that is editing content files, using a content management system, or sending changes to us.' },
        { q: 'Do you handle hosting and email?', a: 'We set up hosting (typically Vercel) and connect your domain and business email, all in accounts you own.' },
      ],
      relatedHeading: 'Related Work',
      related: pick('en', LINKS.testimonials, CASES.bilingual, LINKS.webOpt),
    },
    'zh-TW': {
      sections: [
        {
          heading: '我們如何打造您的網站',
          bullets: [
            '需求探索：網站的目標對象、希望訪客採取的行動，以及最重要的頁面與關鍵字。',
            '架構與內容：在設計開始前確認頁面地圖、網址規劃與文案大綱，避免遺漏重要內容。',
            '開發：以 Next.js 與 TypeScript 建置，手機上速度快、無障礙友善，而且容易更新。',
            '上線檢查：舊網址轉址、XML 網站地圖、結構化資料、分析工具與 Google Search Console 驗證，確保搬家後不流失搜尋排名。',
            '上線後：前幾週持續追蹤收錄與效能，根據真實流量修正問題。',
          ],
        },
        {
          heading: '所有權屬於您',
          paragraphs: [
            '網域、程式碼、主機帳號與分析資料都屬於您。我們在您的帳號下完成所有設定，並從第一天起提供存取權限，您不會被我們綁住。日後若想改為內部開發或換其他廠商，交接也很簡單。',
          ],
        },
        {
          heading: '多語言與國際網站',
          paragraphs: [
            '我們能打造支援多種語言的網站，包括英文與繁體或簡體中文。內容涵蓋翻譯的導覽與頁面、讓搜尋引擎正確辨識語言的設定，以及適合海外訪客使用的表單與聯絡方式。',
          ],
        },
      ],
      faqHeading: '網站開發常見問題',
      faqs: [
        { q: '建置新網站需要多久？', a: '主要取決於內容準備的程度。內容已備妥的小型企業網站幾週內即可上線；規模較大或多語言的網站需要更久。需求探索後我們會提供有日期的時程表。' },
        { q: '改版現有網站會不會失去 Google 排名？', a: '不會。我們會把每個舊網址以永久轉址對應到新頁面，保留或改善標題與描述，並在上線時於 Search Console 重新提交網站地圖。' },
        { q: '我們可以自己編輯網站嗎？', a: '可以。我們會先確認您希望的更新方式，例如直接編輯內容檔案、使用內容管理系統，或把修改需求交給我們。' },
        { q: '你們負責主機與電子郵件嗎？', a: '我們會設定主機（通常是 Vercel），並連接您的網域與企業電子郵件，全部都在您自己的帳號下。' },
      ],
      relatedHeading: '相關案例',
      related: pick('zh', LINKS.testimonials, CASES.bilingual, LINKS.webOpt),
    },
  },

  // ---------------------------------------------------------------------
  websiteOptimization: {
    en: {
      sections: [
        {
          heading: 'What a Website Audit Covers',
          paragraphs: [
            'An audit starts with data you already have: Google Search Console, your analytics, and the live site itself. We check every page Google knows about, not just the homepage.',
          ],
          bullets: [
            'Indexing: which pages Google has indexed, which it has crawled and skipped, and why.',
            'Technical SEO: titles, descriptions, canonical tags, redirects, sitemap, structured data and broken links.',
            'Speed: Core Web Vitals on real phones, image weight, and scripts that slow pages down.',
            'Accessibility: color contrast, keyboard navigation, form labels and alt text.',
            'Security basics: HTTPS, security headers, and outdated software.',
            'Conversion paths: whether a visitor can find your contact form, phone number or booking link in one or two clicks.',
          ],
        },
        {
          heading: 'How We Prioritize Fixes',
          paragraphs: [
            'You get a ranked list, not a hundred-item report. Each finding states the page, the problem, the fix, and the likely impact. Problems that stop pages from being indexed or stop visitors from contacting you come first; cosmetic issues come last.',
            'We can implement the fixes ourselves or hand the list to your developer. Either way, we recheck the site afterwards so you know each fix actually landed.',
          ],
        },
      ],
      faqHeading: 'Website Optimization FAQ',
      faqs: [
        { q: 'Do you need access to our website code?', a: 'Not for the audit. We work from the public site plus read access to Search Console and analytics. Code access is only needed if you want us to implement the fixes.' },
        { q: 'How soon will we see results in Google?', a: 'Technical fixes are picked up as Google recrawls your pages, which usually takes days to weeks. Ranking improvements from better content take longer, often a few months.' },
        { q: 'Can you optimize a site built on WordPress, Wix or Shopify?', a: 'Yes. Most of the audit is platform-independent. What we can change directly depends on the platform, and we will tell you up front where its limits are.' },
      ],
      relatedHeading: 'Related Services',
      related: pick('en', LINKS.webDev, LINKS.testimonials),
    },
    'zh-TW': {
      sections: [
        {
          heading: '網站檢測涵蓋哪些項目',
          paragraphs: [
            '檢測從您已有的資料開始：Google Search Console、分析工具與網站本身。我們會檢查 Google 已知的每一個頁面，而不只是首頁。',
          ],
          bullets: [
            '收錄：哪些頁面已被 Google 收錄、哪些被抓取但未收錄，以及原因。',
            '技術 SEO：標題、描述、canonical 標籤、轉址、網站地圖、結構化資料與失效連結。',
            '速度：真實手機上的 Core Web Vitals、圖片大小，以及拖慢頁面的程式碼。',
            '無障礙：色彩對比、鍵盤操作、表單標籤與替代文字。',
            '基本安全：HTTPS、安全標頭與過時的軟體。',
            '轉換路徑：訪客能否在一兩次點擊內找到聯絡表單、電話或預約連結。',
          ],
        },
        {
          heading: '我們如何排定修正優先順序',
          paragraphs: [
            '您會拿到一份排序好的清單，而不是上百項的報告。每一項都註明頁面、問題、修正方式與可能的影響。會讓頁面無法被收錄或讓訪客無法聯絡您的問題優先處理，外觀問題排在最後。',
            '修正可以由我們直接執行，也可以交給您的開發人員。無論哪種方式，我們都會在完成後重新檢查，確認每項修正確實生效。',
          ],
        },
      ],
      faqHeading: '網站優化常見問題',
      faqs: [
        { q: '你們需要網站的程式碼權限嗎？', a: '檢測階段不需要。我們使用公開網站，加上 Search Console 與分析工具的唯讀權限即可。只有在您希望我們直接修正時才需要程式碼權限。' },
        { q: '多久能在 Google 看到成效？', a: '技術修正會在 Google 重新抓取頁面時生效，通常需要數天到數週。內容改善帶來的排名提升需要更久，往往是幾個月。' },
        { q: '你們能優化 WordPress、Wix 或 Shopify 網站嗎？', a: '可以。檢測大多與平台無關。能直接修改的範圍取決於平台，我們會事先說明平台的限制。' },
      ],
      relatedHeading: '相關服務',
      related: pick('zh', LINKS.webDev, LINKS.testimonials),
    },
  },

  // ---------------------------------------------------------------------
  industries: {
    en: {
      sections: [
        {
          heading: 'How We Adapt IT to Your Industry',
          paragraphs: [
            'The fundamentals are the same everywhere: reliable networks, tested backups, secure accounts and documentation someone can actually follow. What changes by industry is which systems are critical, how much downtime the business can tolerate, and which compliance or customer expectations apply.',
            'We start every engagement by learning how your business makes money and where an IT failure would hurt most, then design support and security around those points rather than applying a generic checklist.',
          ],
        },
        {
          heading: 'Common Problems We Solve',
          bullets: [
            'Manufacturing and logistics: production or dispatch systems that cannot go down, mixed old and new equipment on one network, and backups of systems nobody fully documented.',
            'Small businesses: an owner or office manager doing IT on the side, accounts shared between staff, and no clear record of passwords, licenses or vendors.',
            'Startups: fast growth on top of quick early decisions, cloud costs creeping up, and security basics such as MFA and device management left for later.',
            'Professional services: confidential client documents, staff working remotely, and practice-management or billing software that must stay available.',
            'International trade: teams and customers in more than one country and language, and documentation that has to be clear in both English and Chinese.',
          ],
        },
      ],
      faqHeading: 'Industries FAQ',
      faqs: [
        { q: 'Do you only work with these industries?', a: 'No. These are the industries we see most often. If your business is not listed, the same approach applies; contact us and describe what you run.' },
        { q: 'Can you work alongside our existing IT person or vendor?', a: 'Yes. Many clients keep an internal IT contact or a software vendor. We fill the gaps, such as networking, security, backups or documentation, and coordinate with them.' },
        { q: 'Where are you located?', a: 'We are based in the Seattle metropolitan area, serving Bellevue, Seattle, Redmond, Kirkland, Issaquah and Sammamish on-site, and clients elsewhere remotely.' },
      ],
      relatedHeading: 'Examples From Our Work',
      related: pick('en', CASES.ferry, CASES.bilingual, CASES.remote, CASES.fragmented),
    },
    'zh-TW': {
      sections: [
        {
          heading: '我們如何依產業調整 IT',
          paragraphs: [
            '基本功在任何產業都一樣：穩定的網路、經過測試的備份、安全的帳號，以及真的有人能照著做的文件。不同產業的差別在於哪些系統最關鍵、企業能承受多久的停機，以及需要符合哪些法規或客戶期望。',
            '每個合作都從了解您的獲利方式、以及 IT 故障會造成最大傷害的地方開始，再依此設計支援與安全措施，而不是套用一份通用清單。',
          ],
        },
        {
          heading: '我們常解決的問題',
          bullets: [
            '製造與物流：不能停機的生產或調度系統、新舊設備混用同一網路，以及沒有人完整記錄過的系統備份。',
            '小型企業：由老闆或行政人員兼任 IT、員工共用帳號，以及沒有清楚記錄的密碼、授權與廠商資訊。',
            '新創公司：建立在早期快速決策上的高速成長、逐漸攀升的雲端費用，以及被延後處理的 MFA、裝置管理等基本安全措施。',
            '專業服務：機密的客戶文件、遠端工作的員工，以及必須持續可用的事務管理或計費軟體。',
            '國際貿易：跨國家、跨語言的團隊與客戶，以及必須同時以英文和中文清楚表達的文件。',
          ],
        },
      ],
      faqHeading: '產業服務常見問題',
      faqs: [
        { q: '你們只服務這些產業嗎？', a: '不是。這些是我們最常接觸的產業。如果您的產業不在列表中，同樣的方法依然適用，歡迎聯絡我們並說明您使用的系統。' },
        { q: '你們可以和我們現有的 IT 人員或廠商合作嗎？', a: '可以。許多客戶保留內部 IT 窗口或軟體廠商，我們負責補足網路、資安、備份或文件等缺口，並與他們協調。' },
        { q: '你們在哪裡？', a: '我們位於西雅圖都會區，到府服務 Bellevue、Seattle、Redmond、Kirkland、Issaquah 與 Sammamish，其他地區則提供遠端服務。' },
      ],
      relatedHeading: '實際案例',
      related: pick('zh', CASES.ferry, CASES.bilingual, CASES.remote, CASES.fragmented),
    },
  },

  // ---------------------------------------------------------------------
  emergency: {
    en: {
      sections: [
        {
          heading: 'What to Do in the First 30 Minutes',
          paragraphs: [
            'What you do before help arrives can decide how much is recoverable. These steps are safe for almost any business:',
          ],
          bullets: [
            'Suspected ransomware or hacking: disconnect affected computers from the network (unplug the cable or turn off Wi-Fi), but do not power them off. Shutting down can destroy evidence and in-memory data.',
            'Do not pay a ransom, reply to the attacker, or run cleanup tools before an expert has looked. Take photos of any ransom note or error message.',
            'Change passwords from a device you trust, starting with email and admin accounts, and turn on multi-factor authentication if it is not already on.',
            'Network or internet outage: check whether the outage is building-wide, restart the modem and router once, and check your internet provider’s status page before calling.',
            'Server or storage failure: stop writing new data to the affected system. Repeated restarts can make a failing disk worse.',
            'Write down a short timeline: what happened, when it started, and what has already been tried.',
          ],
        },
        {
          heading: 'What We Need From You When You Call',
          bullets: [
            'Your name, company, and a phone number we can reach you on.',
            'Which systems are affected and how many people cannot work.',
            'When the problem started and any recent changes, updates or unusual emails.',
            'Who can grant access to the affected systems, on-site or remotely.',
          ],
        },
        {
          heading: 'After the Emergency',
          paragraphs: [
            'Once things are running again, we write up what happened, why, and what would prevent it next time. Most emergencies trace back to a missing backup, an unpatched device or an undocumented process, and fixing those is far cheaper than the next outage.',
          ],
        },
      ],
      faqHeading: 'Emergency Support FAQ',
      faqs: [
        { q: 'Do you help businesses that are not existing clients?', a: 'Yes. Call us and we will tell you honestly whether we can help and how quickly. Existing managed-services clients are covered by the response times in our SLA.' },
        { q: 'Can you work remotely, or do you need to come on-site?', a: 'Many emergencies can be contained remotely within minutes. If hardware, cabling or physical access is involved, we come on-site in the Seattle metropolitan area.' },
        { q: 'What counts as an emergency outside business hours?', a: 'Anything that stops your business from operating or puts data at risk: a full outage, a suspected breach, ransomware, or a critical server failure. Routine requests can wait for business hours.' },
      ],
      relatedHeading: 'Related Reading',
      related: pick('en', CASES.fortibleed, CASES.outage, LINKS.managed, LINKS.sla),
    },
    'zh-TW': {
      sections: [
        {
          heading: '最初 30 分鐘該做什麼',
          paragraphs: [
            '在專家到達前的處置，往往決定了能救回多少。以下步驟幾乎適用於所有企業：',
          ],
          bullets: [
            '疑似勒索軟體或遭駭：將受影響的電腦與網路斷開（拔網路線或關閉 Wi-Fi），但不要關機。關機可能破壞證據與記憶體中的資料。',
            '在專家檢查前，不要支付贖金、回覆攻擊者或執行清除工具。將勒索訊息或錯誤畫面拍照保存。',
            '用一台可信任的裝置更改密碼，先從電子郵件與管理員帳號開始，若尚未啟用多重驗證（MFA）請立即開啟。',
            '網路或上網中斷：確認是否整棟大樓都斷線，重新啟動數據機與路由器一次，並在來電前查看網路供應商的狀態頁面。',
            '伺服器或儲存設備故障：停止寫入新資料。反覆重開機可能讓故障的硬碟惡化。',
            '寫下簡短的時間軸：發生了什麼、何時開始、已經嘗試過哪些處理。',
          ],
        },
        {
          heading: '來電時請提供的資訊',
          bullets: [
            '您的姓名、公司名稱與可聯絡的電話。',
            '受影響的系統，以及有多少人無法工作。',
            '問題開始的時間，以及最近的變更、更新或可疑郵件。',
            '誰能在現場或遠端授權我們存取受影響的系統。',
          ],
        },
        {
          heading: '緊急狀況之後',
          paragraphs: [
            '系統恢復後，我們會整理事件經過、原因，以及下次如何預防。大多數緊急狀況都源自缺少備份、未更新的設備或未記錄的流程，而修正這些問題遠比下一次停機便宜。',
          ],
        },
      ],
      faqHeading: '緊急支援常見問題',
      faqs: [
        { q: '你們會協助非現有客戶的企業嗎？', a: '會。請來電，我們會誠實告訴您能否協助以及多快能處理。現有託管服務客戶適用 SLA 中的回應時間。' },
        { q: '可以遠端處理，還是一定要到現場？', a: '許多緊急狀況可以在幾分鐘內遠端控制住。如果涉及硬體、佈線或需要實體存取，我們會到西雅圖都會區現場處理。' },
        { q: '非上班時間，什麼情況算緊急？', a: '任何讓企業無法運作或使資料面臨風險的狀況：全面停機、疑似入侵、勒索軟體或關鍵伺服器故障。一般需求可以等到上班時間處理。' },
      ],
      relatedHeading: '延伸閱讀',
      related: pick('zh', CASES.fortibleed, CASES.outage, LINKS.managed, LINKS.sla),
    },
  },

  // ---------------------------------------------------------------------
  support: {
    en: {
      sections: [
        {
          heading: 'How to Get Help Faster',
          paragraphs: [
            'A clear first message saves a round of back-and-forth. When you email or fill out the contact form, include:',
          ],
          bullets: [
            'What you were trying to do and what happened instead.',
            'The exact error message, or a screenshot of it.',
            'Which computer, phone or account is affected, and whether anyone else has the same problem.',
            'When it started, and anything that changed around that time, such as an update, a new device or a password change.',
            'How urgent it is: is someone completely blocked, or is there a workaround?',
          ],
        },
        {
          heading: 'How Requests Are Prioritized',
          paragraphs: [
            'We handle requests by business impact, not by the order they arrive. A full outage or security incident comes before a slow printer. Managed-services clients get the priority levels and response times published in our Service Level Agreement; everyone else is helped as quickly as the current workload allows, and we will tell you when to expect an answer.',
          ],
        },
        {
          heading: 'Remote First, On-Site When Needed',
          paragraphs: [
            'Most problems can be solved remotely within the same conversation through secure remote support. When the issue involves hardware, cabling, Wi-Fi coverage or a new office setup, we come on-site in Bellevue, Seattle, Redmond, Kirkland, Issaquah, Sammamish and surrounding communities.',
          ],
        },
      ],
      faqHeading: 'Support FAQ',
      faqs: [
        { q: 'Do I need a managed-services plan to get support?', a: 'No. We also provide on-demand support. A managed plan adds proactive monitoring, maintenance and guaranteed response times.' },
        { q: 'What if something breaks after hours?', a: 'For anything that stops your business or risks your data, call our emergency line. Routine requests are handled during business hours.' },
        { q: 'What do you support?', a: 'Computers and user accounts, Microsoft 365 and Google Workspace, email, file sharing and backups, printers, Wi-Fi and networking equipment, firewalls, servers and common business applications.' },
      ],
      relatedHeading: 'Related Reading',
      related: pick('en', CASES.supportModel, CASES.documentation, LINKS.sla, LINKS.managed),
    },
    'zh-TW': {
      sections: [
        {
          heading: '如何更快獲得協助',
          paragraphs: [
            '第一封訊息寫清楚，就能省下一輪來回確認。透過電子郵件或聯絡表單時，請附上：',
          ],
          bullets: [
            '您原本想做什麼，實際發生了什麼。',
            '完整的錯誤訊息或截圖。',
            '受影響的電腦、手機或帳號，以及是否有其他人遇到同樣問題。',
            '問題開始的時間，以及當時的變更，例如更新、新裝置或更改密碼。',
            '緊急程度：是否有人完全無法工作，還是有替代方法？',
          ],
        },
        {
          heading: '需求如何排定優先順序',
          paragraphs: [
            '我們依據對業務的影響處理需求，而不是依收到的先後順序。全面停機或資安事件會優先於印表機變慢。託管服務客戶適用服務等級協議中公布的優先等級與回應時間；其他客戶則依當下工作量盡快處理，我們也會告知預計回覆時間。',
          ],
        },
        {
          heading: '遠端優先，必要時到府',
          paragraphs: [
            '大多數問題都能在同一次對話中透過安全的遠端支援解決。若涉及硬體、佈線、Wi-Fi 覆蓋或新辦公室建置，我們會到 Bellevue、Seattle、Redmond、Kirkland、Issaquah、Sammamish 及周邊地區現場服務。',
          ],
        },
      ],
      faqHeading: '技術支援常見問題',
      faqs: [
        { q: '一定要簽託管服務才能獲得支援嗎？', a: '不需要。我們也提供按需支援。託管方案另外包含主動監控、定期維護與保證回應時間。' },
        { q: '下班後出問題怎麼辦？', a: '若問題讓企業無法運作或使資料面臨風險，請撥打緊急專線。一般需求會在上班時間處理。' },
        { q: '你們支援哪些項目？', a: '電腦與使用者帳號、Microsoft 365 與 Google Workspace、電子郵件、檔案分享與備份、印表機、Wi-Fi 與網路設備、防火牆、伺服器，以及常見的商業軟體。' },
      ],
      relatedHeading: '延伸閱讀',
      related: pick('zh', CASES.supportModel, CASES.documentation, LINKS.sla, LINKS.managed),
    },
  },

  // ---------------------------------------------------------------------
  sales: {
    en: {
      sections: [
        {
          heading: 'Before Your Discovery Call',
          paragraphs: [
            'You do not need to prepare anything formal. A rough picture helps us use the call well:',
          ],
          bullets: [
            'How many people use computers in your business, and where they work (office, home, or both).',
            'What you rely on day to day: email platform, file storage, key applications, and any servers or network equipment.',
            'What prompted you to reach out: a recent problem, growth, an office move, a security concern, or an IT person leaving.',
            'Any deadlines, such as a lease, a renewal, an audit or a launch date.',
          ],
        },
        {
          heading: 'How Pricing Works',
          paragraphs: [
            'We quote two ways. Projects, such as a migration, a network rebuild or a new website, get a fixed-scope proposal that lists what is included and what is not. Ongoing support is a managed-services plan with predictable monthly pricing sized to your team, and on-demand support is available with no long-term commitment. Either way you see the scope and price in writing before any work starts.',
          ],
        },
        {
          heading: 'Who We Work Best With',
          paragraphs: [
            'Small and growing businesses that need enterprise-grade IT without hiring a full IT department: typically teams that have outgrown doing IT on the side, or that have an internal IT contact who needs senior backup for networking, security and infrastructure.',
          ],
        },
      ],
      faqHeading: 'Sales FAQ',
      faqs: [
        { q: 'Is the consultation really free?', a: 'Yes. The discovery call and the proposal cost nothing, and there is no obligation to proceed.' },
        { q: 'Do you work with businesses outside the Seattle area?', a: 'Yes. On-site work is in the Seattle metropolitan area; consulting, cloud, website and most support work is delivered remotely nationwide.' },
        { q: 'Can we start with a small project before committing to managed services?', a: 'Yes. Many clients start with an assessment or a single project, and decide on ongoing support once they have seen how we work.' },
      ],
      relatedHeading: 'Helpful Before You Decide',
      related: pick('en', CASES.supportModel, CASES.mistakes, CASES.governance, LINKS.sla),
    },
    'zh-TW': {
      sections: [
        {
          heading: '需求探索會議前',
          paragraphs: [
            '您不需要準備正式資料。只要有大致的輪廓，就能讓會議更有效率：',
          ],
          bullets: [
            '公司有多少人使用電腦，以及在哪裡工作（辦公室、家中或兩者）。',
            '日常依賴哪些系統：電子郵件平台、檔案儲存、主要應用程式，以及伺服器或網路設備。',
            '促使您聯絡我們的原因：最近的問題、業務成長、辦公室搬遷、資安疑慮，或 IT 人員離職。',
            '任何期限，例如租約、續約、稽核或上線日期。',
          ],
        },
        {
          heading: '收費方式',
          paragraphs: [
            '我們有兩種報價方式。專案類工作，例如系統遷移、網路重建或新網站，會提供固定範圍的提案，清楚列出包含與不包含的項目。持續性支援則是依團隊規模、每月費用固定可預期的託管服務方案；也可選擇不需長期合約的按需支援。無論哪種方式，開始前您都會看到書面的範圍與價格。',
          ],
        },
        {
          heading: '最適合的合作對象',
          paragraphs: [
            '需要企業級 IT、但不想聘請完整 IT 部門的小型與成長型企業：通常是已經無法再兼職處理 IT 的團隊，或是有內部 IT 窗口、但在網路、資安與基礎架構上需要資深支援的公司。',
          ],
        },
      ],
      faqHeading: '業務諮詢常見問題',
      faqs: [
        { q: '諮詢真的免費嗎？', a: '是的。需求探索會議與提案都不收費，也沒有義務一定要合作。' },
        { q: '你們服務西雅圖以外的企業嗎？', a: '是的。到府服務以西雅圖都會區為主；顧問、雲端、網站與大部分支援工作都可在全美遠端提供。' },
        { q: '可以先從小專案開始，再決定是否簽託管服務嗎？', a: '可以。許多客戶先從評估或單一專案開始，了解我們的做事方式後再決定是否需要持續支援。' },
      ],
      relatedHeading: '決定前值得一讀',
      related: pick('zh', CASES.supportModel, CASES.mistakes, CASES.governance, LINKS.sla),
    },
  },
};
