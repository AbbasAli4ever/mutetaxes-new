export type Locale = "en" | "fr" | "es" | "nl" | "pt" | "it";

export const locales: Locale[] = ["en", "fr", "es", "nl", "pt", "it"];

export interface MechCard {
  icon: string;
  h3: string;
  p: string;
}

export interface Stat {
  num: string;
  label: string;
}

export interface Testimonial {
  text: string;
  name: string;
  role: string;
  initials: string;
}

export interface Step {
  num: string;
  h3: string;
  p: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Translation {
  // Nav
  nav_cta: string;

  // Hero
  hero_eyebrow: string;
  hero_h1_pre: string;
  hero_h1_highlight: string;
  hero_h1_post: string;
  hero_sub: string;
  hero_cta: string;
  whatsapp_cta: string;
  book_cta: string;
  hero_micro: string;

  // Pain
  pain_label: string;
  pain_h2_pre: string;
  pain_h2_strike: string;
  pain_h2_post: string;
  pain_p1: string;
  pain_p2: string;
  pain_p3: string;
  pain_box_bad_label: string;
  pain_box_bad_number: string;
  pain_box_bad_detail: string;
  pain_box_good_label: string;
  pain_box_good_number: string;
  pain_box_good_detail: string;
  pain_p4: string;

  // Mechanism
  mech_label: string;
  mech_h2: string;
  mech_lead: string;
  mech_cards: MechCard[];

  // Qualifier
  qual_label: string;
  qual_h2: string;
  qual_sub: string;
  qual_items: string[];
  qual_cta: string;

  // Proof
  proof_label: string;
  proof_h2: string;
  stats: Stat[];
  testimonials: Testimonial[];

  // Process
  process_label: string;
  process_h2: string;
  process_sub: string;
  steps: Step[];

  // Final CTA
  urgency: string;
  cta_h2_pre: string;
  cta_h2_highlight: string;
  cta_h2_post: string;
  cta_sub: string;
  cta_btn: string;
  cta_micro: string;

  // FAQ
  faq_h2: string;
  faqs: FAQ[];

  // Footer
  footer_text: string;
}

// ─── ENGLISH ────────────────────────────────────────────────────────────────
const en: Translation = {
  nav_cta: "Book Free Call",

  hero_eyebrow: "Limited spots available for Q2 2026",
  hero_h1_pre: "What If You Could Legally Keep",
  hero_h1_highlight: "90% More",
  hero_h1_post: "of Every Dollar Your Business Makes?",
  hero_sub:
    "Hundreds of eCommerce entrepreneurs have already restructured through Hong Kong and slashed their tax bill from 25–40% down to nearly zero. Here's how they're doing it — and how we set everything up for you in under 3 weeks.",
  hero_cta: "Register Your Company Now",
  whatsapp_cta: "Chat With Us On WhatsApp",
  book_cta: "Book a Free Consultation",
  hero_micro: "No obligation · 30-minute consultation · Custom to your situation",

  pain_label: "The Problem Nobody Talks About",
  pain_h2_pre: "You Didn't Build Your Business to Hand",
  pain_h2_strike: "30–40%",
  pain_h2_post: "of It to the Government",
  pain_p1:
    "You've spent years perfecting your product, dialing in your ads, and scaling revenue. But every time you look at your tax bill, the same gut-punch hits:",
  pain_p2: "You're paying more in taxes than most people earn in a year.",
  pain_p3:
    "And the worst part? Your competitors — the ones in your same Slack groups and masterminds — they figured this out already. They restructured months ago. They're reinvesting the money you're handing to your government. They're scaling faster, launching new products, building real wealth. While you're still stuck paying the \"honest entrepreneur tax.\"",
  pain_box_bad_label: "What You're Paying Now",
  pain_box_bad_number: "25–40%",
  pain_box_bad_detail: "Corporate + personal tax in most countries",
  pain_box_good_label: "Hong Kong Structure",
  pain_box_good_number: "0–8.25%",
  pain_box_good_detail: "Offshore profits taxed at 0%. First HK$2M at 8.25%.",
  pain_p4:
    "This isn't some grey-area loophole. It's Hong Kong's territorial tax system — one of the most established, respected, and entrepreneur-friendly tax structures on the planet.",

  mech_label: "The Hong Kong Advantage",
  mech_h2: "Why Smart Entrepreneurs Are Moving to a Hong Kong Structure",
  mech_lead:
    "Hong Kong operates on a territorial tax principle: if your revenue is generated outside Hong Kong, your profits are taxed at 0%. For eCommerce businesses selling to customers in the US, Europe, or the Middle East — that's virtually everything you earn.",
  mech_cards: [
    {
      icon: "🏛️",
      h3: "0% Offshore Tax",
      p: "Revenue earned outside HK is not taxed. Period. This is codified law, not a loophole.",
    },
    {
      icon: "🚫",
      h3: "No VAT / No GST",
      p: "Unlike the UK, EU, or Australia — Hong Kong charges zero VAT or sales tax on transactions.",
    },
    {
      icon: "📈",
      h3: "No Capital Gains Tax",
      p: "Sell your brand, exit your company, cash out — and keep the full amount.",
    },
    {
      icon: "🌍",
      h3: "Global Banking Access",
      p: "Open multi-currency business accounts. Accept payments from anywhere. Move money freely.",
    },
    {
      icon: "⚡",
      h3: "Set Up in 2–3 Weeks",
      p: "We handle incorporation, registered address, company secretary, and bank account opening.",
    },
    {
      icon: "🔒",
      h3: "100% Legal & Respected",
      p: "Hong Kong ranks #1 in economic freedom. Banks, PSPs, and payment processors all accept HK entities.",
    },
  ],

  qual_label: "Is This Right For You?",
  qual_h2: "This Is For You If…",
  qual_sub:
    "We don't work with everyone. This only makes sense for a specific type of entrepreneur.",
  qual_items: [
    "You run an eCommerce, SaaS, or digital business that generates revenue from customers outside your home country",
    "You're currently paying 20%+ in corporate or personal income tax — and you're tired of it",
    "You (or your business) are not physically tied to one location — your business goes where you go",
    "You're doing at least $10,000/month in revenue and want to scale faster by keeping more of what you earn",
    "You want a done-for-you setup — incorporation, compliance, bookkeeping, and tax filing handled entirely",
  ],
  qual_cta: "Book Your Free Tax Strategy Call",

  proof_label: "Trusted By Entrepreneurs Worldwide",
  proof_h2: "The Numbers Speak for Themselves",
  stats: [
    { num: "500+", label: "Companies incorporated in Hong Kong" },
    { num: "$12M+", label: "In tax savings for our clients (annually)" },
    { num: "14 Days", label: "Average time from sign-up to fully operational" },
  ],
  testimonials: [
    {
      text: '"I was paying 32% tax in Australia on my Shopify revenue. MuteTaxes moved my entire structure to Hong Kong in two weeks. My effective rate is now under 3%. I wish I\'d done this two years ago."',
      name: "James K.",
      role: "7-figure eCommerce brand, AU → HK",
      initials: "JK",
    },
    {
      text: '"The whole process was surprisingly smooth. They didn\'t just form the company — they set up banking, bookkeeping, annual filing, everything. I just focus on growing my business now."',
      name: "Sarah R.",
      role: "DTC Beauty Brand, UK → HK",
      initials: "SR",
    },
    {
      text: '"As a digital agency owner, I had no physical tie to any country. MuteTaxes showed me I was overpaying by $180K/year. The HK structure was the obvious move."',
      name: "Mustafa O.",
      role: "Digital Agency, UAE → HK",
      initials: "MO",
    },
    {
      text: '"I was skeptical — it sounded too good. But the territorial tax system is real, it\'s legal, and MuteTaxes handled every detail. Best business decision I\'ve made."',
      name: "David L.",
      role: "SaaS Founder, CA → HK",
      initials: "DL",
    },
  ],

  process_label: "How It Works",
  process_h2: "From Overpaying to Optimized in 3 Steps",
  process_sub:
    "We've turned what used to take months of lawyers, accountants, and headaches into a streamlined, done-for-you process.",
  steps: [
    {
      num: "01",
      h3: "Free Strategy Call",
      p: "We analyze your current structure, revenue sources, and tax exposure. You'll walk away with a clear picture of your potential savings — even if you don't work with us.",
    },
    {
      num: "02",
      h3: "Custom Restructuring Plan",
      p: "We design the exact HK company structure, banking setup, and compliance framework tailored to your business. No cookie-cutter templates.",
    },
    {
      num: "03",
      h3: "We Handle Everything",
      p: "Incorporation, registered office, company secretary, bank account opening, ongoing bookkeeping, and annual filing. You focus on growth — we handle the rest.",
    },
  ],

  urgency: "We only onboard 15 new clients per month",
  cta_h2_pre: "Every Month You Wait Is Another Month",
  cta_h2_highlight: "Overpaying",
  cta_h2_post: "in Taxes",
  cta_sub:
    "Schedule a free, no-obligation 30-minute call with one of our tax strategists. We'll map out exactly how much you could save — and whether a Hong Kong structure is the right fit for your business.",
  cta_btn: "Claim Your Free Strategy Session",
  cta_micro: "No credit card required · Free tax savings estimate · Zero pressure",

  faq_h2: "Questions We Get Asked a Lot",
  faqs: [
    {
      q: "Is this actually legal?",
      a: "100%. Hong Kong's territorial tax system is established law — not a loophole, not a grey area. Your offshore profits are simply not subject to Hong Kong tax. This is how thousands of international businesses have operated for decades.",
    },
    {
      q: "Do I need to live in or visit Hong Kong?",
      a: "No. You don't need to relocate, visit, or have any physical presence in Hong Kong. We provide a registered office address, local company secretary, and handle all in-person requirements on your behalf.",
    },
    {
      q: "What about my home country's tax obligations?",
      a: "This depends on your personal tax residency. On our strategy call, we'll review your specific situation and advise on the best approach — which may include adjusting your personal tax residency alongside the corporate restructuring.",
    },
    {
      q: "Can I open a real bank account for the HK company?",
      a: "Yes. We assist with opening multi-currency business bank accounts with established institutions. We also set up payment processor and PSP access so you can accept payments from day one.",
    },
    {
      q: "How much does this cost?",
      a: "Our packages start from a one-time incorporation fee plus a monthly retainer for ongoing compliance, bookkeeping, and filing. Most clients save 10–50x what they pay us in the first year alone. We'll quote you on the strategy call.",
    },
    {
      q: "What if I'm already incorporated somewhere else?",
      a: "No problem. Many of our clients migrate from existing structures in the UK, US, UAE, or other jurisdictions. We'll map out the cleanest transition path for your specific setup.",
    },
  ],

  footer_text:
    "MuteTaxes provides corporate structuring, accounting, and tax optimization services. This page is for informational purposes and does not constitute legal or tax advice. Results vary based on individual circumstances.",
};

// ─── FRENCH ─────────────────────────────────────────────────────────────────
const fr: Translation = {
  nav_cta: "Appel gratuit",

  hero_eyebrow: "Places limitées pour le T2 2026",
  hero_h1_pre: "Et si vous pouviez légalement conserver",
  hero_h1_highlight: "90% de plus",
  hero_h1_post: "de chaque euro que votre entreprise génère ?",
  hero_sub:
    "Des centaines d'entrepreneurs eCommerce ont déjà restructuré via Hong Kong et réduit leur charge fiscale de 25–40% à quasiment zéro. Voici comment ils font — et comment nous mettons tout en place pour vous en moins de 3 semaines.",
  hero_cta: "Enregistrez votre société maintenant",
  whatsapp_cta: "Discutez avec nous sur WhatsApp",
  book_cta: "Réservez une consultation gratuite",
  hero_micro: "Sans engagement · Consultation de 30 minutes · Adaptée à votre situation",

  pain_label: "Le problème dont personne ne parle",
  pain_h2_pre: "Vous n'avez pas construit votre entreprise pour donner",
  pain_h2_strike: "30–40%",
  pain_h2_post: "au gouvernement",
  pain_p1:
    "Vous avez passé des années à perfectionner votre produit, optimiser vos publicités et développer votre chiffre d'affaires. Mais à chaque fois que vous voyez votre avis d'imposition, le même coup de massue :",
  pain_p2: "Vous payez plus d'impôts que ce que la plupart des gens gagnent en un an.",
  pain_p3:
    "Et le pire ? Vos concurrents — ceux de vos mêmes groupes Slack et masterminds — ont déjà compris. Ils ont restructuré il y a des mois. Ils réinvestissent l'argent que vous donnez au gouvernement. Ils scalent plus vite, lancent de nouveaux produits, construisent une vraie richesse. Pendant que vous continuez à payer la « taxe de l'entrepreneur honnête ».",
  pain_box_bad_label: "Ce que vous payez actuellement",
  pain_box_bad_number: "25–40%",
  pain_box_bad_detail: "Impôt sur les sociétés + revenus dans la plupart des pays",
  pain_box_good_label: "Structure Hong Kong",
  pain_box_good_number: "0–8.25%",
  pain_box_good_detail: "Profits offshore taxés à 0%. Premiers HK$2M à 8,25%.",
  pain_p4:
    "Ce n'est pas une zone grise. C'est le système fiscal territorial de Hong Kong — l'une des structures fiscales les plus établies, respectées et favorables aux entrepreneurs au monde.",

  mech_label: "L'avantage Hong Kong",
  mech_h2: "Pourquoi les entrepreneurs intelligents choisissent une structure à Hong Kong",
  mech_lead:
    "Hong Kong applique le principe fiscal territorial : si votre chiffre d'affaires est généré en dehors de Hong Kong, vos bénéfices sont taxés à 0%. Pour les entreprises eCommerce vendant aux États-Unis, en Europe ou au Moyen-Orient — c'est pratiquement tout ce que vous gagnez.",
  mech_cards: [
    {
      icon: "🏛️",
      h3: "0% d'impôt offshore",
      p: "Les revenus générés hors de HK ne sont pas taxés. Point final. C'est la loi en vigueur, pas une faille.",
    },
    {
      icon: "🚫",
      h3: "Pas de TVA / Pas de GST",
      p: "Contrairement au Royaume-Uni, à l'UE ou à l'Australie — Hong Kong n'applique aucune TVA ni taxe sur les ventes.",
    },
    {
      icon: "📈",
      h3: "Pas d'impôt sur les plus-values",
      p: "Vendez votre marque, cédez votre entreprise, encaissez — et gardez la totalité du montant.",
    },
    {
      icon: "🌍",
      h3: "Accès bancaire mondial",
      p: "Ouvrez des comptes professionnels multidevises. Acceptez des paiements du monde entier. Transférez librement vos fonds.",
    },
    {
      icon: "⚡",
      h3: "Mise en place en 2–3 semaines",
      p: "Nous gérons la création, l'adresse enregistrée, le secrétaire de société et l'ouverture du compte bancaire.",
    },
    {
      icon: "🔒",
      h3: "100% légal et reconnu",
      p: "Hong Kong est classée n°1 en liberté économique. Les banques, PSP et processeurs de paiement acceptent les entités HK.",
    },
  ],

  qual_label: "Est-ce fait pour vous ?",
  qual_h2: "C'est pour vous si…",
  qual_sub:
    "Nous ne travaillons pas avec tout le monde. Cela ne fait sens que pour un type d'entrepreneur spécifique.",
  qual_items: [
    "Vous dirigez une entreprise eCommerce, SaaS ou digitale qui génère du chiffre d'affaires avec des clients hors de votre pays de résidence",
    "Vous payez actuellement plus de 20% d'impôt sur les sociétés ou sur le revenu — et vous en avez assez",
    "Vous (ou votre entreprise) n'êtes pas physiquement lié à un seul endroit — votre business vous suit partout",
    "Vous réalisez au moins 10 000 $/mois de chiffre d'affaires et vous voulez scaler plus vite en gardant davantage",
    "Vous voulez une solution clé en main — création, conformité, comptabilité et déclarations fiscales entièrement gérées",
  ],
  qual_cta: "Réservez votre appel stratégique gratuit",

  proof_label: "La confiance d'entrepreneurs du monde entier",
  proof_h2: "Les chiffres parlent d'eux-mêmes",
  stats: [
    { num: "500+", label: "Entreprises créées à Hong Kong" },
    { num: "12M$+", label: "D'économies fiscales annuelles pour nos clients" },
    { num: "14 jours", label: "Délai moyen de l'inscription à la mise en service" },
  ],
  testimonials: [
    {
      text: "« Je payais 32% d'impôts en Australie sur mon CA Shopify. MuteTaxes a transféré toute ma structure à Hong Kong en deux semaines. Mon taux effectif est maintenant inférieur à 3%. J'aurais aimé le faire il y a deux ans. »",
      name: "James K.",
      role: "Marque eCommerce à 7 chiffres, AU → HK",
      initials: "JK",
    },
    {
      text: "« Le processus entier a été étonnamment fluide. Ils n'ont pas seulement créé la société — ils ont mis en place la banque, la comptabilité, les déclarations annuelles, tout. Je me concentre uniquement sur la croissance de mon business maintenant. »",
      name: "Sarah R.",
      role: "Marque beauté DTC, UK → HK",
      initials: "SR",
    },
    {
      text: "« En tant que propriétaire d'agence digitale, je n'étais lié physiquement à aucun pays. MuteTaxes m'a montré que je surpayais de 180 000 $/an. La structure HK était l'évidence. »",
      name: "Mustafa O.",
      role: "Agence digitale, EAU → HK",
      initials: "MO",
    },
    {
      text: "« J'étais sceptique — ça semblait trop beau. Mais le système fiscal territorial est réel, c'est légal, et MuteTaxes a géré chaque détail. La meilleure décision business que j'ai prise. »",
      name: "David L.",
      role: "Fondateur SaaS, CA → HK",
      initials: "DL",
    },
  ],

  process_label: "Comment ça marche",
  process_h2: "De la surcharge fiscale à l'optimisation en 3 étapes",
  process_sub:
    "Nous avons transformé un processus qui prenait des mois avec des avocats, comptables et maux de tête en un service clé en main et optimisé.",
  steps: [
    {
      num: "01",
      h3: "Appel stratégique gratuit",
      p: "Nous analysons votre structure actuelle, vos sources de revenus et votre exposition fiscale. Vous repartirez avec une vision claire de vos économies potentielles — même si vous ne travaillez pas avec nous.",
    },
    {
      num: "02",
      h3: "Plan de restructuration sur mesure",
      p: "Nous concevons la structure HK exacte, le setup bancaire et le cadre de conformité adaptés à votre entreprise. Pas de modèles standards.",
    },
    {
      num: "03",
      h3: "Nous nous occupons de tout",
      p: "Création de société, siège social, secrétaire de société, ouverture de compte bancaire, comptabilité continue et déclarations annuelles. Vous vous concentrez sur la croissance — nous gérons le reste.",
    },
  ],

  urgency: "Nous n'acceptons que 15 nouveaux clients par mois",
  cta_h2_pre: "Chaque mois d'attente est un mois de plus où vous",
  cta_h2_highlight: "surpayez",
  cta_h2_post: "vos impôts",
  cta_sub:
    "Planifiez un appel gratuit et sans engagement de 30 minutes avec l'un de nos stratèges fiscaux. Nous vous montrerons exactement combien vous pourriez économiser — et si une structure Hong Kong convient à votre entreprise.",
  cta_btn: "Réservez votre session stratégique gratuite",
  cta_micro: "Pas de carte de crédit · Estimation gratuite · Zéro pression",

  faq_h2: "Questions fréquentes",
  faqs: [
    {
      q: "Est-ce vraiment légal ?",
      a: "100%. Le système fiscal territorial de Hong Kong est une loi établie — pas une faille, pas une zone grise. Vos profits offshore ne sont tout simplement pas soumis à l'impôt hongkongais. C'est ainsi que des milliers d'entreprises internationales fonctionnent depuis des décennies.",
    },
    {
      q: "Dois-je vivre à Hong Kong ou m'y rendre ?",
      a: "Non. Vous n'avez pas besoin de déménager, de visiter ou d'avoir une présence physique à Hong Kong. Nous fournissons une adresse de bureau enregistrée, un secrétaire de société local et gérons toutes les exigences sur place en votre nom.",
    },
    {
      q: "Qu'en est-il de mes obligations fiscales dans mon pays d'origine ?",
      a: "Cela dépend de votre résidence fiscale personnelle. Lors de notre appel stratégique, nous examinerons votre situation spécifique et vous conseillerons sur la meilleure approche — qui peut inclure un ajustement de votre résidence fiscale personnelle en parallèle de la restructuration d'entreprise.",
    },
    {
      q: "Puis-je ouvrir un vrai compte bancaire pour la société HK ?",
      a: "Oui. Nous vous assistons dans l'ouverture de comptes bancaires professionnels multidevises auprès d'institutions établies. Nous mettons également en place l'accès aux processeurs de paiement et PSP pour que vous puissiez accepter des paiements dès le premier jour.",
    },
    {
      q: "Combien ça coûte ?",
      a: "Nos forfaits commencent par des frais de création uniques plus un abonnement mensuel pour la conformité continue, la comptabilité et les déclarations. La plupart des clients économisent 10 à 50 fois ce qu'ils nous paient dès la première année. Nous vous ferons un devis personnalisé lors de l'appel stratégique.",
    },
    {
      q: "Et si je suis déjà enregistré ailleurs ?",
      a: "Aucun problème. Beaucoup de nos clients migrent depuis des structures existantes au Royaume-Uni, aux États-Unis, aux EAU ou dans d'autres juridictions. Nous planifions le chemin de transition le plus propre pour votre situation spécifique.",
    },
  ],

  footer_text:
    "MuteTaxes fournit des services de structuration d'entreprise, de comptabilité et d'optimisation fiscale. Cette page est à titre informatif et ne constitue pas un conseil juridique ou fiscal. Les résultats varient selon les situations individuelles.",
};

// ─── SPANISH ─────────────────────────────────────────────────────────────────
const es: Translation = {
  nav_cta: "Llamada gratuita",

  hero_eyebrow: "Plazas limitadas para el T2 2026",
  hero_h1_pre: "¿Y si pudieras quedarte legalmente con el",
  hero_h1_highlight: "90% más",
  hero_h1_post: "de cada dólar que genera tu negocio?",
  hero_sub:
    "Cientos de emprendedores de eCommerce ya se han reestructurado a través de Hong Kong y han reducido su carga fiscal del 25–40% a casi cero. Así es como lo hacen — y cómo lo configuramos todo para ti en menos de 3 semanas.",
  hero_cta: "Registra tu empresa ahora",
  whatsapp_cta: "Chatea con nosotros en WhatsApp",
  book_cta: "Reserva una consulta gratuita",
  hero_micro: "Sin compromiso · Consulta de 30 minutos · Personalizada a tu situación",

  pain_label: "El problema del que nadie habla",
  pain_h2_pre: "No construiste tu negocio para entregar el",
  pain_h2_strike: "30–40%",
  pain_h2_post: "al gobierno",
  pain_p1:
    "Has pasado años perfeccionando tu producto, optimizando tus anuncios y escalando tus ingresos. Pero cada vez que miras tu declaración fiscal, el mismo golpe en el estómago:",
  pain_p2: "Estás pagando más en impuestos de lo que la mayoría de la gente gana en un año.",
  pain_p3:
    "¿Y lo peor? Tus competidores — los de tus mismos grupos de Slack y masterminds — ya lo descubrieron. Se reestructuraron hace meses. Están reinvirtiendo el dinero que tú le das a tu gobierno. Escalan más rápido, lanzan nuevos productos, construyen riqueza real. Mientras tú sigues atascado pagando el \"impuesto del emprendedor honesto\".",
  pain_box_bad_label: "Lo que pagas ahora",
  pain_box_bad_number: "25–40%",
  pain_box_bad_detail: "Impuesto de sociedades + renta en la mayoría de países",
  pain_box_good_label: "Estructura Hong Kong",
  pain_box_good_number: "0–8.25%",
  pain_box_good_detail: "Beneficios offshore gravados al 0%. Primeros HK$2M al 8,25%.",
  pain_p4:
    "Esto no es una laguna jurídica en zona gris. Es el sistema fiscal territorial de Hong Kong — una de las estructuras fiscales más establecidas, respetadas y favorables al emprendedor del planeta.",

  mech_label: "La ventaja de Hong Kong",
  mech_h2: "Por qué los emprendedores inteligentes eligen una estructura en Hong Kong",
  mech_lead:
    "Hong Kong opera bajo el principio fiscal territorial: si tus ingresos se generan fuera de Hong Kong, tus beneficios se gravan al 0%. Para los negocios de eCommerce que venden a clientes en EEUU, Europa o Oriente Medio — eso es prácticamente todo lo que ganas.",
  mech_cards: [
    {
      icon: "🏛️",
      h3: "0% de impuesto offshore",
      p: "Los ingresos generados fuera de HK no están gravados. Punto. Esto es ley codificada, no un vacío legal.",
    },
    {
      icon: "🚫",
      h3: "Sin IVA / Sin GST",
      p: "A diferencia del Reino Unido, la UE o Australia — Hong Kong no aplica ningún IVA ni impuesto sobre ventas.",
    },
    {
      icon: "📈",
      h3: "Sin impuesto sobre ganancias de capital",
      p: "Vende tu marca, sal de tu empresa, cobra — y quédate con el importe completo.",
    },
    {
      icon: "🌍",
      h3: "Acceso bancario global",
      p: "Abre cuentas empresariales multidivisa. Acepta pagos de cualquier lugar. Mueve dinero libremente.",
    },
    {
      icon: "⚡",
      h3: "Configurado en 2–3 semanas",
      p: "Gestionamos la constitución, domicilio registrado, secretario de empresa y apertura de cuenta bancaria.",
    },
    {
      icon: "🔒",
      h3: "100% legal y reconocido",
      p: "Hong Kong ocupa el puesto n.º 1 en libertad económica. Bancos, PSPs y procesadores de pagos aceptan entidades HK.",
    },
  ],

  qual_label: "¿Es esto para ti?",
  qual_h2: "Esto es para ti si…",
  qual_sub:
    "No trabajamos con todo el mundo. Esto solo tiene sentido para un tipo específico de emprendedor.",
  qual_items: [
    "Gestionas un negocio de eCommerce, SaaS o digital que genera ingresos de clientes fuera de tu país de origen",
    "Actualmente pagas más del 20% en impuesto de sociedades o renta — y ya estás harto",
    "Tú (o tu empresa) no estáis físicamente vinculados a una sola ubicación — tu negocio va donde tú vas",
    "Facturas al menos 10.000 $/mes y quieres escalar más rápido conservando más de lo que ganas",
    "Quieres una solución llave en mano — constitución, cumplimiento, contabilidad y declaraciones fiscales gestionadas al completo",
  ],
  qual_cta: "Reserva tu llamada estratégica gratuita",

  proof_label: "Con la confianza de emprendedores de todo el mundo",
  proof_h2: "Los números hablan por sí solos",
  stats: [
    { num: "500+", label: "Empresas constituidas en Hong Kong" },
    { num: "$12M+", label: "En ahorro fiscal para nuestros clientes (anualmente)" },
    { num: "14 días", label: "Tiempo medio desde el registro hasta estar operativo" },
  ],
  testimonials: [
    {
      text: '"Pagaba un 32% de impuestos en Australia sobre mis ingresos de Shopify. MuteTaxes trasladó toda mi estructura a Hong Kong en dos semanas. Mi tipo efectivo es ahora inferior al 3%. Ojalá lo hubiera hecho hace dos años."',
      name: "James K.",
      role: "Marca eCommerce de 7 cifras, AU → HK",
      initials: "JK",
    },
    {
      text: '"Todo el proceso fue sorprendentemente fluido. No solo crearon la empresa — configuraron la banca, la contabilidad, las declaraciones anuales, todo. Ahora solo me centro en hacer crecer mi negocio."',
      name: "Sarah R.",
      role: "Marca de belleza DTC, UK → HK",
      initials: "SR",
    },
    {
      text: '"Como propietario de una agencia digital, no tenía ningún vínculo físico con ningún país. MuteTaxes me mostró que estaba pagando de más 180K$/año. La estructura HK era la decisión obvia."',
      name: "Mustafa O.",
      role: "Agencia digital, EAU → HK",
      initials: "MO",
    },
    {
      text: '"Era escéptico — parecía demasiado bueno. Pero el sistema fiscal territorial es real, es legal, y MuteTaxes gestionó cada detalle. La mejor decisión empresarial que he tomado."',
      name: "David L.",
      role: "Fundador de SaaS, CA → HK",
      initials: "DL",
    },
  ],

  process_label: "Cómo funciona",
  process_h2: "De pagar de más a optimizado en 3 pasos",
  process_sub:
    "Hemos convertido lo que antes llevaba meses de abogados, contables y dolores de cabeza en un proceso ágil y llave en mano.",
  steps: [
    {
      num: "01",
      h3: "Llamada estratégica gratuita",
      p: "Analizamos tu estructura actual, fuentes de ingresos y exposición fiscal. Te irás con una imagen clara de tu ahorro potencial — incluso si no trabajas con nosotros.",
    },
    {
      num: "02",
      h3: "Plan de reestructuración personalizado",
      p: "Diseñamos la estructura exacta de empresa HK, configuración bancaria y marco de cumplimiento adaptados a tu negocio. Sin plantillas genéricas.",
    },
    {
      num: "03",
      h3: "Nos encargamos de todo",
      p: "Constitución, domicilio registrado, secretario de empresa, apertura de cuenta bancaria, contabilidad continua y declaraciones anuales. Tú te centras en crecer — nosotros nos ocupamos del resto.",
    },
  ],

  urgency: "Solo incorporamos 15 nuevos clientes al mes",
  cta_h2_pre: "Cada mes que esperas es otro mes que",
  cta_h2_highlight: "pagas de más",
  cta_h2_post: "en impuestos",
  cta_sub:
    "Programa una llamada gratuita y sin compromiso de 30 minutos con uno de nuestros estrategas fiscales. Trazaremos exactamente cuánto podrías ahorrar — y si una estructura en Hong Kong es la opción adecuada para tu negocio.",
  cta_btn: "Reserva tu sesión estratégica gratuita",
  cta_micro: "Sin tarjeta de crédito · Estimación de ahorro fiscal gratuita · Cero presión",

  faq_h2: "Preguntas frecuentes",
  faqs: [
    {
      q: "¿Es esto realmente legal?",
      a: "100%. El sistema fiscal territorial de Hong Kong es ley establecida — no un vacío legal, no una zona gris. Tus beneficios offshore simplemente no están sujetos al impuesto de Hong Kong. Así es como miles de empresas internacionales han operado durante décadas.",
    },
    {
      q: "¿Necesito vivir o visitar Hong Kong?",
      a: "No. No necesitas reubicarte, visitar ni tener ninguna presencia física en Hong Kong. Proporcionamos una dirección de oficina registrada, secretario de empresa local y gestionamos todos los requisitos presenciales en tu nombre.",
    },
    {
      q: "¿Qué pasa con mis obligaciones fiscales en mi país de origen?",
      a: "Depende de tu residencia fiscal personal. En nuestra llamada estratégica, revisaremos tu situación específica y te asesoraremos sobre el mejor enfoque — que puede incluir ajustar tu residencia fiscal personal junto con la reestructuración corporativa.",
    },
    {
      q: "¿Puedo abrir una cuenta bancaria real para la empresa HK?",
      a: "Sí. Te ayudamos a abrir cuentas bancarias empresariales multidivisa con instituciones establecidas. También configuramos el acceso a procesadores de pago y PSP para que puedas aceptar pagos desde el primer día.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "Nuestros paquetes comienzan con una tarifa única de constitución más un retainer mensual para el cumplimiento continuo, contabilidad y declaraciones. La mayoría de los clientes ahorran entre 10 y 50 veces lo que nos pagan solo en el primer año. Te presupuestaremos en la llamada estratégica.",
    },
    {
      q: "¿Y si ya estoy constituido en otro lugar?",
      a: "Sin problema. Muchos de nuestros clientes migran desde estructuras existentes en el Reino Unido, EEUU, EAU u otras jurisdicciones. Trazaremos el camino de transición más limpio para tu configuración específica.",
    },
  ],

  footer_text:
    "MuteTaxes ofrece servicios de estructuración empresarial, contabilidad y optimización fiscal. Esta página es solo informativa y no constituye asesoramiento legal o fiscal. Los resultados varían según las circunstancias individuales.",
};

// ─── DUTCH ───────────────────────────────────────────────────────────────────
const nl: Translation = {
  nav_cta: "Gratis gesprek",

  hero_eyebrow: "Beperkt aantal plaatsen voor Q2 2026",
  hero_h1_pre: "Wat als je legaal",
  hero_h1_highlight: "90% meer",
  hero_h1_post: "zou kunnen behouden van elke euro die je verdient?",
  hero_sub:
    "Honderden eCommerce-ondernemers hebben al geherstructureerd via Hongkong en hun belastingdruk verlaagd van 25–40% naar vrijwel nul. Zo doen zij het — en zo regelen wij alles voor jou in minder dan 3 weken.",
  hero_cta: "Registreer uw bedrijf nu",
  whatsapp_cta: "Chat met ons op WhatsApp",
  book_cta: "Boek een gratis consultatie",
  hero_micro: "Vrijblijvend · 30 minuten · Op maat voor jouw situatie",

  pain_label: "Het probleem waar niemand over praat",
  pain_h2_pre: "Je hebt je bedrijf niet opgebouwd om",
  pain_h2_strike: "30–40%",
  pain_h2_post: "af te staan aan de overheid",
  pain_p1:
    "Je hebt jaren besteed aan het perfectioneren van je product, optimaliseren van je advertenties en het opschalen van omzet. Maar elke keer dat je je belastingaanslag ziet, is er diezelfde stomp in je maag:",
  pain_p2: "Je betaalt meer belasting dan de meeste mensen in een jaar verdienen.",
  pain_p3:
    "En het ergste? Je concurrenten — die in dezelfde Slack-groepen en masterminds zitten — hebben dit al uitgevogeld. Ze hebben maanden geleden geherstructureerd. Ze herinvesteren het geld dat jij aan de overheid geeft. Ze schalen sneller, lanceren nieuwe producten, bouwen echte rijkdom op. Terwijl jij nog steeds vast zit met het betalen van de \"eerlijke ondernemersbelasting\".",
  pain_box_bad_label: "Wat je nu betaalt",
  pain_box_bad_number: "25–40%",
  pain_box_bad_detail: "Vennootschaps- + inkomstenbelasting in de meeste landen",
  pain_box_good_label: "Hongkong-structuur",
  pain_box_good_number: "0–8.25%",
  pain_box_good_detail: "Offshore winst belast tegen 0%. Eerste HK$2M tegen 8,25%.",
  pain_p4:
    "Dit is geen grijze-zone maas in de wet. Dit is het territoriale belastingstelsel van Hongkong — een van de meest gevestigde, gerespecteerde en ondernemersvriendelijke belastingstructuren ter wereld.",

  mech_label: "Het Hongkong-voordeel",
  mech_h2: "Waarom slimme ondernemers kiezen voor een Hongkong-structuur",
  mech_lead:
    "Hongkong hanteert een territoriaal belastingprincipe: als je omzet buiten Hongkong wordt gegenereerd, worden je winsten belast tegen 0%. Voor eCommerce-bedrijven die verkopen aan klanten in de VS, Europa of het Midden-Oosten — dat is vrijwel alles wat je verdient.",
  mech_cards: [
    {
      icon: "🏛️",
      h3: "0% offshore-belasting",
      p: "Omzet buiten HK wordt niet belast. Punt. Dit is gecodificeerde wet, geen maas.",
    },
    {
      icon: "🚫",
      h3: "Geen BTW / Geen GST",
      p: "Anders dan in het VK, de EU of Australië — Hongkong heft geen BTW of omzetbelasting op transacties.",
    },
    {
      icon: "📈",
      h3: "Geen vermogenswinstbelasting",
      p: "Verkoop je merk, verlaat je bedrijf, neem geld op — en houd het volledige bedrag.",
    },
    {
      icon: "🌍",
      h3: "Wereldwijde banktoegang",
      p: "Open multivaluta zakelijke rekeningen. Accepteer betalingen van overal. Beweeg geld vrij.",
    },
    {
      icon: "⚡",
      h3: "Opgezet in 2–3 weken",
      p: "Wij regelen oprichting, geregistreerd adres, company secretary en opening bankrekening.",
    },
    {
      icon: "🔒",
      h3: "100% legaal & erkend",
      p: "Hongkong staat #1 op economische vrijheid. Banken, PSP's en betalingsverwerkers accepteren HK-entiteiten.",
    },
  ],

  qual_label: "Is dit geschikt voor jou?",
  qual_h2: "Dit is voor jou als…",
  qual_sub:
    "We werken niet met iedereen. Dit is alleen zinvol voor een specifiek type ondernemer.",
  qual_items: [
    "Je runt een eCommerce-, SaaS- of digitaal bedrijf dat omzet genereert bij klanten buiten je thuisland",
    "Je betaalt momenteel meer dan 20% vennootschaps- of inkomstenbelasting — en je bent er klaar mee",
    "Jij (of je bedrijf) bent niet fysiek gebonden aan één locatie — je bedrijf gaat mee waar jij gaat",
    "Je doet minimaal $10.000/maand omzet en wil sneller schalen door meer te behouden van wat je verdient",
    "Je wilt een kant-en-klare oplossing — oprichting, compliance, boekhouding en belastingaangifte volledig geregeld",
  ],
  qual_cta: "Boek je gratis strategiegesprek",

  proof_label: "Vertrouwd door ondernemers wereldwijd",
  proof_h2: "De cijfers spreken voor zich",
  stats: [
    { num: "500+", label: "Bedrijven opgericht in Hongkong" },
    { num: "$12M+", label: "Aan belastingbesparingen voor onze klanten (jaarlijks)" },
    { num: "14 dagen", label: "Gemiddelde tijd van aanmelding tot volledig operationeel" },
  ],
  testimonials: [
    {
      text: '"Ik betaalde 32% belasting in Australië over mijn Shopify-omzet. MuteTaxes verplaatste mijn hele structuur naar Hongkong in twee weken. Mijn effectieve tarief is nu onder de 3%. Ik had dit twee jaar geleden willen doen."',
      name: "James K.",
      role: "7-cijferig eCommerce-merk, AU → HK",
      initials: "JK",
    },
    {
      text: '"Het hele proces verliep verrassend soepel. Ze richtten niet alleen de onderneming op — ze regelden ook bankieren, boekhouding, jaarlijkse aangifte, alles. Ik focus nu gewoon op het laten groeien van mijn bedrijf."',
      name: "Sarah R.",
      role: "DTC Beauty Brand, UK → HK",
      initials: "SR",
    },
    {
      text: '"Als eigenaar van een digitaal bureau had ik geen fysieke binding met enig land. MuteTaxes liet me zien dat ik $180K/jaar te veel betaalde. De HK-structuur was de voor de hand liggende stap."',
      name: "Mustafa O.",
      role: "Digitaal bureau, VAE → HK",
      initials: "MO",
    },
    {
      text: '"Ik was sceptisch — het klonk te goed. Maar het territoriale belastingstelsel is echt, het is legaal, en MuteTaxes regelde elk detail. Beste zakelijke beslissing die ik heb gemaakt."',
      name: "David L.",
      role: "SaaS-oprichter, CA → HK",
      initials: "DL",
    },
  ],

  process_label: "Hoe het werkt",
  process_h2: "Van te veel betalen naar geoptimaliseerd in 3 stappen",
  process_sub:
    "We hebben wat vroeger maanden aan advocaten, accountants en hoofdpijn kostte omgezet in een gestroomlijnd, kant-en-klaar proces.",
  steps: [
    {
      num: "01",
      h3: "Gratis strategiegesprek",
      p: "We analyseren je huidige structuur, inkomstenbronnen en fiscale blootstelling. Je vertrekt met een duidelijk beeld van je potentiële besparingen — ook als je niet met ons werkt.",
    },
    {
      num: "02",
      h3: "Maatwerk herstructureringsplan",
      p: "We ontwerpen de exacte HK-bedrijfsstructuur, bankopstelling en compliance-kader op maat voor jouw bedrijf. Geen standaard sjablonen.",
    },
    {
      num: "03",
      h3: "Wij regelen alles",
      p: "Oprichting, geregistreerd kantoor, company secretary, opening bankrekening, doorlopende boekhouding en jaarlijkse aangifte. Jij richt je op groei — wij regelen de rest.",
    },
  ],

  urgency: "We nemen slechts 15 nieuwe klanten per maand aan",
  cta_h2_pre: "Elke maand dat je wacht is een maand dat je",
  cta_h2_highlight: "te veel belasting",
  cta_h2_post: "betaalt",
  cta_sub:
    "Plan een gratis, vrijblijvend gesprek van 30 minuten met een van onze belastingstrategisten. We brengen precies in kaart hoeveel je zou kunnen besparen — en of een Hongkong-structuur de juiste keuze is voor jouw bedrijf.",
  cta_btn: "Claim je gratis strategiesessie",
  cta_micro: "Geen creditcard vereist · Gratis belastingbesparingsschatting · Nul druk",

  faq_h2: "Veelgestelde vragen",
  faqs: [
    {
      q: "Is dit echt legaal?",
      a: "100%. Het territoriale belastingstelsel van Hongkong is gevestigde wet — geen maas, geen grijs gebied. Je offshore-winsten zijn simpelweg niet onderworpen aan Hongkongse belasting. Zo hebben duizenden internationale bedrijven al decennialang geopereerd.",
    },
    {
      q: "Moet ik in Hongkong wonen of er naartoe gaan?",
      a: "Nee. Je hoeft niet te verhuizen, te bezoeken of enige fysieke aanwezigheid te hebben in Hongkong. Wij bieden een geregistreerd kantooradres, lokale company secretary en regelen alle persoonlijke vereisten namens jou.",
    },
    {
      q: "Wat met mijn belastingverplichtingen in mijn thuisland?",
      a: "Dit hangt af van je persoonlijke fiscale woonplaats. In ons strategiegesprek bespreken we jouw specifieke situatie en adviseren we over de beste aanpak — wat kan inhouden dat je persoonlijke fiscale woonplaats wordt aangepast naast de bedrijfsherstructurering.",
    },
    {
      q: "Kan ik een echte bankrekening openen voor het HK-bedrijf?",
      a: "Ja. We helpen bij het openen van multivaluta zakelijke bankrekeningen bij gevestigde instellingen. We regelen ook toegang tot betalingsverwerkers en PSP's zodat je vanaf dag één betalingen kunt accepteren.",
    },
    {
      q: "Hoeveel kost dit?",
      a: "Onze pakketten starten met een eenmalige oprichtingsvergoeding plus een maandelijks retainer voor doorlopende compliance, boekhouding en aangifte. De meeste klanten besparen 10–50x wat ze ons betalen in het eerste jaar alleen. We geven je een offerte tijdens het strategiegesprek.",
    },
    {
      q: "Wat als ik al ergens anders ben ingeschreven?",
      a: "Geen probleem. Veel van onze klanten migreren vanuit bestaande structuren in het VK, de VS, de VAE of andere rechtsgebieden. We stippelen het schoonste transitiepad uit voor jouw specifieke opzet.",
    },
  ],

  footer_text:
    "MuteTaxes biedt bedrijfsstructurering, boekhouding en belastingoptimalisatie. Deze pagina is alleen voor informatieve doeleinden en vormt geen juridisch of fiscaal advies. Resultaten variëren per individuele situatie.",
};

// ─── PORTUGUESE ──────────────────────────────────────────────────────────────
const pt: Translation = {
  nav_cta: "Chamada gratuita",

  hero_eyebrow: "Vagas limitadas para o T2 2026",
  hero_h1_pre: "E se você pudesse legalmente manter",
  hero_h1_highlight: "90% a mais",
  hero_h1_post: "de cada dólar que o seu negócio gera?",
  hero_sub:
    "Centenas de empreendedores de eCommerce já se reestruturaram através de Hong Kong e reduziram sua carga tributária de 25–40% para quase zero. Veja como eles fazem — e como configuramos tudo para você em menos de 3 semanas.",
  hero_cta: "Registre sua empresa agora",
  whatsapp_cta: "Fale conosco no WhatsApp",
  book_cta: "Agende uma consulta gratuita",
  hero_micro: "Sem compromisso · Consulta de 30 minutos · Personalizada para sua situação",

  pain_label: "O problema de que ninguém fala",
  pain_h2_pre: "Você não construiu seu negócio para entregar",
  pain_h2_strike: "30–40%",
  pain_h2_post: "ao governo",
  pain_p1:
    "Você passou anos aperfeiçoando seu produto, ajustando seus anúncios e escalando sua receita. Mas toda vez que você olha para sua fatura de impostos, o mesmo golpe no estômago:",
  pain_p2: "Você está pagando mais em impostos do que a maioria das pessoas ganha em um ano.",
  pain_p3:
    "E a pior parte? Seus concorrentes — os mesmos grupos de Slack e masterminds — já descobriram isso. Eles se reestruturaram há meses. Estão reinvestindo o dinheiro que você está entregando ao governo. Escalam mais rápido, lançam novos produtos, constroem riqueza real. Enquanto você ainda fica preso pagando o \"imposto do empreendedor honesto\".",
  pain_box_bad_label: "O que você paga agora",
  pain_box_bad_number: "25–40%",
  pain_box_bad_detail: "Imposto corporativo + renda na maioria dos países",
  pain_box_good_label: "Estrutura Hong Kong",
  pain_box_good_number: "0–8.25%",
  pain_box_good_detail: "Lucros offshore tributados em 0%. Primeiros HK$2M em 8,25%.",
  pain_p4:
    "Isso não é uma brecha jurídica em zona cinzenta. É o sistema tributário territorial de Hong Kong — uma das estruturas fiscais mais estabelecidas, respeitadas e favoráveis a empreendedores do planeta.",

  mech_label: "A vantagem de Hong Kong",
  mech_h2: "Por que empreendedores inteligentes escolhem uma estrutura em Hong Kong",
  mech_lead:
    "Hong Kong opera sob o princípio tributário territorial: se sua receita é gerada fora de Hong Kong, seus lucros são tributados em 0%. Para negócios de eCommerce que vendem para clientes nos EUA, Europa ou Oriente Médio — isso é praticamente tudo que você ganha.",
  mech_cards: [
    {
      icon: "🏛️",
      h3: "0% de imposto offshore",
      p: "Receita gerada fora de HK não é tributada. Ponto final. Isso é lei codificada, não uma brecha.",
    },
    {
      icon: "🚫",
      h3: "Sem IVA / Sem GST",
      p: "Ao contrário do Reino Unido, UE ou Austrália — Hong Kong não cobra IVA nem imposto sobre vendas nas transações.",
    },
    {
      icon: "📈",
      h3: "Sem imposto sobre ganhos de capital",
      p: "Venda sua marca, saia da empresa, receba — e fique com o valor integral.",
    },
    {
      icon: "🌍",
      h3: "Acesso bancário global",
      p: "Abra contas empresariais em múltiplas moedas. Aceite pagamentos de qualquer lugar. Mova dinheiro livremente.",
    },
    {
      icon: "⚡",
      h3: "Configurado em 2–3 semanas",
      p: "Cuidamos da incorporação, endereço registrado, secretário da empresa e abertura de conta bancária.",
    },
    {
      icon: "🔒",
      h3: "100% legal e reconhecido",
      p: "Hong Kong ocupa o 1º lugar em liberdade econômica. Bancos, PSPs e processadores de pagamento aceitam entidades HK.",
    },
  ],

  qual_label: "Isso é para você?",
  qual_h2: "Isso é para você se…",
  qual_sub:
    "Não trabalhamos com todo mundo. Isso só faz sentido para um tipo específico de empreendedor.",
  qual_items: [
    "Você administra um negócio de eCommerce, SaaS ou digital que gera receita de clientes fora do seu país de origem",
    "Você está pagando mais de 20% em imposto corporativo ou de renda — e está cansado disso",
    "Você (ou seu negócio) não está fisicamente vinculado a um local — seu negócio vai onde você vai",
    "Você faz pelo menos $10.000/mês em receita e quer escalar mais rápido mantendo mais do que ganha",
    "Você quer uma solução pronta — incorporação, conformidade, contabilidade e declaração fiscal totalmente gerenciadas",
  ],
  qual_cta: "Agende sua chamada estratégica gratuita",

  proof_label: "Com a confiança de empreendedores do mundo todo",
  proof_h2: "Os números falam por si",
  stats: [
    { num: "500+", label: "Empresas incorporadas em Hong Kong" },
    { num: "$12M+", label: "Em economia fiscal para nossos clientes (anualmente)" },
    { num: "14 dias", label: "Tempo médio do cadastro até estar totalmente operacional" },
  ],
  testimonials: [
    {
      text: '"Eu pagava 32% de impostos na Austrália sobre minha receita do Shopify. MuteTaxes transferiu toda a minha estrutura para Hong Kong em duas semanas. Minha alíquota efetiva agora é inferior a 3%. Eu gostaria de ter feito isso dois anos atrás."',
      name: "James K.",
      role: "Marca eCommerce de 7 dígitos, AU → HK",
      initials: "JK",
    },
    {
      text: '"Todo o processo foi surpreendentemente tranquilo. Eles não apenas abriram a empresa — configuraram banco, contabilidade, declaração anual, tudo. Agora só foco em fazer o meu negócio crescer."',
      name: "Sarah R.",
      role: "Marca de beleza DTC, UK → HK",
      initials: "SR",
    },
    {
      text: '"Como dono de uma agência digital, não tinha vínculo físico com nenhum país. MuteTaxes me mostrou que eu estava pagando $180K/ano a mais. A estrutura HK foi a escolha óbvia."',
      name: "Mustafa O.",
      role: "Agência digital, EAU → HK",
      initials: "MO",
    },
    {
      text: '"Estava cético — parecia bom demais. Mas o sistema tributário territorial é real, é legal, e MuteTaxes cuidou de cada detalhe. Melhor decisão empresarial que já tomei."',
      name: "David L.",
      role: "Fundador de SaaS, CA → HK",
      initials: "DL",
    },
  ],

  process_label: "Como funciona",
  process_h2: "De pagar demais a otimizado em 3 passos",
  process_sub:
    "Transformamos o que costumava levar meses de advogados, contadores e dores de cabeça em um processo simplificado e completo.",
  steps: [
    {
      num: "01",
      h3: "Chamada estratégica gratuita",
      p: "Analisamos sua estrutura atual, fontes de receita e exposição fiscal. Você sairá com uma visão clara da sua economia potencial — mesmo que não trabalhe conosco.",
    },
    {
      num: "02",
      h3: "Plano de reestruturação personalizado",
      p: "Desenhamos a estrutura exata da empresa HK, configuração bancária e framework de conformidade adaptados ao seu negócio. Sem modelos genéricos.",
    },
    {
      num: "03",
      h3: "Cuidamos de tudo",
      p: "Incorporação, escritório registrado, secretário da empresa, abertura de conta bancária, contabilidade contínua e declaração anual. Você foca no crescimento — nós cuidamos do resto.",
    },
  ],

  urgency: "Aceitamos apenas 15 novos clientes por mês",
  cta_h2_pre: "Cada mês que você espera é mais um mês",
  cta_h2_highlight: "pagando impostos demais",
  cta_h2_post: "",
  cta_sub:
    "Agende uma chamada gratuita e sem compromisso de 30 minutos com um de nossos estrategistas fiscais. Vamos mapear exatamente quanto você poderia economizar — e se uma estrutura em Hong Kong é a escolha certa para seu negócio.",
  cta_btn: "Garanta sua sessão estratégica gratuita",
  cta_micro: "Sem cartão de crédito · Estimativa gratuita de economia fiscal · Zero pressão",

  faq_h2: "Perguntas frequentes",
  faqs: [
    {
      q: "Isso é realmente legal?",
      a: "100%. O sistema tributário territorial de Hong Kong é lei estabelecida — não uma brecha, não uma zona cinzenta. Seus lucros offshore simplesmente não estão sujeitos à tributação de Hong Kong. É assim que milhares de empresas internacionais operam há décadas.",
    },
    {
      q: "Preciso morar ou visitar Hong Kong?",
      a: "Não. Você não precisa se mudar, visitar ou ter qualquer presença física em Hong Kong. Fornecemos um endereço de escritório registrado, secretário local da empresa e cuidamos de todos os requisitos presenciais em seu nome.",
    },
    {
      q: "E as obrigações fiscais no meu país de origem?",
      a: "Depende da sua residência fiscal pessoal. Em nossa chamada estratégica, revisaremos sua situação específica e aconselharemos sobre a melhor abordagem — que pode incluir ajustar sua residência fiscal pessoal junto com a reestruturação corporativa.",
    },
    {
      q: "Posso abrir uma conta bancária real para a empresa HK?",
      a: "Sim. Auxiliamos na abertura de contas bancárias empresariais em múltiplas moedas com instituições estabelecidas. Também configuramos o acesso a processadores de pagamento e PSPs para que você possa aceitar pagamentos desde o primeiro dia.",
    },
    {
      q: "Quanto custa?",
      a: "Nossos pacotes começam com uma taxa única de incorporação mais um retainer mensal para conformidade contínua, contabilidade e declarações. A maioria dos clientes economiza 10–50x o que nos pagam só no primeiro ano. Faremos um orçamento na chamada estratégica.",
    },
    {
      q: "E se eu já estiver constituído em outro lugar?",
      a: "Sem problema. Muitos de nossos clientes migram de estruturas existentes no Reino Unido, EUA, EAU ou outras jurisdições. Mapearemos o caminho de transição mais limpo para sua configuração específica.",
    },
  ],

  footer_text:
    "MuteTaxes oferece serviços de estruturação empresarial, contabilidade e otimização tributária. Esta página é apenas para fins informativos e não constitui aconselhamento jurídico ou fiscal. Os resultados variam de acordo com as circunstâncias individuais.",
};

// ─── ITALIAN ─────────────────────────────────────────────────────────────────
const it: Translation = {
  nav_cta: "Chiamata gratuita",

  hero_eyebrow: "Posti limitati per il Q2 2026",
  hero_h1_pre: "E se potessi legalmente trattenere il",
  hero_h1_highlight: "90% in più",
  hero_h1_post: "di ogni euro che la tua azienda genera?",
  hero_sub:
    "Centinaia di imprenditori eCommerce hanno già ristrutturato attraverso Hong Kong e ridotto il carico fiscale dal 25–40% a quasi zero. Ecco come lo fanno — e come configuriamo tutto per te in meno di 3 settimane.",
  hero_cta: "Registra la tua azienda ora",
  whatsapp_cta: "Chatta con noi su WhatsApp",
  book_cta: "Prenota una consulenza gratuita",
  hero_micro: "Senza impegno · Consulenza di 30 minuti · Su misura per la tua situazione",

  pain_label: "Il problema di cui nessuno parla",
  pain_h2_pre: "Non hai costruito la tua azienda per dare il",
  pain_h2_strike: "30–40%",
  pain_h2_post: "allo Stato",
  pain_p1:
    "Hai trascorso anni a perfezionare il tuo prodotto, ottimizzare le tue inserzioni e scalare i ricavi. Ma ogni volta che guardi la tua dichiarazione fiscale, lo stesso pugno allo stomaco:",
  pain_p2:
    "Stai pagando più tasse di quanto la maggior parte delle persone guadagna in un anno.",
  pain_p3:
    "E la parte peggiore? I tuoi concorrenti — quelli negli stessi gruppi Slack e masterminds — lo hanno già capito. Si sono ristrutturati mesi fa. Stanno reinvestendo i soldi che tu dai al fisco. Scalano più veloce, lanciano nuovi prodotti, costruiscono vera ricchezza. Mentre tu sei ancora bloccato a pagare la \"tassa dell'imprenditore onesto\".",
  pain_box_bad_label: "Quello che paghi ora",
  pain_box_bad_number: "25–40%",
  pain_box_bad_detail: "Imposta societaria + IRPEF nella maggior parte dei paesi",
  pain_box_good_label: "Struttura Hong Kong",
  pain_box_good_number: "0–8.25%",
  pain_box_good_detail: "Profitti offshore tassati allo 0%. Primi HK$2M all'8,25%.",
  pain_p4:
    "Non è una scappatoia in zona grigia. È il sistema fiscale territoriale di Hong Kong — una delle strutture fiscali più consolidate, rispettate e favorevoli all'imprenditore del pianeta.",

  mech_label: "Il vantaggio di Hong Kong",
  mech_h2: "Perché gli imprenditori intelligenti scelgono una struttura a Hong Kong",
  mech_lead:
    "Hong Kong opera secondo il principio della tassazione territoriale: se i tuoi ricavi sono generati al di fuori di Hong Kong, i tuoi profitti sono tassati allo 0%. Per le aziende eCommerce che vendono a clienti negli USA, in Europa o in Medio Oriente — è praticamente tutto quello che guadagni.",
  mech_cards: [
    {
      icon: "🏛️",
      h3: "0% di tassa offshore",
      p: "I ricavi generati fuori da HK non vengono tassati. Punto. Questa è legge codificata, non una scappatoia.",
    },
    {
      icon: "🚫",
      h3: "Nessuna IVA / Nessuna GST",
      p: "A differenza di UK, UE o Australia — Hong Kong non applica IVA né imposta sulle vendite sulle transazioni.",
    },
    {
      icon: "📈",
      h3: "Nessuna tassa sulle plusvalenze",
      p: "Vendi il tuo brand, esci dall'azienda, incassa — e tieni l'importo completo.",
    },
    {
      icon: "🌍",
      h3: "Accesso bancario globale",
      p: "Apri conti aziendali in più valute. Accetta pagamenti da ovunque. Muovi denaro liberamente.",
    },
    {
      icon: "⚡",
      h3: "Configurato in 2–3 settimane",
      p: "Gestiamo l'incorporazione, l'indirizzo registrato, il segretario aziendale e l'apertura del conto bancario.",
    },
    {
      icon: "🔒",
      h3: "100% legale e riconosciuto",
      p: "Hong Kong è al 1° posto per libertà economica. Banche, PSP e processori di pagamento accettano enti HK.",
    },
  ],

  qual_label: "È adatto a te?",
  qual_h2: "Questo è per te se…",
  qual_sub:
    "Non lavoriamo con tutti. Ha senso solo per un tipo specifico di imprenditore.",
  qual_items: [
    "Gestisci un'azienda eCommerce, SaaS o digitale che genera ricavi da clienti fuori dal tuo paese di origine",
    "Stai pagando più del 20% di imposta societaria o sul reddito — e ne hai abbastanza",
    "Tu (o la tua azienda) non siete fisicamente legati a una sola posizione — il tuo business va dove vai tu",
    "Fatturi almeno $10.000/mese e vuoi scalare più velocemente tenendo più di quello che guadagni",
    "Vuoi una soluzione chiavi in mano — incorporazione, compliance, contabilità e dichiarazione fiscale gestite interamente",
  ],
  qual_cta: "Prenota la tua chiamata strategica gratuita",

  proof_label: "Con la fiducia di imprenditori di tutto il mondo",
  proof_h2: "I numeri parlano da soli",
  stats: [
    { num: "500+", label: "Aziende incorporate a Hong Kong" },
    { num: "$12M+", label: "In risparmio fiscale per i nostri clienti (annualmente)" },
    { num: "14 giorni", label: "Tempo medio dalla registrazione all'operatività completa" },
  ],
  testimonials: [
    {
      text: '"Pagavo il 32% di tasse in Australia sui miei ricavi Shopify. MuteTaxes ha spostato tutta la mia struttura a Hong Kong in due settimane. La mia aliquota effettiva è ora inferiore al 3%. Avrei voluto farlo due anni fa."',
      name: "James K.",
      role: "Brand eCommerce a 7 cifre, AU → HK",
      initials: "JK",
    },
    {
      text: '"L\'intero processo è stato sorprendentemente fluido. Non si sono limitati a costituire la società — hanno configurato banca, contabilità, dichiarazione annuale, tutto. Ora mi concentro solo sulla crescita del mio business."',
      name: "Sarah R.",
      role: "Brand di bellezza DTC, UK → HK",
      initials: "SR",
    },
    {
      text: '"Come proprietario di un\'agenzia digitale, non avevo legami fisici con nessun paese. MuteTaxes mi ha mostrato che stavo pagando $180K/anno in più. La struttura HK era la mossa ovvia."',
      name: "Mustafa O.",
      role: "Agenzia digitale, EAU → HK",
      initials: "MO",
    },
    {
      text: '"Ero scettico — sembrava troppo bello. Ma il sistema fiscale territoriale è reale, è legale, e MuteTaxes ha gestito ogni dettaglio. La migliore decisione aziendale che abbia mai preso."',
      name: "David L.",
      role: "Fondatore SaaS, CA → HK",
      initials: "DL",
    },
  ],

  process_label: "Come funziona",
  process_h2: "Da pagare troppo a ottimizzato in 3 passaggi",
  process_sub:
    "Abbiamo trasformato quello che richiedeva mesi di avvocati, commercialisti e mal di testa in un processo snello e chiavi in mano.",
  steps: [
    {
      num: "01",
      h3: "Chiamata strategica gratuita",
      p: "Analizziamo la tua struttura attuale, le fonti di ricavo e l'esposizione fiscale. Uscirai con un quadro chiaro dei tuoi risparmi potenziali — anche se non lavori con noi.",
    },
    {
      num: "02",
      h3: "Piano di ristrutturazione personalizzato",
      p: "Progettiamo la struttura esatta dell'azienda HK, la configurazione bancaria e il framework di compliance su misura per il tuo business. Niente template standard.",
    },
    {
      num: "03",
      h3: "Ci occupiamo di tutto",
      p: "Incorporazione, sede legale, segretario aziendale, apertura conto bancario, contabilità continuativa e dichiarazione annuale. Tu ti concentri sulla crescita — noi gestiamo il resto.",
    },
  ],

  urgency: "Accettiamo solo 15 nuovi clienti al mese",
  cta_h2_pre: "Ogni mese che aspetti è un altro mese in cui",
  cta_h2_highlight: "paghi troppo",
  cta_h2_post: "di tasse",
  cta_sub:
    "Prenota una chiamata gratuita e senza impegno di 30 minuti con uno dei nostri strategisti fiscali. Mapperemo esattamente quanto potresti risparmiare — e se una struttura a Hong Kong è la scelta giusta per il tuo business.",
  cta_btn: "Prenota la tua sessione strategica gratuita",
  cta_micro: "Nessuna carta di credito · Stima gratuita del risparmio fiscale · Zero pressione",

  faq_h2: "Domande frequenti",
  faqs: [
    {
      q: "È davvero legale?",
      a: "100%. Il sistema fiscale territoriale di Hong Kong è legge consolidata — non una scappatoia, non una zona grigia. I tuoi profitti offshore semplicemente non sono soggetti all'imposta di Hong Kong. È così che migliaia di aziende internazionali operano da decenni.",
    },
    {
      q: "Devo vivere o visitare Hong Kong?",
      a: "No. Non devi trasferirti, visitare o avere alcuna presenza fisica a Hong Kong. Forniamo un indirizzo di sede legale, un segretario aziendale locale e gestiamo tutti i requisiti in loco per tuo conto.",
    },
    {
      q: "E gli obblighi fiscali nel mio paese di origine?",
      a: "Dipende dalla tua residenza fiscale personale. Durante la chiamata strategica, esamineremo la tua situazione specifica e ti consiglieremo sull'approccio migliore — che potrebbe includere l'aggiustamento della tua residenza fiscale personale insieme alla ristrutturazione aziendale.",
    },
    {
      q: "Posso aprire un vero conto bancario per la società HK?",
      a: "Sì. Assistiamo nell'apertura di conti bancari aziendali in più valute presso istituti consolidati. Configuriamo anche l'accesso a processori di pagamento e PSP in modo che tu possa accettare pagamenti dal primo giorno.",
    },
    {
      q: "Quanto costa?",
      a: "I nostri pacchetti partono da una quota di incorporazione una tantum più un canone mensile per compliance continuativa, contabilità e dichiarazioni. La maggior parte dei clienti risparmia 10–50 volte quello che ci paga nel solo primo anno. Ti faremo un preventivo durante la chiamata strategica.",
    },
    {
      q: "E se sono già costituito altrove?",
      a: "Nessun problema. Molti dei nostri clienti migrano da strutture esistenti nel Regno Unito, USA, EAU o altre giurisdizioni. Mapperemo il percorso di transizione più pulito per la tua configurazione specifica.",
    },
  ],

  footer_text:
    "MuteTaxes offre servizi di strutturazione aziendale, contabilità e ottimizzazione fiscale. Questa pagina è solo a scopo informativo e non costituisce consulenza legale o fiscale. I risultati variano in base alle circostanze individuali.",
};

// ─── Export map ───────────────────────────────────────────────────────────────
export const translations: Record<Locale, Translation> = { en, fr, es, nl, pt, it };

export function getTranslation(locale: string): Translation {
  if (locale in translations) return translations[locale as Locale];
  return translations.en;
}
