"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

export const QUICK_REPLIES = [
  "Pricing",
  "Services",
  "Demo Projects",
  "Delivery Time",
  "WhatsApp Contact",
  "Booking Website",
  "Start Project",
];

export const BOT_REPLIES = [
  {
    keywords: ["price", "pricing", "cost", "package", "amount", "budget"],
    answer:
      "My website packages start from ₹4,999 and go up to ₹19,999 depending on features like booking systems, animations, and SEO. Most businesses choose the ₹9,999 Business Website package.",
    suggestions: ["Starter Website", "Business Website", "Premium Website", "WhatsApp Contact"],
  },
  {
    keywords: ["service", "services", "offer", "website type"],
    answer:
      "I build business websites, landing pages, booking websites, WhatsApp lead websites, restaurant websites, gym websites, hotel booking websites, and portfolio sites.",
    suggestions: ["Demo Projects", "Pricing", "Booking Website"],
  },
  {
    keywords: ["project", "work", "portfolio", "demo", "sample"],
    answer:
      "Here are some demo website types I build: Gym Website, Hotel Booking Website, Restaurant Website, and Lawyer Business Website. These are designed to generate WhatsApp enquiries.",
    suggestions: ["Gym Website", "Hotel Website", "Restaurant Website", "Pricing"],
  },
  {
    keywords: ["seo", "google", "rank", "search"],
    answer:
      "Yes, I include basic SEO setup so your business can appear on Google search results. Premium websites also include advanced SEO optimization.",
    suggestions: ["Pricing", "Services"],
  },
  {
    keywords: ["contact", "whatsapp", "hire", "call", "phone"],
    answer:
      "You can contact Vishnu directly on WhatsApp. Click the WhatsApp button or message: +91 9159468574. Most clients start by sending their business name and required website type.",
    suggestions: ["WhatsApp Contact", "Pricing", "Demo Projects"],
  },
  {
    keywords: ["time", "delivery", "days", "deadline"],
    answer:
      "Typical delivery times: Starter Website – about 1 week, Business Website – about 2 weeks, Premium Website – depends on custom features.",
    suggestions: ["Pricing", "Services"],
  },
  {
    keywords: ["booking", "appointment", "reservation"],
    answer:
      "Yes. I can add booking systems for hotels, services, and appointment businesses so customers can easily contact or reserve through your website.",
    suggestions: ["Booking Website", "Pricing"],
  },
  {
    keywords: ["website", "build website", "need website", "create website"],
    answer:
      "Great! I can build a modern website for your business with WhatsApp leads and mobile optimization. Tell me your business type (gym, hotel, restaurant, etc.).",
    suggestions: ["Gym Website", "Restaurant Website", "Hotel Website", "Pricing"],
  },
];

export function getBotReply(input) {
  const lower = input.trim().toLowerCase();

  if (!lower) {
    return {
      role: "bot",
      text: "Please type your question. I can help with pricing, services, projects, and contact details.",
      suggestions: ["Pricing", "Services", "WhatsApp Contact"],
    };
  }

  const matchedReply = BOT_REPLIES.find((item) =>
    item.keywords.some((keyword) => lower.includes(keyword))
  );

  if (matchedReply) {
    return {
      role: "bot",
      text: matchedReply.answer,
      suggestions: matchedReply.suggestions ?? ["Pricing", "Demo Projects", "WhatsApp Contact"],
    };
  }

  return {
    role: "bot",
    text:
      "I can help you with website pricing, demo projects, booking websites, SEO, or WhatsApp contact. Tell me your business type and I'll suggest the best website.",
    suggestions: [
      "Pricing",
      "Demo Projects",
      "Booking Website",
      "WhatsApp Contact",
    ],
  };
}

