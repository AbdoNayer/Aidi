(() => {
  "use strict";
  const D = window.AIDI_DATA;
  const $ = (s) => document.querySelector(s);
  const A = [
    "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
  ];
  const slides = [
    "https://unalzirai.com/storage/sliders/June2024/vSStoE42sc7BvdyFkuBB.webp",
    "https://unalzirai.com/storage/sliders/July2024/c2rRUYEOL8eLnTai8sC5.webp",
    "https://unalzirai.com/storage/sliders/June2024/XexoIuVVBQw2ODXLazs7.webp",
  ];
  let heroSwiper = null;
  let brandsSwiper = null;
  let lang = localStorage.getItem("aidi-lang") || "en";
  let path =
    location.hash.slice(1) ||
    location.pathname.split("/").filter(Boolean).pop() ||
    "home";
  if (
    ![
      "home",
      "corporate",
      "categories",
      "gallery",
      "media",
      "catalogs",
      "policies",
      "contact",
    ].includes(path)
  )
    path = "home";
  let slide = 0;
  const t = (o) => (typeof o === "object" ? o?.[lang] || o?.en || "" : o);
  const isAr = () => lang === "ar";
  const title = (k) =>
    ({
      home: isAr() ? "الرئيسية" : "Home",
      corporate: isAr() ? "من نحن" : "Corporate",
      categories: isAr() ? "المنتجات" : "Products",
      gallery: isAr() ? "معرض الصور" : "Gallery",
      media: isAr() ? "المركز الإعلامي" : "Media Center",
      catalogs: isAr() ? "الكتالوجات" : "Catalogues",
      policies: isAr() ? "الجودة والامتثال" : "Quality & compliance",
      contact: isAr() ? "اتصل بنا" : "Contact",
    })[k];
  const nav = () =>
    D.nav
      .map((n) => `<a href="#${n.key}" data-route="${n.key}">${t(n)}</a>`)
      .join("");
  const header = () =>
    `<div class="topbar"><div class="container-x"><span>${isAr() ? "شريككم في السوق الزراعي المصري" : "Your partner in the Egyptian agricultural market"}</span><div><a href="tel:${D.contact.phone.replaceAll(" ", "")}">☎ ${D.contact.phone}</a><a href="mailto:${D.contact.email}">✉ ${D.contact.email}</a></div></div></div><header class="site-header"><div class="container-x header-inner"><a href="#home" class="brand"><b>AIDI<span>.</span></b><small>Agricultural Solutions</small></a><nav class="desktop-nav">${nav()}</nav><div class="header-actions"><button id="lang" class="lang-btn">${isAr() ? "English" : "العربية"}</button><a class="header-cta" href="#contact">${isAr() ? "تواصل معنا" : "Contact us"}</a><button id="mobile" class="mobile-toggle" aria-label="Toggle menu">☰</button></div></div><nav id="mobile-nav" class="mobile-nav hidden">${nav()}</nav></header>`;
  const footer = () =>
    `<footer class="footer"><div class="container-x"><div class="footer-grid"><div><div class="footer-brand">AIDI<span>.</span></div><p>${t(D.brand.tagline)}</p><p class="footer-desc">${isAr() ? "وكيل ومستورد وموزع لمستلزمات الإنتاج الزراعي والمعدات في مصر." : "Exclusive agent, importer and distributor of agricultural inputs and equipment in Egypt."}</p></div><div><h3>${isAr() ? "الصفحات" : "Pages"}</h3><div class="footer-links">${nav()}</div></div><div><h3>${isAr() ? "تواصل معنا" : "Contact"}</h3><a href="mailto:${D.contact.email}">${D.contact.email}</a><a href="${D.contact.whatsapp}" target="_blank">${D.contact.phone}</a><p>${D.contact.address}</p><p>WeChat: ${D.contact.wechat}</p><div class="social-links" aria-label="Social media"><a href="${D.contact.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a><a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook — replace with AIDI profile"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a><a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram — replace with AIDI profile"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a><a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn — replace with AIDI profile"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a><a href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok — replace with AIDI profile"><i class="fa-brands fa-tiktok" aria-hidden="true"></i></a><a href="https://x.com/" target="_blank" rel="noopener" aria-label="X" title="X — replace with AIDI profile"><i class="fa-brands fa-x-twitter" aria-hidden="true"></i></a></div></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} AIDI Agricultural Solutions</span><span>${D.contact.website}</span></div></div></footer>`;
  const hero = () =>
    `<section class="hero-swiper swiper"><div class="swiper-wrapper">${slides.map((src, i) => `<div class="swiper-slide"><div class="hero-slide-bg relative flex h-full w-full items-center overflow-hidden"><img class="hero-image absolute inset-0 h-full w-full object-cover" src="${src}" alt="Agricultural landscape" loading="${i === 0 ? "eager" : "lazy"}"><div class="absolute inset-0 bg-gradient-to-r from-[#032f19]/90 via-[#075d2c]/65 to-black/20"></div><div class="container-x hero-inner relative z-10"><p class="hero-kicker">${[isAr() ? "حلول زراعية متكاملة" : "Integrated agricultural solutions", isAr() ? "شريك محلي موثوق" : "A reliable local partner", isAr() ? "ننمو معًا" : "Growing together"][i]}</p><h1>${[isAr() ? "نضيف قيمة إلى الزراعة" : "Adding value to agriculture", isAr() ? "خبرات عالمية وأثر محلي" : "Global expertise. Local impact.", isAr() ? "شراكات تصنع القيمة" : "Partnerships that create value"][i]}</h1><p>${[isAr() ? "نربط الابتكار الزراعي العالمي بالمزارع المصري من خلال منتجات موثوقة وشراكات طويلة الأمد." : "Connecting global agricultural innovation with Egyptian growers through trusted products and long-term partnerships.", isAr() ? "شريك متخصص في التسجيل والتوزيع والدعم الفني عبر السوق المصري." : "A dedicated partner for registration, distribution and technical support across the Egyptian market.", isAr() ? "نبني شراكات زراعية مستدامة تقوم على الجودة والثقة والخبرة الميدانية." : "Building sustainable agricultural partnerships based on quality, trust and field experience."][i]}</p><a class="primary-btn" href="${i === 1 ? "#corporate" : i === 2 ? "#contact" : "#categories"}">${[isAr() ? "استكشف المنتجات" : "Explore products", isAr() ? "اكتشف أيدي" : "Discover AIDI", isAr() ? "تواصل معنا" : "Contact us"][i]} ↗</a></div></div></div>`).join("")}</div><div class="swiper-pagination"></div><svg class="hero-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 35 C180 85 300 5 480 38 S780 78 960 35 S1260 5 1440 42 V90 H0Z"/><path class="wave-line" d="M0 35 C180 85 300 5 480 38 S780 78 960 35 S1260 5 1440 42"/></svg><div class="hero-brand">AIDI AGRICULTURAL SOLUTIONS</div></section>`;
  const intro = () =>
    `<section class="container-x intro section-pad"><div class="reveal"><span class="eyebrow">${isAr() ? "من نحن" : "Who we are"}</span><h2>${isAr() ? "منتجات تضيف قيمة إلى الزراعة" : "Products that add value to agriculture"}</h2></div><div class="reveal"><p class="lead">${t(D.intro.body)}</p><a class="text-link" href="#corporate">${isAr() ? "تعرف علينا" : "About AIDI"} ↗</a><div class="stats">${D.stats.map((s) => `<div><b>${s.value}</b><small>${isAr() ? s.ar : s.en}</small></div>`).join("")}</div></div></section>`;
  const products = () =>
    `<section class="section-pad products-section"><div class="container-x"><div class="section-heading reveal"><span class="eyebrow">${isAr() ? "حلولنا" : "Our solutions"}</span><h2>${isAr() ? "المنتجات" : "Products"}</h2></div><div class="product-grid">${D.products.map((p, i) => `<a href="#categories" class="product-card reveal"><div class="product-image"><img src="${A[i]}" alt="${isAr() ? p.ar : p.en}"></div><div class="product-content"><h3>${isAr() ? p.ar : p.en}</h3><p>${t(p.desc)}</p><b>${isAr() ? "اكتشف المزيد" : "Explore"} ↗</b></div></a>`).join("")}</div></div></section>`;
  const film = () =>
    `<section class="film-section"><div class="container-x"><div class="section-heading reveal"><span class="eyebrow">${isAr() ? "من قلب الحقول" : "From the field"}</span><h2>${isAr() ? "الزراعة تنمو بالحركة والابتكار" : "Agriculture in motion"}</h2></div></div><div class="film-frame"><video class="agri-film" muted loop playsinline preload="metadata" poster="https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=1920"><source src="https://videos.pexels.com/video-files/3978461/3978461-hd_1920_1080_24fps.mp4" type="video/mp4"></video><div class="film-shade"></div><div class="film-error" hidden>${isAr() ? "تعذر تحميل الفيديو. تحقق من الاتصال أو استبدل رابط MP4 بمصدر مستضاف لديك." : "Video could not be loaded. Check the connection or replace the MP4 source with your hosted video."}</div></div></section>`;
  const closing = () =>
    `<section class="closing-section"><div class="container-x"><h2>${isAr() ? "قيمة تستحقها الأرض" : "Value the land deserves"}</h2><p>${isAr() ? "خبرة ميدانية، واختيار صحيح، وشراكات تدوم." : "Field experience, the right choice and partnerships built to last."}</p></div></section>`;
  const why = () =>
    `<section class="container-x section-pad"><div class="section-heading reveal"><span class="eyebrow">${isAr() ? "لماذا أيدي" : "Why AIDI"}</span><h2>${isAr() ? "شريك واحد من التسجيل إلى المزرعة" : "One accountable partner from registration to farm gate"}</h2></div><div class="why-grid">${D.why.items.map((i) => `<article class="why-card reveal"><span>✳</span><h3>${isAr() ? i.ar : i.en}</h3><p>${isAr() ? i.dAr : i.dEn}</p></article>`).join("")}</div></section>`;
  const partners = () => {
    const cards = D.partners
      .map(([n, u, c]) => {
        const domain = new URL(u).hostname.replace(/^www\./, "");
        return `<a class="partner" href="${u}" target="_blank" rel="noopener noreferrer"><span class="brand-logo-wrap"><img src="https://www.google.com/s2/favicons?domain=${domain}&sz=128" alt="${n} logo" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span class="brand-wordmark" style="display:none">${n}</span></span><b>${n}</b><small>${c}</small></a>`;
      })
      .join("");
    return `<section class="partners-section section-pad"><div class="container-x"><div class="section-heading light reveal"><span class="eyebrow">${isAr() ? "شبكة الشركات والعلامات" : "Our brands"}</span><h2>${isAr() ? "شراكات وخبرات عالمية" : "Global names. Local experience."}</h2><p>${isAr() ? "شركات وعلامات زراعية عالمية ضمن سجل خبراتنا وشبكتنا." : "Global agricultural companies and brands represented in our experience and network."}</p></div><div class="brands-marquee" aria-label="Our brands"><div class="brands-marquee-track"><div class="brands-marquee-group">${cards}</div><div class="brands-marquee-group" aria-hidden="true">${cards}</div></div></div></div></section>`;
  };
  const cta = () =>
    `<section class="cta-section"><div class="container-x cta-inner"><div><span class="eyebrow">${isAr() ? "لنتواصل" : "Let’s talk"}</span><h2>${isAr() ? "هل تبحث عن شريك موثوق في السوق المصري؟" : "Looking for a committed partner in Egypt?"}</h2></div><a class="primary-btn" href="#contact">${isAr() ? "ابدأ التواصل" : "Contact us"} ↗</a></div></section>`;
  const pageHero = (k) =>
    `<section class="page-hero"><div class="container-x"><div class="breadcrumbs"><a href="#home">${isAr() ? "الرئيسية" : "Home"}</a> / ${title(k)}</div><span class="eyebrow">AIDI AGRICULTURAL SOLUTIONS</span><h1>${title(k)}</h1><p>${{ corporate: t(D.intro.body), categories: isAr() ? "أربع فئات متخصصة من مستلزمات الإنتاج الزراعي والتكنولوجيا." : "Four specialized lines of agricultural inputs and technology.", gallery: isAr() ? "مشاهد من الزراعة والحقول والحلول التي نعمل من أجلها." : "Agriculture, fields and the solutions we work for.", media: isAr() ? "المستجدات والمعلومات المؤسسية الخاصة بشركة أيدي للحلول الزراعية." : "Updates and company information from AIDI Agricultural Solutions.", catalogs: isAr() ? "الملف التعريفي ومعلومات المنتجات المتاحة للشركاء." : "Company profile and product information for prospective partners.", policies: isAr() ? "نلتزم بالمسارات القانونية للتسجيل والاستيراد وبالممارسات الزراعية المسؤولة." : "We follow lawful registration and import paths and responsible agricultural practices.", contact: isAr() ? "أرسل نبذة عن منتجاتك والمحاصيل المستهدفة للحصول على تقييم لملاءمة السوق." : "Tell us about your products and target crops to receive a market-fit assessment." }[k]}</p></div></section>`;
  const corporate = () =>
    `<section class="container-x page-content"><div class="split reveal"><div><span class="eyebrow">${isAr() ? "قصتنا" : "Who we are"}</span><h2>${isAr() ? "بوابتك المحلية إلى الابتكار الزراعي العالمي" : "Your local gateway to global agricultural innovation"}</h2><p>${t(D.intro.body)}</p><p>${isAr() ? "تتولى أيدي تعقيدات التسجيل واختيار الموزعين ومخاطر الائتمان والترويج الفني، ليتمكن الشريك من التركيز على المنتج والتوريد بينما نبني السوق." : "AIDI takes on product registration, distributor selection, credit risk and technical promotion, allowing manufacturers to focus on product and supply while we build the market."}</p></div><img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85" alt="Agricultural landscape"></div><div class="vision-grid"><article><span class="eyebrow">${isAr() ? "رؤيتنا" : "Our vision"}</span><h2>${isAr() ? "رؤيتنا" : "Our vision"}</h2><p>${t(D.vision)}</p></article><article><span class="eyebrow">${isAr() ? "رسالتنا" : "Our mission"}</span><h2>${isAr() ? "رسالتنا" : "Our mission"}</h2><p>${t(D.mission)}</p></article></div><div class="founder-block"><span class="eyebrow">${isAr() ? "كلمة المؤسس" : "A word from the founder"}</span><h2>${D.founder.name}</h2><p class="lead">“${t(D.founder.body)}”</p><b>${isAr() ? "المؤسس والرئيس التنفيذي" : "Founder & CEO"}</b><p>${isAr() ? "ماجستير إدارة الأعمال من ESLSCA، وبكالوريوس الزراعة من جامعة المنصورة، وماجستير إدارة التغير المناخي الذكي بجامعة الإسكندرية قيد الدراسة." : "MBA (ESLSCA), BSc in Agriculture (Mansoura University), and MSc in Smart Climate Change Management at Alexandria University (in progress)."}</p></div><div class="reach-block"><span class="eyebrow">${isAr() ? "تغطيتنا" : "Our reach"}</span><h2>${isAr() ? "من قلب الدلتا إلى أنحاء مصر" : "From the heart of the Delta across Egypt"}</h2><p>${t(D.coverage)}</p><div class="regions">${(isAr() ? ["دلتا النيل", "شرق مصر", "غرب مصر"] : ["Nile Delta", "East Egypt", "West Egypt"]).map((x) => `<b>${x}</b>`).join("")}</div></div><div><span class="eyebrow">${isAr() ? "كيف نبدأ" : "How a partnership starts"}</span><h2 class="section-title">${isAr() ? "خطوات الشراكة" : "Partnership process"}</h2><div class="process-grid">${D.process.map((p) => `<article><b>${p[0]}</b><h3>${isAr() ? p[2] : p[1]}</h3><p>${isAr() ? p[4] : p[3]}</p></article>`).join("")}</div></div><div class="partnership-model"><span class="eyebrow">${isAr() ? "نموذج الشراكة" : "Partnership model"}</span><h2>${isAr() ? "مسؤولية واضحة من التسجيل إلى السوق" : "One accountable owner from registration to market"}</h2><div class="vision-grid"><article><h2>${isAr() ? "ما الذي يحصل عليه الشريك" : "What the partner gets"}</h2><ul>${(isAr() ? ["الوصول المباشر إلى الموزعين والمشاتل والمزارع الكبرى.", "إدارة مسار تسجيل المنتجات.", "الاستيراد والتخليص والتسليم.", "عروض حقلية وتدريب للمزارعين.", "تقارير دورية عن السوق."] : ["Direct access to distributors, nurseries and large farms.", "Management of product registration.", "Import, customs clearance and delivery.", "Field demonstrations and grower training.", "Regular market reporting."]).map((x) => `<li>${x}</li>`).join("")}</ul></article><article><h2>${isAr() ? "ما الذي نطلبه من الشريك" : "What we ask of the partner"}</h2><ul>${(isAr() ? ["أسعار تنافسية ومستقرة.", "ملفات فنية ومستندات التسجيل.", "توريد موثوق ومواعيد واضحة.", "تدريب على المنتجات ودعم فني.", "حماية العملاء وفترة حصرية محددة."] : ["Competitive and stable pricing.", "Technical dossiers and registration documents.", "Reliable supply and clear lead times.", "Product training and technical support.", "Lead protection and defined exclusivity."]).map((x) => `<li>${x}</li>`).join("")}</ul></article></div></div><div class="market-leadership"><div><span class="eyebrow">${isAr() ? "الفرصة المصرية" : "The Egyptian opportunity"}</span><h2>${isAr() ? "سوق يحتاج إلى شريك محلي" : "A market that needs a local partner"}</h2><p>${isAr() ? "تجمع مصر قاعدة زراعية كبيرة ومواسم زراعة على مدار العام وقطاعًا متناميًا لتصدير البساتين، ما يزيد الطلب على المدخلات المسجلة والمتوافقة مع حدود المتبقيات وتقنيات المشاتل والمزارع الحديثة." : "Egypt combines a large farming base, year-round growing seasons and an expanding horticulture export sector, increasing demand for registered, residue-compliant inputs and modern nursery and farm technology."}</p><small>${isAr() ? "لم يتضمن ملف الشركة أرقامًا لحجم السوق؛ لذلك لم نضف تقديرات غير موثقة." : "The supplied profile contains no market-size figures; no unsupported estimates are included."}</small></div><div><span class="eyebrow">${isAr() ? "القيادة" : "Leadership"}</span><h2>${isAr() ? "الخبرة المهنية" : "Career history"}</h2><table><tbody>${[
      ["2024–now", "Founder & CEO", "AIDI Agricultural Solutions"],
      ["2017–2026", "Territory Sales Supervisor", "Corteva Agriscience"],
      ["2012–2017", "District Sales Manager", "Shoura Chemicals"],
      ["2010–2011", "Sales Representative", "Agri. 2000 Co."],
    ]
      .map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`)
      .join(
        "",
      )}</tbody></table></div></div><div class="roadmap"><span class="eyebrow">ROADMAP 2027</span><h2>${isAr() ? "من التأسيس إلى الانطلاق" : "From groundwork to market launch"}</h2><p>${isAr() ? "في عام 2027 تنتقل أيدي من مرحلة التأسيس إلى توقيع أولى الشراكات وتنفيذ أولى عمليات الاستيراد." : "In 2027 AIDI moves from groundwork to its first signed partnerships and first imports."}</p><div class="roadmap-grid">${(isAr()
      ? [
          ["01", "التأسيس", "مستندات الشركة والهوية والموقع وقائمة الموردين."],
          ["02", "الشراكات", "اتفاقيات وكالة مع مصنعين مختارين."],
          ["03", "التسجيل", "تسجيل المنتجات والتجارب مع الجهات المصرية."],
          ["04", "الإطلاق", "أول استيراد وتأهيل الموزعين والعروض الحقلية."],
          [
            "05",
            "التكنولوجيا",
            "مشروعات تجريبية لأتمتة المشاتل والتقنيات الزراعية.",
          ],
        ]
      : [
          [
            "01",
            "Foundation",
            "Company documents, brand, website and supplier shortlist.",
          ],
          [
            "02",
            "Partnerships",
            "Agency agreements with selected manufacturers.",
          ],
          [
            "03",
            "Registration",
            "Product registration and trials with Egyptian authorities.",
          ],
          [
            "04",
            "Launch",
            "First imports, distributor onboarding and field demonstrations.",
          ],
          [
            "05",
            "Technology",
            "Pilot nursery automation and agri-technology installations.",
          ],
        ]
    )
      .map(
        (x) =>
          `<article><b>${x[0]}</b><h3>${x[1]}</h3><p>${x[2]}</p></article>`,
      )
      .join("")}</div></div></section>`;
  const categories = () =>
    `<section class="container-x page-content"><div class="product-grid">${D.products.map((p, i) => `<article class="product-card"><div class="product-image"><img src="${A[i]}" alt="${isAr() ? p.ar : p.en}"></div><div class="product-content"><h3>${isAr() ? p.ar : p.en}</h3><p>${t(p.desc)}</p></div></article>`).join("")}</div><div class="brands-block"><h2>${isAr() ? "الشركات والعلامات" : "Brands & manufacturers"}</h2><p>${isAr() ? "الشركات والعلامات التي وردت في ملف الشركة." : "Companies and brands referenced in AIDI’s company profile."}</p><div class="partner-grid light-grid">${D.partners.map(([n, u, c]) => `<a class="partner" href="${u}" target="_blank" rel="noopener noreferrer"><span class="brand-logo-wrap"><img src="https://www.google.com/s2/favicons?domain=${new URL(u).hostname}&sz=128" alt="${n} logo" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span class="brand-wordmark" style="display:none">${n}</span></span><b>${n}</b><small>${c}</small></a>`).join("")}</div></div></section>`;
  const gallery = () =>
    `<section class="container-x page-content"><div class="gallery-grid">${[...slides, ...A.slice(0, 3)].map((s, i) => `<div class="gallery-image reveal"><img src="${s}" alt="Agriculture image ${i + 1}"></div>`).join("")}</div></section>`;
  const media = () =>
    `<section class="container-x page-content"><div class="vision-grid"><article><span class="eyebrow">${isAr() ? "معلومات الشركة" : "Company information"}</span><h2>${isAr() ? "ملف الشركة 2027" : "Company Profile 2027"}</h2><p>${isAr() ? "نبذة عن الشركة ونموذج العمل وخطوط المنتجات وخطة 2027." : "Company overview, operating model, product lines and 2027 roadmap."}</p><a class="text-link" href="#catalogs">${isAr() ? "عرض الكتالوجات" : "View catalogues"} ↗</a></article><article><span class="eyebrow">${isAr() ? "فرص الشراكة" : "Partnership opportunities"}</span><h2>${isAr() ? "التوسع في السوق المصري" : "Growing in the Egyptian market"}</h2><p>${isAr() ? "تواصل مع أيدي لمناقشة المنتجات والمحاصيل المستهدفة وتقييم ملاءمة السوق." : "Contact AIDI to discuss your products, target crops and market fit."}</p><a class="text-link" href="#contact">${isAr() ? "تواصل معنا" : "Contact us"} ↗</a></article></div><p class="muted-note">${isAr() ? "لا يتضمن ملف الشركة الحالي أخبارًا أو مقالات منشورة؛ لذلك لم تتم إضافة أخبار غير موثقة." : "The supplied company profile does not contain published news articles; no unverified news items have been invented."}</p></section>`;
  const catalogs = () =>
    `<section class="container-x page-content"><div class="catalog-card"><div class="catalog-art">AIDI<span>.</span></div><h2>${isAr() ? "الملف التعريفي للشركة 2027" : "Company Profile 2027"}</h2><p>${isAr() ? "الملف التعريفي المقدم عن الشركة. لطلب نسخة، تواصل معنا عبر البريد الإلكتروني." : "The supplied company profile. Contact our team to request a copy."}</p><a class="primary-btn" href="mailto:${D.contact.email}?subject=AIDI%20Company%20Profile%202027">${isAr() ? "اطلب الملف" : "Request profile"} ↗</a></div><div class="catalog-card"><div class="catalog-art">✳</div><h2>${isAr() ? "معلومات المنتجات" : "Product information"}</h2><p>${isAr() ? "تُتاح معلومات المنتجات الفنية والكتالوجات عند تأكيد خطوط المنتجات والشراكات." : "Technical product information and catalogues will be shared as product lines and partnerships are confirmed."}</p><a class="text-link" href="mailto:${D.contact.email}?subject=AIDI%20Product%20Information">${isAr() ? "اطلب المعلومات" : "Request information"} ↗</a></div></section>`;
  const policies = () =>
    `<section class="container-x page-content"><h2 class="section-title">${isAr() ? "قيمنا" : "Our values"}</h2><div class="why-grid">${D.values.map((v) => `<article class="why-card"><h3>${isAr() ? v[1] : v[0]}</h3><p>${isAr() ? v[3] : v[2]}</p></article>`).join("")}</div><div class="compliance"><h2>${isAr() ? "الجودة والامتثال والأخلاقيات" : "Quality, compliance & ethics"}</h2><p>${isAr() ? "لا تتعامل أيدي إلا مع المنتجات التي يمكن تسجيلها واستيرادها وبيعها قانونيًا في مصر، ونوضح للشركاء مبكرًا عندما لا يستوفي المنتج المتطلبات." : "AIDI handles only products that can legally be registered, imported and sold in Egypt, and tells partners early when a product will not clear."}</p><ul>${(isAr() ? ["التسجيل أولًا: لا تتحرك كميات تجارية قبل اتباع مسار التسجيل المصري.", "الانضباط في الاستيراد: الالتزام بقواعد تسجيل المستورد ومجموعات السلع.", "مسؤولية المنتج: اتباع الملصق والمحاصيل المسجلة وممارسات الاستخدام الآمن.", "الوعي بالمتبقيات: اختيار المنتجات التي تلائم حدود المتبقيات المطلوبة.", "النزاهة التجارية: اتفاقيات مكتوبة ووضوح الحصرية والنطاق.", "الاستقلالية: الحفاظ على علاقات الموردين والأسعار وبيانات العملاء بصورة مستقلة."] : ["Registration first: no commercial volumes before the Egyptian registration path.", "Import discipline: follow importer registration and commodity-group rules.", "Product stewardship: follow labels, registered crops and safe-use practice.", "Residue awareness: favour products that fit export-market residue limits.", "Clean commercial conduct: written agreements and clear exclusivity and territory.", "Independence: maintain AIDI’s own supplier relationships, pricing and customer information."]).map((x) => `<li>${x}</li>`).join("")}</ul></div></section>`;
  const contact = () =>
    `<section class="container-x page-content contact-grid"><div><span class="eyebrow">${isAr() ? "لنتحدث" : "Let’s talk"}</span><h2>${isAr() ? "هل تبحث عن شريك ملتزم في مصر؟" : "Looking for a committed partner in Egypt?"}</h2><p>${isAr() ? "أرسل لنا نبذة قصيرة عن منتجاتك والمحاصيل المستهدفة، وسنرد عليك بتقييم لملاءمة السوق." : "Send us a short note on your products and target crops, and we will reply with a market-fit assessment."}</p><div class="contact-list"><p>✉ <a href="mailto:${D.contact.email}">${D.contact.email}</a></p><p>☎ <a href="${D.contact.whatsapp}" target="_blank">${D.contact.phone}</a></p><p>◉ WeChat: ${D.contact.wechat}</p><p>⌖ ${D.contact.address}</p></div><div class="social-links contact-socials" aria-label="Social media"><a href="${D.contact.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a><a href="https://www.facebook.com/" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a><a href="https://www.instagram.com/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram"><i class="fa-brands fa-instagram"></i></a><a href="https://www.linkedin.com/" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a><a href="https://www.tiktok.com/" target="_blank" rel="noopener" aria-label="TikTok" title="TikTok"><i class="fa-brands fa-tiktok"></i></a><a href="https://x.com/" target="_blank" rel="noopener" aria-label="X" title="X"><i class="fa-brands fa-x-twitter"></i></a></div></div><form id="contact-form" class="contact-form"><h3>${isAr() ? "استفسار شراكة" : "Partnership enquiry"}</h3><label>${isAr() ? "اسم الشركة" : "Company name"}<input required name="company"></label><label>${isAr() ? "البريد الإلكتروني" : "Business email"}<input required type="email" name="email"></label><label>${isAr() ? "فئة المنتج" : "Product category"}<select name="category"><option>Crop protection</option><option>Plant nutrition</option><option>Seeds</option><option>Equipment & technology</option></select></label><label>${isAr() ? "الرسالة" : "Message"}<textarea required rows="5" name="message"></textarea></label><button class="primary-btn" type="submit">${isAr() ? "إرسال عبر البريد" : "Send via email"} ↗</button><small>${isAr() ? "يفتح الإرسال برنامج البريد لديك؛ لا يوجد خادم نماذج مهيأ." : "Opens your email client; no form backend is configured."}</small></form></section>`;
  function pageBody() {
    if (path === "home")
      return (
        hero() +
        intro() +
        products() +
        film() +
        why() +
        partners() +
        closing() +
        cta()
      );
    const renderers = {
      corporate,
      categories,
      gallery,
      media,
      catalogs,
      policies,
      contact,
    };
    return pageHero(path) + renderers[path]();
  }
  function render() {
    if (heroSwiper) {
      heroSwiper.destroy(true, true);
      heroSwiper = null;
    }
    if (brandsSwiper) {
      brandsSwiper.destroy(true, true);
      brandsSwiper = null;
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr() ? "rtl" : "ltr";
    document.title = "AIDI Agricultural Solutions";
    $("#app").innerHTML =
      `<div class="loader" id="loader"><div class="loader-brand">AIDI<span>.</span></div><i></i><small>AGRICULTURAL SOLUTIONS</small></div>${header()}<main>${pageBody()}</main>${footer()}<div class="floating-actions" dir="${isAr() ? "rtl" : "ltr"}"><a class="floating-whatsapp" href="${D.contact.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp" title="WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a><button class="back-to-top" id="back-to-top" aria-label="Back to top" title="Back to top"><svg viewBox="0 0 52 52" aria-hidden="true"><circle class="progress-track" cx="26" cy="26" r="23"></circle><circle class="progress-value" cx="26" cy="26" r="23"></circle></svg><span>↑</span></button></div>`;
    setTimeout(() => $("#loader")?.classList.add("done"), 450);
    $("#lang").onclick = () => {
      lang = isAr() ? "en" : "ar";
      localStorage.setItem("aidi-lang", lang);
      render();
    };
    $("#mobile").onclick = () => $("#mobile-nav").classList.toggle("hidden");
    if (window.__aidiScrollHandler)
      window.removeEventListener("scroll", window.__aidiScrollHandler);
    const backTop = $("#back-to-top");
    const ring = $(".progress-value");
    const circumference = 2 * Math.PI * 23;
    if (ring) ring.style.strokeDasharray = String(circumference);
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (ring)
        ring.style.strokeDashoffset = String(circumference * (1 - progress));
      backTop?.classList.toggle("is-visible", window.scrollY > 260);
    };
    window.__aidiScrollHandler = updateScroll;
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    backTop?.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: "smooth" }),
    );
    document.querySelectorAll("[data-route]").forEach((a) =>
      a.addEventListener("click", (e) => {
        e.preventDefault();
        path = a.dataset.route;
        history.pushState({}, "", `#${path}`);
        render();
        scrollTo(0, 0);
      }),
    );
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      if (a.hasAttribute("data-route")) return;
      a.addEventListener("click", (e) => {
        const k = a.getAttribute("href").slice(1);
        if (
          [
            "home",
            "corporate",
            "categories",
            "gallery",
            "media",
            "catalogs",
            "policies",
            "contact",
          ].includes(k)
        ) {
          e.preventDefault();
          path = k;
          history.pushState({}, "", `#${k}`);
          render();
          scrollTo(0, 0);
        }
      });
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    if (document.querySelector(".hero-swiper") && window.Swiper) {
      heroSwiper = new Swiper(".hero-swiper", {
        loop: true,
        effect: "fade",
        fadeEffect: { crossFade: true },
        speed: 1000,
        autoplay: {
          delay: 5600,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        },
        pagination: { el: ".hero-swiper .swiper-pagination", clickable: true },
      });
    }
    const filmVideo = document.querySelector(".agri-film");
    if (filmVideo) {
      const filmError = filmVideo.parentElement.querySelector(".film-error");
      filmVideo.addEventListener("error", () => {
        if (filmError) filmError.hidden = false;
      });
      if ("IntersectionObserver" in window) {
        const filmObserver = new IntersectionObserver(
          (entries) =>
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                filmVideo.muted = true;
                filmVideo.play().catch(() => {
                  if (filmError) filmError.hidden = false;
                });
              } else filmVideo.pause();
            }),
          { threshold: 0.25 },
        );
        filmObserver.observe(filmVideo);
      }
    }
    document.querySelectorAll("#app img").forEach((img) => {
      if (img.closest(".partner")) return;
      img.style.cursor = "zoom-in";
    });
    const form = $("#contact-form");
    if (form)
      form.onsubmit = (e) => {
        e.preventDefault();
        const fd = new FormData(form);
        const body = [...fd.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
        location.href = `mailto:${D.contact.email}?subject=${encodeURIComponent("AIDI Partnership Enquiry")}&body=${encodeURIComponent(body)}`;
      };
  }
  document.addEventListener("click", (e) => {
    const img = e.target.closest && e.target.closest("#app img");
    if (!img || img.closest(".partner") || !window.Fancybox) return;
    e.preventDefault();
    const images = [...document.querySelectorAll("#app img")].filter(
      (node) => !node.closest(".partner"),
    );
    const items = images.map((node) => ({
      src: node.currentSrc || node.src,
      type: "image",
      caption: node.alt || "",
    }));
    Fancybox.show(items, {
      startIndex: images.indexOf(img),
      Toolbar: { display: { left: ["infobar"], right: ["zoom", "close"] } },
      Carousel: { infinite: false },
    });
  });
  window.addEventListener("hashchange", () => {
    const k = location.hash.slice(1);
    if (
      [
        "home",
        "corporate",
        "categories",
        "gallery",
        "media",
        "catalogs",
        "policies",
        "contact",
      ].includes(k)
    ) {
      path = k;
      render();
    }
  });
  window.addEventListener("popstate", () => {
    path = location.hash.slice(1) || "home";
    render();
  });
  render();
})();
