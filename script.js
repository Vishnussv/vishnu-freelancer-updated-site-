const QUICK_REPLIES = [
  "Pricing",
  "Services",
  "Demo Projects",
  "Delivery Time",
  "WhatsApp Contact",
  "Booking Website",
  "Start Project",
];

const BOT_REPLIES = [
  {
    keywords: ["price", "pricing", "cost", "package", "amount", "budget"],
    answer:
      "My website packages start from Rs. 4,999 and go up to Rs. 19,999 depending on features like booking systems, animations, and SEO. Most businesses choose the Rs. 9,999 Business Website package.",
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
      "Typical delivery times: Starter Website - about 1 week, Business Website - about 2 weeks, Premium Website - depends on custom features.",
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

const SERVICES = [
  {
    title: "Business Websites",
    desc: "Modern websites for gyms, hotels, restaurants, shops, and local businesses.",
    icon: "01",
  },
  {
    title: "Landing Pages",
    desc: "High-converting pages built to generate leads and WhatsApp enquiries.",
    icon: "02",
  },
  {
    title: "WhatsApp Integration",
    desc: "Direct chat buttons and lead flows that make it easy for clients to contact you.",
    icon: "03",
  },
  {
    title: "Booking Systems",
    desc: "Simple booking and enquiry setups for service businesses and hotels.",
    icon: "04",
  },
];

const PROJECTS = [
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
];

const PRICING = [
  {
    name: "Starter Website",
    price: "Rs. 4,999",
    note: "Best for small businesses that need a clean online presence",
    features: [
      "1-3 Pages Website",
      "Mobile Responsive Design",
      "WhatsApp Chat Button",
      "Basic SEO Setup",
      "1 Week Delivery",
    ],
  },
  {
    name: "Business Website",
    price: "Rs. 9,999",
    note: "Perfect for serious local businesses that want more leads",
    features: [
      "4-6 Pages Website",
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
    price: "Rs. 19,999",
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
];

const TESTIMONIALS = [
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
];

const TAGS = [
  "Modern Premium UI",
  "Responsive on All Devices",
  "WhatsApp Lead Ready",
  "Fast and Clean Development",
];

const WHY_LINES = [
  "Premium visual design that looks high-value",
  "Fast loading and mobile responsive layout",
  "Client-friendly structure with strong CTA sections",
  "Affordable pricing compared to large agencies",
];

const state = {
  isMobileMenuOpen: false,
  isChatOpen: false,
  hasWelcomed: false,
  isBotTyping: false,
  isLeadCaptureOpen: false,
  leadName: "",
  leadBusinessType: "",
  messages: [
    {
      role: "bot",
      text: "Hi, I am Vishnu's website assistant. Ask me about pricing, demo projects, WhatsApp contact, or the kind of website you need.",
      suggestions: ["Pricing", "Services", "Demo Projects"],
      timestamp: getCurrentTimeLabel(),
    },
  ],
};

const elements = {
  menuToggle: document.getElementById("menuToggle"),
  mobileMenu: document.getElementById("mobileMenu"),
  tagStrip: document.getElementById("tagStrip"),
  servicesGrid: document.getElementById("servicesGrid"),
  projectsGrid: document.getElementById("projectsGrid"),
  whyStack: document.getElementById("whyStack"),
  pricingGrid: document.getElementById("pricingGrid"),
  testimonialsGrid: document.getElementById("testimonialsGrid"),
  chatToggle: document.getElementById("chatToggle"),
  chatPanel: document.getElementById("chatPanel"),
  chatBody: document.getElementById("chatBody"),
  quickReplies: document.getElementById("quickReplies"),
  chatInput: document.getElementById("chatInput"),
  chatSend: document.getElementById("chatSend"),
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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

function getBotReply(input) {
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
      suggestions: matchedReply.suggestions || ["Pricing", "Demo Projects", "WhatsApp Contact"],
    };
  }

  return {
    role: "bot",
    text:
      "I can help you with website pricing, demo projects, booking websites, SEO, or WhatsApp contact. Tell me your business type and I will suggest the best website.",
    suggestions: ["Pricing", "Demo Projects", "Booking Website", "WhatsApp Contact"],
  };
}

function renderTags() {
  elements.tagStrip.innerHTML = TAGS.map(
    (item) => `<div class="tag-item reveal">${escapeHtml(item)}</div>`
  ).join("");
}

function renderServices() {
  elements.servicesGrid.innerHTML = SERVICES.map(
    (service) => `
      <article class="service-card reveal">
        <div class="service-icon">${escapeHtml(service.icon)}</div>
        <h3 class="service-title">${escapeHtml(service.title)}</h3>
        <p class="service-copy">${escapeHtml(service.desc)}</p>
      </article>
    `
  ).join("");
}

function renderProjects() {
  elements.projectsGrid.innerHTML = PROJECTS.map(
    (project, index) => `
      <article class="project-card reveal">
        <div class="project-media">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" />
          <div class="project-index">0${index + 1}</div>
          <div class="project-name-overlay">${escapeHtml(project.title)}</div>
        </div>
        <div class="project-body">
          <p class="project-type">${escapeHtml(project.type)}</p>
          <p class="project-copy">${escapeHtml(project.desc)}</p>
          <a class="project-link button-secondary" href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer">
            Request Similar Website
          </a>
        </div>
      </article>
    `
  ).join("");
}

function renderWhyLines() {
  elements.whyStack.innerHTML = WHY_LINES.map(
    (item) => `<div class="why-line">${escapeHtml(item)}</div>`
  ).join("");
}

function renderPricing() {
  elements.pricingGrid.innerHTML = PRICING.map(
    (plan) => `
      <article class="pricing-card reveal ${plan.highlight ? "highlight" : ""}">
        ${plan.highlight ? '<div class="pricing-badge">Most Popular</div>' : ""}
        <h3 class="pricing-name">${escapeHtml(plan.name)}</h3>
        <p class="pricing-price">${escapeHtml(plan.price)}</p>
        <p class="pricing-note">${escapeHtml(plan.note)}</p>
        <div class="pricing-features">
          ${plan.features
            .map((feature) => `<div class="pricing-feature">${escapeHtml(feature)}</div>`)
            .join("")}
        </div>
        <a class="pricing-action" href="#contact">Get Started</a>
      </article>
    `
  ).join("");
}

function renderTestimonials() {
  elements.testimonialsGrid.innerHTML = TESTIMONIALS.map(
    (item) => `
      <article class="testimonial-card reveal">
        <p class="testimonial-copy">${escapeHtml(item.text)}</p>
        <p class="testimonial-name">${escapeHtml(item.name)}</p>
      </article>
    `
  ).join("");
}

function renderQuickReplies() {
  elements.quickReplies.innerHTML = QUICK_REPLIES.map(
    (item) => `
      <button class="quick-reply" type="button" data-send="${escapeHtml(item)}" ${
        state.isBotTyping ? "disabled" : ""
      }>
        ${escapeHtml(item)}
      </button>
    `
  ).join("");
}

function renderChat() {
  elements.chatPanel.hidden = !state.isChatOpen;
  elements.chatToggle.textContent = state.isChatOpen ? "Close Chat" : "Chat with Me";
  elements.chatSend.disabled = state.isBotTyping;

  elements.chatBody.innerHTML = state.messages
    .map((message) => {
      const suggestions =
        message.role === "bot" && Array.isArray(message.suggestions)
          ? `
              <div class="chat-suggestions">
                ${message.suggestions
                  .map(
                    (item) => `
                      <button class="chat-reply" type="button" data-send="${escapeHtml(item)}" ${
                        state.isBotTyping ? "disabled" : ""
                      }>
                        ${escapeHtml(item)}
                      </button>
                    `
                  )
                  .join("")}
              </div>
            `
          : "";

      const leadForm =
        message.kind === "lead_form" && state.isLeadCaptureOpen
          ? `
              <div class="lead-form">
                <input id="leadName" class="lead-input" type="text" placeholder="Your name" value="${escapeHtml(
                  state.leadName
                )}" />
                <input id="leadBusinessType" class="lead-input" type="text" placeholder="Business type (gym, hotel, restaurant...)" value="${escapeHtml(
                  state.leadBusinessType
                )}" />
                <button id="leadSubmit" class="lead-submit" type="button">Continue to WhatsApp</button>
              </div>
            `
          : "";

      return `
        <article class="chat-bubble ${message.role === "user" ? "user" : "bot"}">
          <div>${escapeHtml(message.text)}</div>
          ${message.timestamp ? `<div class="chat-time">${escapeHtml(message.timestamp)}</div>` : ""}
          ${suggestions}
          ${leadForm}
        </article>
      `;
    })
    .join("");

  if (state.isBotTyping) {
    elements.chatBody.insertAdjacentHTML(
      "beforeend",
      `
        <article class="chat-bubble bot">
          <div class="typing"><span></span><span></span><span></span></div>
        </article>
      `
    );
  }

  renderQuickReplies();
  elements.chatBody.scrollTop = elements.chatBody.scrollHeight;

  elements.chatBody.querySelectorAll("[data-send]").forEach((button) => {
    button.addEventListener("click", () => handleSend(button.dataset.send || ""));
  });

  const leadName = document.getElementById("leadName");
  const leadBusinessType = document.getElementById("leadBusinessType");
  const leadSubmit = document.getElementById("leadSubmit");

  if (leadName) {
    leadName.addEventListener("input", (event) => {
      state.leadName = event.target.value;
    });
  }

  if (leadBusinessType) {
    leadBusinessType.addEventListener("input", (event) => {
      state.leadBusinessType = event.target.value;
    });
  }

  if (leadSubmit) {
    leadSubmit.addEventListener("click", handleLeadSubmit);
  }
}

function handleSend(prefilledText) {
  const cleanInput = (prefilledText || elements.chatInput.value).trim();
  if (!cleanInput || state.isBotTyping) return;

  state.messages.push({
    role: "user",
    text: cleanInput,
    timestamp: getCurrentTimeLabel(),
  });

  elements.chatInput.value = "";
  renderChat();
  sendBotReply(cleanInput);
}

function sendBotReply(value) {
  state.isBotTyping = true;
  renderChat();

  window.setTimeout(() => {
    const lowerValue = value.trim().toLowerCase();

    if (
      lowerValue.includes("start project") ||
      lowerValue.includes("need website") ||
      lowerValue.includes("create website") ||
      lowerValue.includes("build website") ||
      lowerValue.includes("interested")
    ) {
      state.messages.push({
        role: "bot",
        text: "Awesome - let us collect your details so I can prepare the right website suggestion for you.",
        suggestions: ["Pricing", "Demo Projects", "WhatsApp Contact"],
        timestamp: getCurrentTimeLabel(),
        kind: "lead_form",
      });
      state.isLeadCaptureOpen = true;
      state.isBotTyping = false;
      renderChat();
      return;
    }

    const botMessage = getBotReply(value);
    state.messages.push({
      role: botMessage.role,
      text: botMessage.text,
      suggestions: botMessage.suggestions,
      timestamp: getCurrentTimeLabel(),
    });
    state.isBotTyping = false;
    renderChat();
  }, 900);
}

function handleLeadSubmit() {
  const cleanName = state.leadName.trim();
  const cleanBusinessType = state.leadBusinessType.trim();

  if (!cleanName || !cleanBusinessType) return;

  state.messages.push({
    role: "user",
    text: `My name is ${cleanName}. My business type is ${cleanBusinessType}.`,
    timestamp: getCurrentTimeLabel(),
  });

  state.messages.push({
    role: "bot",
    text: `Perfect, ${cleanName}. I am opening WhatsApp with your project details so you can contact Vishnu directly.`,
    suggestions: ["Pricing", "Demo Projects"],
    timestamp: getCurrentTimeLabel(),
  });

  state.isLeadCaptureOpen = false;
  state.leadName = "";
  state.leadBusinessType = "";
  renderChat();

  window.open(buildWhatsAppLeadUrl(cleanName, cleanBusinessType), "_blank", "noopener,noreferrer");
}

function toggleMenu() {
  state.isMobileMenuOpen = !state.isMobileMenuOpen;
  elements.menuToggle.classList.toggle("is-open", state.isMobileMenuOpen);
  elements.mobileMenu.classList.toggle("is-open", state.isMobileMenuOpen);
}

function toggleChat() {
  state.isChatOpen = !state.isChatOpen;
  renderChat();

  if (state.isChatOpen && !state.hasWelcomed) {
    state.hasWelcomed = true;
    state.isBotTyping = true;
    renderChat();

    window.setTimeout(() => {
      state.messages.push({
        role: "bot",
        text: "Welcome! I can quickly help you choose a website package, show demo ideas, capture your project details, or guide you to WhatsApp.",
        suggestions: ["Pricing", "Demo Projects", "Start Project"],
        timestamp: getCurrentTimeLabel(),
      });
      state.isBotTyping = false;
      renderChat();
    }, 700);
  }
}

function setupReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function setupMotionModel() {
  const motionModels = document.querySelectorAll("[data-motion-model]");
  if (!motionModels.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsHover = window.matchMedia("(hover: hover)").matches;

  motionModels.forEach((model) => {
    const resetMotion = () => {
      model.classList.remove("is-active");
      model.style.setProperty("--pointer-x", "50%");
      model.style.setProperty("--pointer-y", "50%");
      model.style.setProperty("--rotate-x", "0deg");
      model.style.setProperty("--rotate-y", "0deg");
    };

    resetMotion();

    if (prefersReducedMotion || !supportsHover) {
      return;
    }

    model.addEventListener("pointermove", (event) => {
      const rect = model.getBoundingClientRect();
      const relativeX = (event.clientX - rect.left) / rect.width;
      const relativeY = (event.clientY - rect.top) / rect.height;

      if (relativeX < 0 || relativeX > 1 || relativeY < 0 || relativeY > 1) {
        return;
      }

      const rotateY = (relativeX - 0.5) * 14;
      const rotateX = (0.5 - relativeY) * 12;

      model.classList.add("is-active");
      model.style.setProperty("--pointer-x", `${(relativeX * 100).toFixed(2)}%`);
      model.style.setProperty("--pointer-y", `${(relativeY * 100).toFixed(2)}%`);
      model.style.setProperty("--rotate-x", `${rotateX.toFixed(2)}deg`);
      model.style.setProperty("--rotate-y", `${rotateY.toFixed(2)}deg`);
    });

    model.addEventListener("pointerleave", resetMotion);
    model.addEventListener("pointercancel", resetMotion);
  });
}

function setupEvents() {
  elements.menuToggle.addEventListener("click", toggleMenu);
  elements.mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      state.isMobileMenuOpen = false;
      elements.menuToggle.classList.remove("is-open");
      elements.mobileMenu.classList.remove("is-open");
    });
  });

  elements.chatToggle.addEventListener("click", toggleChat);
  elements.chatSend.addEventListener("click", () => handleSend());
  elements.chatInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      handleSend();
    }
  });

  elements.quickReplies.addEventListener("click", (event) => {
    const button = event.target.closest("[data-send]");
    if (!button) return;
    handleSend(button.dataset.send || "");
  });
}

function init() {
  renderTags();
  renderServices();
  renderProjects();
  renderWhyLines();
  renderPricing();
  renderTestimonials();
  renderChat();
  setupReveal();
  setupMotionModel();
  setupEvents();
}

init();