export const chatbotTestCases = [
  {
    input: "What is your pricing?",
    expectedIncludes: "₹19,999",
  },
  {
    input: "What services do you offer?",
    expectedIncludes: "business websites",
  },
  {
    input: "How can I contact you?",
    expectedIncludes: "WhatsApp",
  },
  {
    input: "How much time will delivery take?",
    expectedIncludes: "Typical delivery times",
  },
  {
    input: "Show me demo projects",
    expectedIncludes: "Gym Website",
  },
  {
    input: "Can you build booking website?",
    expectedIncludes: "booking systems",
  },
  {
    input: "",
    expectedIncludes: "Please type your question",
  },
  {
    input: "I need a website",
    expectedIncludes: "Tell me your business type",
  },
];

export const pricingTestCases = [
  { plan: "Starter Website", expectedPrice: "₹4,999" },
  { plan: "Business Website", expectedPrice: "₹9,999" },
  { plan: "Premium Business Website", expectedPrice: "₹19,999" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65 },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardTilt = {
  rest: { rotateX: 0, rotateY: 0, y: 0 },
  hover: {
    rotateX: 7,
    rotateY: -7,
    y: -10,
    transition: { duration: 0.35 },
  },
};

const imageParallax = {
  rest: { scale: 1.02, y: 0 },
  hover: { scale: 1.12, y: -10 },
};

const glassCard =
  "border border-white/10 bg-white/[0.06] backdrop-blur-2xl shadow-[0_8px_40px_rgba(255,255,255,0.04)]";

const glassChip =
  "border border-white/10 bg-white/[0.05] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]";

function DemoImage({ src, alt }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className={`absolute inset-0 bg-white/10 transition-all duration-700 ${
          loaded ? "scale-110 blur-0 opacity-0" : "scale-100 blur-2xl opacity-100"
        }`}
        style={{
          backgroundImage: `url(${src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
          loaded ? "scale-100 opacity-100" : "scale-105 opacity-0"
        }`}
      />
    </div>
  );
}

function getCurrentTimeLabel() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function buildWhatsAppLeadUrl(name, businessType) {
  const message = `Hi Vishnu, my name is ${name}. I need a website for my ${businessType}. Please share details.`;
  return `https://wa.me/919159468574?text=${encodeURIComponent(message)}`;
}

export default function VishnuPortfolio() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [hasWelcomed, setHasWelcomed] = useState(false);
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [input, setInput] = useState("");
  const [leadName, setLeadName] = useState("");
  const [leadBusinessType, setLeadBusinessType] = useState("");
  const [isLeadCaptureOpen, setIsLeadCaptureOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hi, I’m Vishnu’s website assistant. Ask me about pricing, demo projects, WhatsApp contact, or the kind of website you need.",
      suggestions: ["Pricing", "Services", "Demo Projects"],
      timestamp: getCurrentTimeLabel(),
    },
  ]);

  const chatScrollRef = useRef(null);

  const navItems = [
    ["About", "#about"],
    ["Services", "#services"],
    ["Work", "#work"],
    ["Pricing", "#pricing"],
    ["Contact", "#contact"],
  ];

  const services = useMemo(
    () => [
      {
        title: "Business Websites",
        desc: "Modern websites for gyms, hotels, restaurants, shops, and local businesses.",
        icon: "🌐",
      },
      {
        title: "Landing Pages",
        desc: "High-converting pages built to generate leads and WhatsApp enquiries.",
        icon: "🚀",
      },
      {
        title: "WhatsApp Integration",
        desc: "Direct chat buttons and lead flows that make it easy for clients to contact you.",
        icon: "💬",
      },
      {
        title: "Booking Systems",
        desc: "Simple booking and enquiry setups for service businesses and hotels.",
        icon: "📅",
      },
    ],
    []
  );

  const projects = useMemo(
    () => [
      {
        title: "Gym Website Demo",
        type: "Fitness Business",
        desc: "A bold, mobile-friendly landing page designed to turn visitors into WhatsApp enquiries.",
        image:
          "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200&auto=format&fit=crop",
        link:
          "https://wa.me/919159468574?text=Hi%20Vishnu%2C%20I%20want%20a%20gym%20website%20like%20your%20demo",
      },
      {
        title: "Hotel Booking Demo",
        type: "Hospitality",
        desc: "A premium hotel website layout with rooms, booking CTA, maps, and direct contact options.",
        image:
          "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
        link:
          "https://wa.me/919159468574?text=Hi%20Vishnu%2C%20I%20want%20a%20hotel%20website%20like%20your%20demo",
      },
      {
        title: "Restaurant Website Demo",
        type: "Food Business",
        desc: "A stylish restaurant page with menu highlights, gallery, and direct reservation CTA.",
        image:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
        link:
          "https://wa.me/919159468574?text=Hi%20Vishnu%2C%20I%20want%20a%20restaurant%20website%20like%20your%20demo",
      },
      {
        title: "Lawyer Website Demo",
        type: "Professional Services",
        desc: "A trust-focused business website with service pages, testimonials, and consultation CTA.",
        image:
          "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1200&auto=format&fit=crop",
        link:
          "https://wa.me/919159468574?text=Hi%20Vishnu%2C%20I%20want%20a%20lawyer%20website%20like%20your%20demo",
      },
    ],
    []
  );

  const pricing = useMemo(
    () => [
      {
        name: "Starter Website",
        price: "₹4,999",
        note: "Best for small businesses that need a clean online presence",
        features: [
          "1–3 Pages Website",
          "Mobile Responsive Design",
          "WhatsApp Chat Button",
          "Basic SEO Setup",
          "1 Week Delivery",
        ],
      },
      {
        name: "Business Website",
        price: "₹9,999",
        note: "Perfect for serious local businesses that want more leads",
        features: [
          "4–6 Pages Website",
          "Premium Modern UI Design",
          "Contact Form + WhatsApp",
          "Speed Optimized",
          "Basic SEO Setup",
          "2 Weeks Delivery",
        ],
        highlight: true,
      },
      {
        name: "Premium Business Website",
        price: "₹19,999",
        note: "For businesses that want a high-end website with strong branding",
        features: [
          "Custom Premium Design",
          "Booking / Enquiry System",
          "Advanced Animations",
          "Full SEO Optimization",
          "Conversion-focused UI",
          "Priority Support",
        ],
      },
    ],
    []
  );

  const testimonials = useMemo(
    () => [
      {
        name: "Modern UI Design",
        text: "Clean, premium-looking pages designed to make your business look more trustworthy online.",
      },
      {
        name: "Fast Loading Websites",
        text: "Optimized layouts that load quickly and feel smooth on both desktop and mobile.",
      },
      {
        name: "WhatsApp Lead Focus",
        text: "Built to help visitors contact you faster through direct WhatsApp enquiries and clear CTAs.",
      },
    ],
    []
  );

  const sendBotReply = (value) => {
    setIsBotTyping(true);

    setTimeout(() => {
      const lowerValue = value.trim().toLowerCase();

      if (
        lowerValue.includes("start project") ||
        lowerValue.includes("need website") ||
        lowerValue.includes("create website") ||
        lowerValue.includes("build website") ||
        lowerValue.includes("interested")
      ) {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: "Awesome — let’s collect your details so I can prepare the right website suggestion for you.",
            suggestions: ["Pricing", "Demo Projects", "WhatsApp Contact"],
            timestamp: getCurrentTimeLabel(),
            kind: "lead_form",
          },
        ]);
        setIsLeadCaptureOpen(true);
        setIsBotTyping(false);
        return;
      }

      const botMessage = {
        ...getBotReply(value),
        timestamp: getCurrentTimeLabel(),
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsBotTyping(false);
    }, 900);
  };

  const handleSend = (prefilledText) => {
    const cleanInput = (prefilledText ?? input).trim();
    if (!cleanInput || isBotTyping) return;

    const userMessage = {
      role: "user",
      text: cleanInput,
      timestamp: getCurrentTimeLabel(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    sendBotReply(cleanInput);
  };

  const handleLeadSubmit = () => {
    const cleanName = leadName.trim();
    const cleanBusinessType = leadBusinessType.trim();

    if (!cleanName || !cleanBusinessType) return;

    const summaryMessage = {
      role: "user",
      text: `My name is ${cleanName}. My business type is ${cleanBusinessType}.`,
      timestamp: getCurrentTimeLabel(),
    };

    const followupMessage = {
      role: "bot",
      text: `Perfect, ${cleanName}. I’m opening WhatsApp with your project details so you can contact Vishnu directly.`,
      suggestions: ["Pricing", "Demo Projects"],
      timestamp: getCurrentTimeLabel(),
    };

    setMessages((prev) => [...prev, summaryMessage, followupMessage]);
    setIsLeadCaptureOpen(false);

    const whatsappUrl = buildWhatsAppLeadUrl(cleanName, cleanBusinessType);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setLeadName("");
    setLeadBusinessType("");
  };

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isBotTyping, isChatOpen]);

  useEffect(() => {
    if (isChatOpen && !hasWelcomed) {
      setHasWelcomed(true);
      setIsBotTyping(true);

      const welcomeTimer = setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: "Welcome! I can quickly help you choose a website package, show demo ideas, capture your project details, or guide you to WhatsApp.",
            suggestions: ["Pricing", "Demo Projects", "Start Project"],
            timestamp: getCurrentTimeLabel(),
          },
        ]);
        setIsBotTyping(false);
      }, 700);

      return () => clearTimeout(welcomeTimer);
    }
  }, [isChatOpen, hasWelcomed]);

  return (
    <>
      <div className="min-h-screen overflow-x-hidden bg-black text-white selection:bg-red-500/30">
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 7, repeat: Infinity }}
            className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-red-600/20 blur-3xl"
          />
          <motion.div
            animate={{ y: [0, -25, 0], opacity: [0.15, 0.28, 0.15] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-white/10 blur-3xl"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,0,60,0.16),transparent_35%),linear-gradient(to_bottom,#020202,#090909,#000000)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20" />
        </div>

        <header className="sticky top-0 z-40 border-b border-white/10 bg-black/35 backdrop-blur-2xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-xl font-bold tracking-[0.2em] text-white">VISHNU</h1>
              <p className="text-xs uppercase tracking-[0.35em] text-red-400">
                Freelance Web Developer • Tamil Nadu, India
              </p>
            </div>

            <nav className="hidden items-center gap-3 text-sm text-white/80 md:flex">
              {navItems.map(([label, href]) => (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ y: -2, scale: 1.04 }}
                  className="rounded-full border border-transparent px-4 py-2 text-sm text-white/80 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-200 hover:shadow-[0_0_18px_rgba(255,0,60,0.25)]"
                >
                  {label}
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/919159468574?text=Hi%20Vishnu%2C%20I%20want%20to%20build%20a%20website"
                className={`hidden rounded-full px-5 py-2 text-sm font-semibold text-red-200 transition hover:bg-red-500/20 hover:shadow-[0_0_18px_rgba(255,0,60,0.25)] md:inline-flex ${glassChip}`}
              >
                Hire Me
              </motion.a>

              <button
                type="button"
                aria-label="Toggle menu"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full text-white md:hidden ${glassChip}`}
              >
                <span className="sr-only">Open navigation menu</span>
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: -6 }}
                  className="absolute h-0.5 w-5 rounded-full bg-white"
                />
                <motion.span
                  animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="absolute h-0.5 w-5 rounded-full bg-white"
                />
                <motion.span
                  animate={isMobileMenuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 6 }}
                  className="absolute h-0.5 w-5 rounded-full bg-white"
                />
              </button>
            </div>
          </div>

          <motion.div
            initial={false}
            animate={isMobileMenuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-4">
              {navItems.map(([label, href], index) => (
                <motion.a
                  key={label}
                  href={href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={isMobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, delay: isMobileMenuOpen ? index * 0.05 : 0 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-medium text-white/85 transition hover:text-red-200 hover:shadow-[0_0_18px_rgba(255,0,60,0.20)] ${glassChip}`}
                >
                  {label}
                </motion.a>
              ))}
              <motion.a
                initial={{ opacity: 0, y: -8 }}
                animate={isMobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, delay: isMobileMenuOpen ? 0.28 : 0 }}
                href="https://wa.me/919159468574?text=Hi%20Vishnu%2C%20I%20want%20to%20build%20a%20website"
                className="rounded-2xl bg-red-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-[0_12px_30px_rgba(220,38,38,0.28)]"
              >
                Hire Me
              </motion.a>
            </div>
          </motion.div>
        </header>

        <motion.section
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-20 md:grid-cols-2 md:pt-28"
        >
          <motion.div variants={stagger} className="space-y-0">
            <motion.p
              variants={fadeUp}
              className={`mb-4 inline-flex rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] text-red-200 ${glassChip}`}
            >
              Modern websites that help businesses get more customers online.
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl font-black leading-tight md:text-6xl">
              I build <span className="text-red-500">modern websites</span> for gyms,
              hotels, restaurants, lawyers, and local businesses.
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-7 text-white/70 md:text-lg">
              Hi, I&apos;m Vishnu. I build premium websites for gyms, hotels,
              restaurants, lawyers, and local businesses with modern design,
              mobile optimization, and WhatsApp lead systems.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#work"
                className="rounded-full bg-red-600 px-6 py-3 font-semibold text-white shadow-[0_12px_30px_rgba(220,38,38,0.28)]"
              >
                View My Work
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#pricing"
                className={`rounded-full px-6 py-3 font-semibold text-white ${glassChip}`}
              >
                See Pricing
              </motion.a>
            </motion.div>
            <motion.div variants={stagger} className="mt-10 grid grid-cols-3 gap-4">
              {[
                ["Fast", "Delivery"],
                ["Modern", "UI Design"],
                ["WhatsApp", "Lead Focus"],
              ].map(([value, label]) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className={`rounded-3xl p-4 ${glassCard}`}
                >
                  <p className="text-2xl font-bold text-red-400">{value}</p>
                  <p className="text-sm text-white/60">{label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="relative"
          >
            <div className="absolute -inset-8 rounded-[40px] bg-red-600/20 blur-3xl" />
            <motion.div
              whileHover={{ scale: 1.015, rotateX: 2, rotateY: -2 }}
              className={`relative rounded-[32px] p-6 ${glassCard}`}
            >
              <div className="mb-5 flex items-center justify-between">
                <span className={`rounded-full px-3 py-1 text-xs text-red-300 ${glassChip}`}>
                  Available for work
                </span>
                <span className="text-sm text-white/50">2026</span>
              </div>
              <div className="rounded-[28px] border border-white/10 bg-black/40 p-8 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                  Portfolio Preview
                </p>
                <h3 className="mt-4 text-3xl font-bold">Vishnu • Freelance Web Developer</h3>
                <p className="mt-4 leading-7 text-white/65">
                  Helping businesses turn visitors into real enquiries through clean
                  design and conversion-focused pages.
                </p>
                <div className="mt-6 space-y-3">
                  {[
                    "📍 Tamil Nadu, India",
                    "📞 +91 9159468574",
                    "⚡ Business Websites • Landing Pages • WhatsApp Integration",
                  ].map((item) => (
                    <motion.div
                      key={item}
                      whileHover={{ x: 4 }}
                      className={`rounded-2xl p-4 ${glassChip}`}
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.section>

        <motion.section
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto max-w-7xl px-6 py-20"
        >
          <motion.div className={`grid gap-6 rounded-[32px] p-8 md:grid-cols-2 ${glassCard}`}>
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-red-400">About Me</p>
              <h3 className="mt-3 text-3xl font-bold md:text-5xl">
                I create websites that look premium and work for business growth.
              </h3>
              <p className="mt-5 leading-8 text-white/70">
                I&apos;m Vishnu, a freelance web developer focused on building modern,
                fast, and mobile-friendly websites for businesses. My goal is simple:
                help businesses build a strong online presence and get more enquiries
                through clean design, smart structure, and direct WhatsApp contact.
              </p>
              <p className="mt-4 leading-8 text-white/60">
                Whether it&apos;s a gym, hotel, restaurant, or local service business,
                I design websites that look professional, load fast, and make it easy
                for customers to take action.
              </p>
            </div>
            <div className="grid gap-4 self-start">
              {[
                ["Role", "Freelance Web Developer"],
                ["Location", "Tamil Nadu, India"],
                ["WhatsApp", "+91 9159468574"],
              ].map(([label, value]) => (
                <motion.div
                  key={label}
                  whileHover={{ x: 6 }}
                  className={`rounded-2xl p-5 ${glassChip}`}
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-white/40">{label}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mx-auto max-w-7xl px-6 py-8"
        >
          <div className={`grid gap-4 rounded-[32px] p-6 md:grid-cols-4 ${glassCard}`}>
            {[
              "Modern Premium UI",
              "Responsive on All Devices",
              "WhatsApp Lead Ready",
              "Fast and Clean Development",
            ].map((item) => (
              <motion.div
                key={item}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`rounded-2xl px-4 py-4 text-center text-sm text-white/75 ${glassChip}`}
              >
                {item}
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="services"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mx-auto max-w-7xl px-6 py-24"
        >
          <motion.div variants={fadeUp} className="mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-red-400">Services</p>
            <h3 className="mt-3 text-3xl font-bold md:text-5xl">What I can build for you</h3>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`group rounded-[28px] p-6 transition duration-300 hover:border-red-500/40 hover:bg-white/[0.08] ${glassCard}`}
              >
                <div className="mb-5 text-4xl">{service.icon}</div>
                <h4 className="text-xl font-semibold">{service.title}</h4>
                <p className="mt-3 leading-7 text-white/65">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="work"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mx-auto max-w-7xl px-6 py-24"
        >
          <motion.div variants={fadeUp} className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-red-400">Selected Work</p>
              <h3 className="mt-3 text-3xl font-bold md:text-5xl">Demo projects for business clients</h3>
            </div>
            <p className="max-w-lg text-white/60">
              Real-image showcase cards with premium hover zoom, light sweep, glass depth,
              and strong WhatsApp call-to-action.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 [perspective:1400px]">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                variants={fadeUp}
                initial="rest"
                whileHover="hover"
                animate="rest"
                className={`group relative overflow-hidden rounded-[30px] ${glassCard}`}
                style={{ transformStyle: "preserve-3d" }}
              >
                <motion.div variants={cardTilt} style={{ transformStyle: "preserve-3d" }}>
                  <div className="relative h-56 overflow-hidden">
                    <motion.div variants={imageParallax} className="absolute inset-0">
                      <DemoImage src={project.image} alt={project.title} />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                    <motion.div
                      initial={{ x: "-130%", opacity: 0 }}
                      whileHover={{ x: "130%", opacity: [0, 0.6, 0] }}
                      transition={{ duration: 1.1, ease: "easeInOut" }}
                      className="absolute inset-y-0 left-0 w-28 -skew-x-12 bg-white/25 blur-xl"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.03)_35%,transparent_65%)] opacity-70" />
                    <div className="relative flex h-full items-end p-6">
                      <motion.div
                        initial={{ opacity: 0.92, y: 8 }}
                        whileHover={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28 }}
                        style={{ transform: "translateZ(28px)" }}
                      >
                        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-white/60">
                          0{i + 1}
                        </p>
                        <h4 className="text-2xl font-bold drop-shadow-[0_8px_24px_rgba(0,0,0,0.55)]">
                          {project.title}
                        </h4>
                      </motion.div>
                    </div>
                  </div>

                  <motion.div
                    initial={{ opacity: 0.94, y: 6 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className="p-6"
                    style={{ transform: "translateZ(18px)" }}
                  >
                    <p className="text-sm uppercase tracking-[0.25em] text-red-400">
                      {project.type}
                    </p>
                    <p className="mt-3 leading-7 text-white/65">{project.desc}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-block rounded-full px-5 py-2 text-sm font-semibold ${glassChip}`}
                      >
                        Request Similar Website
                      </motion.a>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto max-w-7xl px-6 py-24"
        >
          <motion.div whileHover={{ scale: 1.01 }} className={`rounded-[36px] p-8 md:p-12 ${glassCard}`}>
            <div className="grid gap-10 md:grid-cols-2">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-red-400">Why Choose Me</p>
                <h3 className="mt-3 text-3xl font-bold md:text-5xl">
                  Not just a website. A premium first impression.
                </h3>
              </div>
              <div className="grid gap-4">
                {[
                  "Premium visual design that looks high-value",
                  "Fast loading and mobile responsive layout",
                  "Client-friendly structure with strong CTA sections",
                  "Affordable pricing compared to large agencies",
                ].map((item) => (
                  <motion.div
                    key={item}
                    whileHover={{ x: 6 }}
                    className={`rounded-2xl p-4 text-white/75 ${glassChip}`}
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section
          id="pricing"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mx-auto max-w-7xl px-6 py-24"
        >
          <motion.div variants={fadeUp} className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-red-400">Pricing</p>
            <h3 className="mt-3 text-3xl font-bold md:text-5xl">Affordable website packages</h3>
            <p className="mx-auto mt-4 max-w-2xl text-white/60">
              Choose a package based on your business needs.
            </p>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {pricing.map((plan) => (
              <motion.div
                key={plan.name}
                variants={fadeUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`rounded-[30px] p-7 ${
                  plan.highlight
                    ? "border border-red-500/40 bg-red-500/10 shadow-[0_0_80px_rgba(255,0,60,0.16)]"
                    : glassCard
                }`}
              >
                {plan.highlight && (
                  <div className={`mb-5 inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] text-red-300 ${glassChip}`}>
                    Most Popular
                  </div>
                )}
                <h4 className="text-2xl font-bold">{plan.name}</h4>
                <p className="mt-3 text-4xl font-black text-red-400">{plan.price}</p>
                <p className="mt-3 leading-7 text-white/60">{plan.note}</p>
                <div className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className={`rounded-2xl px-4 py-3 text-sm text-white/75 ${glassChip}`}
                    >
                      ✔ {feature}
                    </div>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="mt-7 inline-block rounded-full bg-white px-6 py-3 font-semibold text-black transition hover:scale-105"
                >
                  Get Started
                </a>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mx-auto max-w-7xl px-6 py-24"
        >
          <motion.div variants={fadeUp} className="mb-12">
            <p className="text-sm uppercase tracking-[0.35em] text-red-400">Testimonials</p>
            <h3 className="mt-3 text-3xl font-bold md:text-5xl">Built for results, not just looks</h3>
          </motion.div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <motion.div
                key={item.name}
                variants={fadeUp}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`rounded-[28px] p-6 ${glassCard}`}
              >
                <p className="text-lg leading-8 text-white/80">{item.text}</p>
                <p className="mt-6 text-sm uppercase tracking-[0.25em] text-red-400">
                  {item.name}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mx-auto max-w-7xl px-6 pb-24 pt-12"
        >
          <motion.div whileHover={{ scale: 1.01 }} className={`rounded-[36px] p-8 text-center md:p-14 ${glassCard}`}>
            <p className="text-sm uppercase tracking-[0.35em] text-red-300">Contact Me</p>
            <h3 className="mt-4 text-3xl font-bold md:text-5xl">
              Ready to build your website?
            </h3>
            <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/70">
              Need a professional website for your business? Contact me on WhatsApp
              and let&apos;s build your online presence.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/919159468574?text=Hi%20Vishnu%2C%20I%20want%20to%20build%20a%20website"
                className="rounded-full bg-red-600 px-7 py-3 font-semibold text-white shadow-[0_12px_30px_rgba(220,38,38,0.28)]"
              >
                WhatsApp Me
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="tel:+919159468574"
                className={`rounded-full px-7 py-3 font-semibold text-white ${glassChip}`}
              >
                Call / WhatsApp
              </motion.a>
            </div>
          </motion.div>
        </motion.section>

        <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/45">
          © 2026 Vishnu Dev • Freelance Web Developer • Premium Website Designer
        </footer>
      </div>

      <motion.button
        animate={{
          y: [0, -8, 0],
          boxShadow: [
            "0 0 18px rgba(255,0,60,0.20)",
            "0 0 36px rgba(255,0,60,0.40)",
            "0 0 18px rgba(255,0,60,0.20)",
          ],
        }}
        transition={{ duration: 2.8, repeat: Infinity }}
        onClick={() => setIsChatOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 z-50 rounded-full border border-red-500/40 bg-red-600 px-5 py-4 text-sm font-semibold text-white backdrop-blur-xl transition hover:scale-105"
      >
        {isChatOpen ? "Close Chat" : "Chat with Me"}
      </motion.button>

      {isChatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.3 }}
          className={`fixed bottom-24 right-6 z-50 w-[92vw] max-w-sm overflow-hidden rounded-[28px] ${glassCard} shadow-[0_20px_80px_rgba(0,0,0,0.45)]`}
        >
          <div className="border-b border-white/10 bg-white/[0.04] px-5 py-4 backdrop-blur-xl">
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="rounded-full border border-red-400/20 bg-red-500/10 px-3 py-1 text-[11px] font-medium text-red-200">
                Smart Replies
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/65">
                Fast Support Style
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-red-400">AI Website Assistant</p>
                <h4 className="mt-1 text-lg font-bold text-white">
                  Ask about packages, demos, or contact
                </h4>
              </div>
              <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-300">
                Online
              </div>
            </div>
          </div>

          <div ref={chatScrollRef} className="max-h-[360px] space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((message, index) => (
              <motion.div
                key={`${message.role}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                  message.role === "user"
                    ? "ml-auto bg-red-600 text-white shadow-[0_10px_24px_rgba(220,38,38,0.25)]"
                    : `${glassChip} text-white/80`
                }`}
              >
                <div>{message.text}</div>
                {message.timestamp && (
                  <div className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/35">
                    {message.timestamp}
                  </div>
                )}
                {message.suggestions && message.suggestions.length > 0 && message.role === "bot" && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {message.suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        disabled={isBotTyping}
                        onClick={() => handleSend(suggestion)}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-white/85 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-200 hover:shadow-[0_0_18px_rgba(255,0,60,0.20)] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}

                {message.kind === "lead_form" && isLeadCaptureOpen && (
                  <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                    <input
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-white outline-none placeholder:text-white/35 focus:border-red-400/40"
                    />
                    <input
                      value={leadBusinessType}
                      onChange={(e) => setLeadBusinessType(e.target.value)}
                      placeholder="Business type (gym, hotel, restaurant...)"
                      className="w-full rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-sm text-white outline-none placeholder:text-white/35 focus:border-red-400/40"
                    />
                    <button
                      type="button"
                      onClick={handleLeadSubmit}
                      className="w-full rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(220,38,38,0.28)]"
                    >
                      Continue to WhatsApp
                    </button>
                  </div>
                )}
              </motion.div>
            ))}

            {isBotTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-6 ${glassChip} text-white/80`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/75 [animation-delay:-0.2s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/75 [animation-delay:-0.1s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-white/75" />
                </div>
              </motion.div>
            )}
          </div>

          <div className="border-t border-white/10 p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {QUICK_REPLIES.map((item) => (
                <button
                  key={item}
                  type="button"
                  disabled={isBotTyping}
                  onClick={() => handleSend(item)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition hover:border-red-400/30 hover:bg-red-500/10 hover:text-red-200 hover:shadow-[0_0_18px_rgba(255,0,60,0.20)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSend();
                }}
                placeholder="Ask about pricing, booking websites, demos, or type Start Project..."
                className="flex-1 rounded-full border border-white/10 bg-white/[0.05] px-4 py-3 text-sm text-white outline-none backdrop-blur-xl placeholder:text-white/35 focus:border-red-400/40"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                disabled={isBotTyping}
                onClick={() => handleSend()}
                className="rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(220,38,38,0.28)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Send
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
