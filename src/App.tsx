import { useState, type ReactNode } from "react";
import { motion, MotionConfig, useReducedMotion, useScroll, useTransform } from "framer-motion";

const heroImage =
  "https://images.pexels.com/photos/14596555/pexels-photo-14596555.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1000&w=1800";

const lifestyleImage =
  "https://images.pexels.com/photos/7314811/pexels-photo-7314811.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=850&w=1400";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "Plans", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const features = [
  {
    title: "Live HD view, anywhere",
    copy: "Check your entryway, living room, or balcony in seconds from the Airtel Thanks app, wherever you are.",
    icon: CameraIcon,
  },
  {
    title: "AI-powered smart alerts",
    copy: "Person detection, package arrival, and unusual activity notifications tuned for busy Indian homes. No more false alarms from pets or curtains.",
    icon: BellIcon,
  },
  {
    title: "Encrypted cloud playback",
    copy: "Review important moments even if a camera is unplugged. Clips stored securely with end-to-end encryption, up to 30 days by plan.",
    icon: CloudIcon,
  },
  {
    title: "Two-way talk and siren",
    copy: "Speak to family, guide deliveries, or trigger a loud deterrent when something feels off.",
    icon: TalkIcon,
  },
  {
    title: "Professional home setup",
    copy: "An Airtel Home Advisor visits, recommends placement, installs, and pairs every camera. You're watching live in under 15 minutes.",
    icon: InstallIcon,
  },
  {
    title: "Privacy you control",
    copy: "DPDP Act compliant. Pause cameras, manage family access, and control exactly who sees what. Your data stays in India.",
    icon: LockIcon,
  },
];

const benefits = [
  {
    title: "Works with your Airtel broadband",
    copy: "Already an Airtel Xstream Fiber customer? Your home network is optimized for surveillance from day one. Dedicated bandwidth, zero lag on live view, and one unified bill.",
  },
  {
    title: "No technical complexity",
    copy: "An Airtel Home Advisor handles everything: placement, wiring, Wi-Fi optimization, and app setup. First-time buyers get the same experience as tech-savvy ones.",
  },
  {
    title: "One app for your entire home",
    copy: "Broadband, entertainment, cybersecurity, and now surveillance. Manage all your Airtel home services from a single app with one login and one support number.",
  },
];

const testimonials = [
  {
    quote:
      "My parents live alone in Lucknow. Now I check the front door from Dubai whenever I want. Setup took one Airtel visit.",
    name: "Ritika S.",
    detail: "NRI, parents in Tier-2 city",
  },
  {
    quote:
      "I run a clinic from home. The cameras double as security for my SOHO setup. One bill with my broadband, no extra vendor.",
    name: "Dr. Arjun M.",
    detail: "Home-office professional, Bengaluru",
  },
  {
    quote:
      "Our RWA evaluated three vendors. Airtel won because residents already had the broadband, so cameras just plugged into the same ecosystem.",
    name: "Neha P.",
    detail: "RWA Secretary, Noida housing society",
  },
];

const plans = [
  {
    name: "Home Watch",
    monthly: 299,
    annual: 249,
    description: "For apartments and single-entry coverage.",
    features: ["1 smart indoor camera", "Live HD view", "Motion and person alerts", "7-day cloud replay", "Professional installation"],
  },
  {
    name: "Home Secure",
    monthly: 499,
    annual: 399,
    description: "For families who want whole-home awareness.",
    features: ["2 smart cameras (indoor + outdoor)", "AI-powered activity alerts", "Two-way talk", "15-day cloud replay", "Family sharing (up to 4)"],
    highlighted: true,
  },
  {
    name: "Home Shield",
    monthly: 899,
    annual: 749,
    description: "For villas, independent homes, and SOHO setups.",
    features: ["4-camera bundle with NVR", "Indoor, outdoor, and doorbell options", "Siren and emergency trigger", "30-day cloud replay", "Priority support + cybersecurity add-on"],
  },
];

const faqs = [
  {
    question: "Do I need Airtel broadband to use this?",
    answer:
      "It works best with Airtel Xstream Fiber, which gives your cameras dedicated bandwidth for smooth live view and fast cloud uploads. If you already have Airtel broadband, setup is seamless. Not an Airtel broadband customer yet? We can bundle both in a single visit.",
  },
  {
    question: "Who installs the cameras?",
    answer:
      "A trained Airtel Home Advisor visits your home, recommends camera placement based on your layout, installs and pairs every device, and walks you through the app. The full setup typically takes under 15 minutes per camera.",
  },
  {
    question: "Is my video data safe?",
    answer:
      "All footage is encrypted end-to-end and stored on servers in India, fully compliant with the Digital Personal Data Protection Act, 2023. You control who has access, can pause any camera instantly, and manage family permissions from the app.",
  },
  {
    question: "Can renters use it?",
    answer:
      "Yes. Our indoor cameras use magnetic mounts and adhesive pads, so no drilling is needed. If you move, the Airtel team can reinstall at your new address at no extra charge within your plan period.",
  },
  {
    question: "What happens during a power or internet outage?",
    answer:
      "Live view and cloud uploads need an active connection. Cameras with local storage (Home Shield plan) continue recording to the onboard NVR during brief outages and sync to the cloud when connectivity resumes. For uninterrupted monitoring, pair with an Airtel broadband plan that includes router battery backup.",
  },
  {
    question: "Do I save if I already have Airtel broadband?",
    answer:
      "Yes. Existing Airtel Xstream Fiber customers get a bundled discount on surveillance plans. The more Airtel home services you use, the lower your combined monthly cost and the fewer vendors you deal with.",
  },
];

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const [selectedPlan, setSelectedPlan] = useState("Home Secure");
  const [openFaq, setOpenFaq] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.22], [0, -70]);
  const heroScale = useTransform(scrollYProgress, [0, 0.22], [1.06, 1.15]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-hidden bg-[#f7f4ef] text-[#171312] antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#171312] focus:shadow-2xl"
        >
          Skip to content
        </a>

        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
          <nav
            aria-label="Primary navigation"
            className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/50 bg-white/78 px-4 py-3 shadow-[0_18px_60px_rgba(20,10,8,0.10)] backdrop-blur-2xl sm:px-5"
          >
            <a href="#home" className="group flex items-center gap-3" aria-label="Airtel Home Surveillance home">
              <AirtelMark />
              <span className="leading-none">
                <span className="block text-sm font-bold tracking-[-0.02em] text-[#171312] sm:text-base">airtel</span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7d6e69] sm:text-[11px]">
                  Home Surveillance
                </span>
              </span>
            </a>

            <div className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#5d504b] transition hover:bg-[#171312]/5 hover:text-[#171312] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e40000]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href="#pricing"
                className="rounded-full px-4 py-2 text-sm font-semibold text-[#171312] transition hover:bg-[#171312]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e40000]"
              >
                View plans
              </a>
              <a
                href="#cta"
                className="group rounded-full bg-[#e40000] px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(228,0,0,0.28)] transition hover:-translate-y-0.5 hover:bg-[#c90000] hover:shadow-[0_16px_36px_rgba(228,0,0,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e40000] focus-visible:ring-offset-2"
              >
                Get early access
              </a>
            </div>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#171312]/10 bg-white text-[#171312] transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e40000] lg:hidden"
            >
              <span className="relative h-4 w-5">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition ${
                    menuOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition ${
                    menuOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition ${
                    menuOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </nav>

          {menuOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mx-auto mt-3 max-w-7xl rounded-[2rem] border border-white/60 bg-white/92 p-4 shadow-2xl backdrop-blur-2xl lg:hidden"
            >
              <div className="grid gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-2xl px-4 py-3 text-base font-semibold text-[#302825] transition hover:bg-[#f5ebe8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e40000]"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#cta"
                  onClick={() => setMenuOpen(false)}
                  className="mt-2 rounded-2xl bg-[#e40000] px-4 py-3 text-center text-base font-bold text-white shadow-[0_14px_30px_rgba(228,0,0,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e40000] focus-visible:ring-offset-2"
                >
                  Get early access
                </a>
              </div>
            </motion.div>
          ) : null}
        </header>

        <main id="main">
          <section id="home" className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#110b0a] px-5 pb-16 pt-36 text-white sm:px-8 lg:px-12 lg:pb-24">
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 origin-center bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(16,8,7,0.92) 0%, rgba(16,8,7,0.68) 38%, rgba(16,8,7,0.22) 100%), linear-gradient(180deg, rgba(16,8,7,0.28) 0%, rgba(16,8,7,0.52) 100%), url(${heroImage})`,
                y: prefersReducedMotion ? undefined : heroY,
                scale: prefersReducedMotion ? undefined : heroScale,
              }}
            />
            <div aria-hidden="true" className="ambient-hero absolute inset-0" />

            <div className="relative z-10 mx-auto w-full max-w-7xl">
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="max-w-4xl"
              >
                <div className="mb-6 flex items-center gap-4">
                  <AirtelMark inverted />
                  <span className="text-sm font-bold uppercase tracking-[0.38em] text-white/80">Airtel</span>
                </div>
                <h1 className="max-w-4xl text-5xl font-black leading-[0.9] tracking-[-0.07em] text-white sm:text-7xl lg:text-[7.8rem]">
                  Home Surveillance
                </h1>
                <p className="mt-6 max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.035em] text-white sm:text-4xl">
                  A safer home, professionally connected.
                </p>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/74 sm:text-lg">
                  Protect entrances, elders, kids, pets, and deliveries with AI-powered cameras, encrypted cloud playback, real-time alerts, and professional in-home setup by Airtel.
                </p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#cta"
                    className="group inline-flex items-center justify-center rounded-full bg-[#e40000] px-7 py-4 text-base font-bold text-white shadow-[0_18px_50px_rgba(228,0,0,0.36)] transition hover:-translate-y-1 hover:bg-[#ff1a1a] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#110b0a]"
                  >
                    Reserve my home kit
                    <ArrowIcon className="ml-2 transition group-hover:translate-x-1" />
                  </a>
                  <a
                    href="#showcase"
                    className="inline-flex items-center justify-center rounded-full border border-white/24 bg-white/12 px-7 py-4 text-base font-bold text-white backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/18 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#110b0a]"
                  >
                    See how it works
                  </a>
                </div>
              </motion.div>
            </div>
          </section>

          <section aria-labelledby="proof-heading" className="bg-[#f7f4ef] px-5 py-16 sm:px-8 lg:px-12">
            <Reveal className="mx-auto max-w-7xl">
              <div className="grid gap-10 border-y border-[#221814]/10 py-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
                <h2 id="proof-heading" className="text-3xl font-black tracking-[-0.055em] text-[#171312] sm:text-5xl">
                  Trust that already lives in the home.
                </h2>
                <div>
                  <p className="text-xl leading-9 tracking-[-0.025em] text-[#4d403b]">
                    You already trust Airtel to keep your home connected. Now the same network, the same app, and the same support team keep your home watched over, too.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold uppercase tracking-[0.2em] text-[#8c7a72]">
                    <span>Airtel ecosystem</span>
                    <span>Assisted setup</span>
                    <span>App-first control</span>
                    <span>Secure cloud replay</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          <section id="features" aria-labelledby="features-heading" className="bg-[#f7f4ef] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto max-w-7xl">
              <Reveal className="max-w-3xl">
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#e40000]">Features</p>
                <h2 id="features-heading" className="mt-4 text-4xl font-black tracking-[-0.06em] text-[#171312] sm:text-6xl">
                  Everything a protected home expects.
                </h2>
                <p className="mt-5 text-lg leading-8 text-[#6a5c56]">
                  Smart cameras, AI alerts, encrypted cloud, and professional installation. No hardware confusion, no DIY headaches, no third-party vendor to manage.
                </p>
              </Reveal>

              <motion.div
                className="mt-14 grid border-t border-[#221814]/10 lg:grid-cols-2"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-120px" }}
                variants={{ show: { transition: { staggerChildren: 0.08 } }, hidden: {} }}
              >
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <motion.article
                      key={feature.title}
                      variants={{
                        hidden: { opacity: 0, y: 22 },
                        show: { opacity: 1, y: 0, transition: { duration: 0.62, ease: "easeOut" } },
                      }}
                      className="group border-b border-[#221814]/10 py-8 transition lg:odd:border-r lg:odd:pr-10 lg:even:pl-10 lg:hover:bg-white/36"
                    >
                      <div className="flex gap-5">
                        <div className="mt-1 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#e40000] text-white shadow-[0_14px_30px_rgba(228,0,0,0.18)] transition group-hover:-translate-y-1 group-hover:rotate-3">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-black tracking-[-0.04em] text-[#171312]">{feature.title}</h3>
                          <p className="mt-3 max-w-xl text-base leading-7 text-[#685a54]">{feature.copy}</p>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </motion.div>
            </div>
          </section>

          <section id="showcase" aria-labelledby="showcase-heading" className="relative overflow-hidden bg-[#120b0a] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
            <div aria-hidden="true" className="ambient-showcase absolute inset-0" />
            <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <Reveal>
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#ff6a5f]">Product showcase</p>
                <h2 id="showcase-heading" className="mt-4 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
                  One app. Every angle. No guesswork.
                </h2>
                <p className="mt-6 text-lg leading-8 text-white/70">
                  Bring live camera views, recent cloud clips, family access, and alerts into a single polished control surface that feels unmistakably Airtel.
                </p>
                <div className="mt-10 grid gap-6 border-t border-white/12 pt-8 sm:grid-cols-2">
                  <ShowcaseMetric label="Per-camera setup" value="<15 min" />
                  <ShowcaseMetric label="Cloud retention" value="Up to 30 days" />
                  <ShowcaseMetric label="Family members" value="Up to 6" />
                  <ShowcaseMetric label="Support" value="24/7 Airtel Care" />
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="relative mx-auto max-w-3xl">
                  <div aria-hidden="true" className="signal-ring left-[12%] top-[14%]" />
                  <div aria-hidden="true" className="signal-ring signal-ring-delay right-[8%] top-[45%]" />
                  <motion.div
                    className="relative overflow-hidden rounded-[2.4rem] border border-white/14 bg-white/8 p-3 shadow-[0_40px_120px_rgba(0,0,0,0.42)] backdrop-blur-2xl"
                    whileHover={prefersReducedMotion ? undefined : { y: -8, rotateX: 1.2, rotateY: -1.2 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <div className="relative overflow-hidden rounded-[1.8rem] bg-[#0d0807]">
                      <img
                        src={lifestyleImage}
                        alt="Family relaxing at home while using connected devices"
                        className="h-[360px] w-full object-cover opacity-82 sm:h-[500px]"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0807] via-[#0d0807]/25 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                        <div className="rounded-[1.6rem] border border-white/16 bg-[#160d0c]/72 p-5 backdrop-blur-2xl sm:p-6">
                          <div className="flex items-start justify-between gap-5">
                            <div>
                              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/54">Live dashboard</p>
                              <h3 className="mt-2 text-2xl font-black tracking-[-0.04em]">Front door is clear</h3>
                            </div>
                            <span className="rounded-full bg-emerald-400/16 px-3 py-1 text-xs font-bold text-emerald-200 ring-1 ring-emerald-300/20">
                              Online
                            </span>
                          </div>
                          <div className="mt-6 grid grid-cols-3 gap-3">
                            {["Entry", "Living", "Balcony"].map((label, index) => (
                              <button
                                key={label}
                                type="button"
                                className={`rounded-2xl px-3 py-3 text-left text-sm font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                                  index === 0 ? "bg-[#e40000] text-white" : "bg-white/10 text-white/72 hover:bg-white/16"
                                }`}
                              >
                                {label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </Reveal>
            </div>
          </section>

          <section aria-labelledby="benefits-heading" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto max-w-7xl">
              <Reveal className="max-w-3xl">
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#e40000]">Why Airtel</p>
                <h2 id="benefits-heading" className="mt-4 text-4xl font-black tracking-[-0.06em] text-[#171312] sm:text-6xl">
                  Security that fits into your Airtel home.
                </h2>
              </Reveal>

              <div className="mt-14 grid gap-0 border-y border-[#221814]/10 lg:grid-cols-3">
                {benefits.map((benefit, index) => (
                  <Reveal
                    key={benefit.title}
                    delay={index * 0.08}
                    className="border-b border-[#221814]/10 py-9 last:border-b-0 lg:border-b-0 lg:border-r lg:pr-10 lg:pl-10 lg:first:pl-0 lg:last:border-r-0 lg:last:pr-0"
                  >
                    <span className="text-sm font-black text-[#e40000]">0{index + 1}</span>
                    <h3 className="mt-5 text-3xl font-black tracking-[-0.05em] text-[#171312]">{benefit.title}</h3>
                    <p className="mt-4 text-base leading-7 text-[#665852]">{benefit.copy}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section aria-labelledby="testimonials-heading" className="bg-[#f7f4ef] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto max-w-7xl">
              <Reveal className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
                <div>
                  <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#e40000]">Testimonials</p>
                  <h2 id="testimonials-heading" className="mt-4 text-4xl font-black tracking-[-0.06em] text-[#171312] sm:text-6xl">
                    Security that feels human.
                  </h2>
                </div>
                <p className="text-lg leading-8 text-[#665852]">
                  Real families using Airtel Home Surveillance to watch over what matters. From apartment entryways to independent homes and home offices.
                </p>
              </Reveal>

              <div className="mt-14 grid gap-8 lg:grid-cols-3">
                {testimonials.map((testimonial, index) => (
                  <Reveal key={testimonial.name} delay={index * 0.09}>
                    <figure className="h-full border-l border-[#221814]/14 pl-7">
                      <blockquote className="text-2xl font-semibold leading-snug tracking-[-0.04em] text-[#171312]">
                        "{testimonial.quote}"
                      </blockquote>
                      <figcaption className="mt-8">
                        <p className="font-black text-[#171312]">{testimonial.name}</p>
                        <p className="mt-1 text-sm font-medium text-[#7d6e69]">{testimonial.detail}</p>
                      </figcaption>
                    </figure>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section id="pricing" aria-labelledby="pricing-heading" className="bg-[#171312] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto max-w-7xl">
              <Reveal className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                <div className="max-w-3xl">
                  <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#ff6a5f]">Pricing</p>
                  <h2 id="pricing-heading" className="mt-4 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
                    Pick the plan that fits your home.
                  </h2>
                  <p className="mt-5 text-lg leading-8 text-white/68">
                    Every plan includes professional installation, the Airtel Thanks app, and 24/7 support. Airtel broadband customers save more with bundle pricing.
                  </p>
                </div>
                <div className="inline-flex rounded-full border border-white/12 bg-white/8 p-1 backdrop-blur-xl" role="group" aria-label="Billing period">
                  {(["monthly", "annual"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setBilling(option)}
                      className={`rounded-full px-5 py-2.5 text-sm font-bold capitalize transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                        billing === option ? "bg-white text-[#171312] shadow-lg" : "text-white/70 hover:text-white"
                      }`}
                      aria-pressed={billing === option}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </Reveal>

              <div className="mt-12 grid gap-5 lg:grid-cols-3">
                {plans.map((plan, index) => {
                  const isSelected = selectedPlan === plan.name;
                  const price = billing === "annual" ? plan.annual : plan.monthly;

                  return (
                    <Reveal key={plan.name} delay={index * 0.08}>
                      <button
                        type="button"
                        onClick={() => setSelectedPlan(plan.name)}
                        className={`group flex h-full w-full flex-col rounded-[2rem] border p-7 text-left transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                          isSelected || plan.highlighted
                            ? "border-[#ff4f45]/60 bg-white text-[#171312] shadow-[0_30px_90px_rgba(228,0,0,0.22)]"
                            : "border-white/12 bg-white/[0.055] text-white hover:-translate-y-2 hover:border-white/24 hover:bg-white/[0.085]"
                        }`}
                        aria-pressed={isSelected}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className={`text-sm font-bold uppercase tracking-[0.24em] ${isSelected || plan.highlighted ? "text-[#e40000]" : "text-[#ff8c84]"}`}>
                              {plan.name}
                            </p>
                            <p className={`mt-4 text-base leading-7 ${isSelected || plan.highlighted ? "text-[#6d5e58]" : "text-white/62"}`}>{plan.description}</p>
                          </div>
                          {plan.highlighted ? (
                            <span className="rounded-full bg-[#e40000] px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-white">
                              Popular
                            </span>
                          ) : null}
                        </div>
                        <div className="mt-8 flex items-end gap-2">
                          <span className="text-5xl font-black tracking-[-0.07em]">Rs. {price}</span>
                          <span className={`pb-2 text-sm font-bold ${isSelected || plan.highlighted ? "text-[#7d6e69]" : "text-white/52"}`}>/mo</span>
                        </div>
                        {billing === "annual" ? (
                          <p className={`mt-3 text-sm font-semibold ${isSelected || plan.highlighted ? "text-[#e40000]" : "text-[#ff8c84]"}`}>
                            Billed annually. Save Rs. {(plan.monthly - plan.annual) * 12}/year.
                          </p>
                        ) : (
                          <p className={`mt-3 text-sm font-semibold ${isSelected || plan.highlighted ? "text-[#7d6e69]" : "text-white/52"}`}>
                            Monthly flexibility for quick adoption.
                          </p>
                        )}
                        <ul className="mt-8 space-y-4">
                          {plan.features.map((item) => (
                            <li key={item} className="flex gap-3 text-sm font-semibold leading-6">
                              <CheckIcon className={`mt-0.5 h-5 w-5 shrink-0 ${isSelected || plan.highlighted ? "text-[#e40000]" : "text-[#ff8c84]"}`} />
                              <span className={isSelected || plan.highlighted ? "text-[#312925]" : "text-white/76"}>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <span
                          className={`mt-9 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-black transition ${
                            isSelected || plan.highlighted
                              ? "bg-[#e40000] text-white group-hover:bg-[#c90000]"
                              : "bg-white/10 text-white group-hover:bg-white/16"
                          }`}
                        >
                          Select {plan.name}
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
              <p className="mt-6 text-sm leading-6 text-white/48">
                All plans include GST. Camera hardware included on annual plans; monthly plans carry a refundable device deposit. Available in select cities.
              </p>
            </div>
          </section>

          <section id="faq" aria-labelledby="faq-heading" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr]">
              <Reveal>
                <p className="text-sm font-bold uppercase tracking-[0.28em] text-[#e40000]">FAQ</p>
                <h2 id="faq-heading" className="mt-4 text-4xl font-black tracking-[-0.06em] text-[#171312] sm:text-6xl">
                  Clear answers before the call.
                </h2>
                <p className="mt-5 text-lg leading-8 text-[#665852]">
                  Everything you need to know before getting started with Airtel Home Surveillance.
                </p>
              </Reveal>

              <div className="border-t border-[#221814]/10">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <Reveal key={faq.question} delay={index * 0.04}>
                      <div className="border-b border-[#221814]/10">
                        <button
                          type="button"
                          className="flex w-full items-center justify-between gap-6 py-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e40000] focus-visible:ring-offset-2"
                          aria-expanded={isOpen}
                          aria-controls={`faq-${index}`}
                          onClick={() => setOpenFaq(isOpen ? -1 : index)}
                        >
                          <span className="text-xl font-black tracking-[-0.035em] text-[#171312]">{faq.question}</span>
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f7f0ed] text-[#e40000] transition ${isOpen ? "rotate-45" : ""}`}>
                            <PlusIcon className="h-4 w-4" />
                          </span>
                        </button>
                        <motion.div
                          id={`faq-${index}`}
                          initial={false}
                          animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-3xl pb-7 text-base leading-8 text-[#665852]">{faq.answer}</p>
                        </motion.div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section id="cta" aria-labelledby="cta-heading" className="relative overflow-hidden bg-[#e40000] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
            <div aria-hidden="true" className="cta-ambient absolute inset-0" />
            <Reveal className="relative mx-auto max-w-7xl">
              <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                <div className="max-w-4xl">
                  <div className="mb-6 flex items-center gap-4">
                    <AirtelMark inverted />
                    <span className="text-sm font-bold uppercase tracking-[0.34em] text-white/72">Airtel Home Surveillance</span>
                  </div>
                  <h2 id="cta-heading" className="text-5xl font-black leading-[0.94] tracking-[-0.07em] sm:text-7xl lg:text-8xl">
                    Your home deserves to feel safe, always.
                  </h2>
                  <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76">
                    Enter your number and an Airtel Home Advisor will call you back to recommend the right plan, answer questions, and schedule a free installation visit.
                  </p>
                </div>
                <form className="w-full max-w-md rounded-[2rem] border border-white/18 bg-white/12 p-4 shadow-[0_35px_90px_rgba(40,0,0,0.24)] backdrop-blur-2xl" onSubmit={(event) => event.preventDefault()}>
                  <label htmlFor="phone" className="sr-only">
                    Mobile number
                  </label>
                  <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      placeholder="Enter mobile number"
                      className="min-h-14 flex-1 rounded-full border border-white/20 bg-white px-5 text-base font-semibold text-[#171312] outline-none transition placeholder:text-[#8a7b75] focus:ring-4 focus:ring-white/28"
                    />
                    <button
                      type="submit"
                      className="min-h-14 rounded-full bg-[#171312] px-6 text-base font-black text-white transition hover:-translate-y-0.5 hover:bg-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#e40000]"
                    >
                      Request callback
                    </button>
                  </div>
                  <p className="px-2 pt-4 text-xs leading-5 text-white/70">
                    By submitting, you agree to receive a callback from Airtel. Available in select cities. No spam, ever.
                  </p>
                </form>
              </div>
            </Reveal>
          </section>
        </main>

        <footer className="bg-[#120b0a] px-5 py-12 text-white sm:px-8 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 border-t border-white/10 pt-10 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <a href="#home" className="inline-flex items-center gap-3" aria-label="Back to Airtel Home Surveillance home">
                <AirtelMark inverted />
                <span>
                  <span className="block text-base font-black">airtel</span>
                  <span className="block text-xs font-bold uppercase tracking-[0.24em] text-white/48">Home Surveillance</span>
                </span>
              </a>
              <p className="mt-5 max-w-sm text-sm leading-6 text-white/52">
                Smart home surveillance by Airtel. AI-powered cameras, encrypted cloud, professional setup, and 24/7 support. Part of the Airtel connected home ecosystem.
              </p>
            </div>
            <div className="grid gap-8 text-sm sm:grid-cols-3">
              <FooterGroup title="Product" links={["Features", "Plans", "Installation", "Cloud storage"]} />
              <FooterGroup title="Support" links={["Help center", "Airtel Thanks app", "Request callback", "City availability"]} />
              <FooterGroup title="Legal" links={["Privacy policy", "Terms of service", "DPDP compliance", "Disclosures"]} />
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}

function ShowcaseMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-l border-white/12 pl-5">
      <p className="text-3xl font-black tracking-[-0.055em] text-white">{value}</p>
      <p className="mt-1 text-sm font-semibold text-white/48">{label}</p>
    </div>
  );
}

function FooterGroup({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h3 className="font-black text-white">{title}</h3>
      <ul className="mt-4 space-y-3 text-white/52">
        {links.map((link) => (
          <li key={link}>
            <a href="#home" className="transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AirtelMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center" aria-hidden="true">
      <span className="absolute h-9 w-9 rotate-[-26deg] rounded-[65%_38%_62%_42%] bg-[#e40000] shadow-[0_14px_30px_rgba(228,0,0,0.35)] transition-transform group-hover:rotate-[-16deg]" />
      <span className={`absolute h-4 w-4 translate-x-1 rounded-full ${inverted ? "bg-[#120b0a]" : "bg-white"}`} />
    </span>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={`h-4 w-4 ${className}`} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="m4 10.5 3.5 3.5L16 5.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

function CameraIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h7A2.5 2.5 0 0 1 16 8.5v5A2.5 2.5 0 0 1 13.5 16h-7A2.5 2.5 0 0 1 4 13.5v-5Z" stroke="currentColor" strokeWidth="2" />
      <path d="m16 10 4-2.2v6.4L16 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 12.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function BellIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 9.5a6 6 0 0 0-12 0c0 7-2.5 7-2.5 8.5h17C20.5 16.5 18 16.5 18 9.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 21h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M19.5 4.5 21 3M3 3l1.5 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CloudIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7.5 18.5h9a4 4 0 0 0 .7-7.94A6 6 0 0 0 5.9 9.5 4.7 4.7 0 0 0 7.5 18.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8v6m0 0 2.5-2.5M12 14l-2.5-2.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TalkIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v6A2.5 2.5 0 0 1 17.5 15H12l-5 4v-4h-.5A2.5 2.5 0 0 1 4 12.5v-6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 9h8M8 12h5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function InstallIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14.5 5.5 18 2l4 4-3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m15 9-7.5 7.5a2.1 2.1 0 0 1-3-3L12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 18h7M17.5 14.5v7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function LockIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 10V8a5 5 0 0 1 10 0v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M6.5 10h11A2.5 2.5 0 0 1 20 12.5v5A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-5A2.5 2.5 0 0 1 6.5 10Z" stroke="currentColor" strokeWidth="2" />
      <path d="M12 14v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
