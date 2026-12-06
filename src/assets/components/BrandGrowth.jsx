import React from "react";
import { motion } from "motion/react";
import TypeLabel from "../motion/TypeLabel";
import TextReveal from "../motion/TextReveal";
import Reveal from "../motion/Reveal";
import AnimatedNumber from "../motion/AnimatedNumber";
import { EASE_OUT, IN_VIEW } from "../motion/presets";

const STATS = [
  { value: 3, format: (n) => `₹${n}L+`, label: "Sponsorships raised for Code Relay 5.0" },
  { value: 2, format: (n) => String(n), label: "People on the sponsorship team, me included" },
  { value: 2, format: (n) => String(n), label: "Brands whose social media I run" },
];

const SKILLS = [
  {
    title: "Sponsorships & partnerships",
    body: "Pitched and closed ₹3 lakh+ in sponsorships for a national hackathon with just one colleague: finding the right brands, framing the value for them and following through.",
  },
  {
    title: "Brand & visual identity",
    body: "Illustration and graphic design that keep a brand recognisable everywhere it shows up, from the website to posters to a single story slide.",
  },
  {
    title: "Social media that converts",
    body: "I handle the socials for Code Relay and WebnD, so I know what makes people stop scrolling, engage and actually sign up.",
  },
  {
    title: "Product decisions that sell",
    body: "How a website is built shapes how the market responds to it: what gets noticed, trusted and bought. I design with that in mind, not just the code.",
  },
];

const CASES = [
  {
    name: "Code Relay 5.0",
    role: "Governor, WebnD · Sponsorships · Socials · Website",
    href: "#project-code-relay-5-0",
    points: [
      "National flagship hackathon of WebnD, the Web and Design Society under the Student Technology Council, IIT Bhubaneswar Gymkhana.",
      "Raised ₹3 lakh+ in sponsorships as a team of two.",
      "Run its social media alongside WebnD's, and built the official website that carries the event's brand.",
    ],
  },
  {
    name: "Tessch",
    role: "Design · Build · Backend",
    href: "#project-tessch",
    points: [
      "Live store for India's first modular sneaker brand.",
      "A new product category has to be understood before it can be sold, so the design decisions were made with the buyer in mind.",
      "Handled the database and backend security, so customers can trust the checkout as much as the product.",
    ],
  },
];

const GRID = { show: { transition: { staggerChildren: 0.08 } } };
const ITEM = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
};

const BrandGrowth = () => (
  <section id="Brand" className="w-full bg-white px-4 sm:px-6 py-16 sm:py-24">
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between font-TurretRoad font-extrabold tracking-widest text-xs sm:text-sm text-gray-500 border-b border-gray-200 pb-3">
        <TypeLabel text="[06] BRAND & GROWTH" className="text-gray-950" />
        <span className="text-right">OPEN TO BUSINESS GROWTH INTERNSHIPS</span>
      </div>

      <div className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-16 items-end">
        <h2 className="font-TurretRoad text-4xl sm:text-6xl lg:text-7xl font-extrabold text-gray-950 leading-[1.05]">
          <TextReveal
            segments={[
              { text: "I build for the" },
              { text: "market,", mark: "underline" },
              { text: "not just the browser." },
            ]}
          />
        </h2>
        <Reveal delay={0.3} className="font-TurretRoad text-base sm:text-lg font-bold text-gray-600">
          <p>
            As Governor of WebnD, IIT Bhubaneswar's Web and Design Society, I work on the business side of what we
            build: sponsorships, branding and social media. Every product decision changes how people find something,
            trust it and pay for it, and that is the part I enjoy most.
          </p>
        </Reveal>
      </div>

      {/* Numbers */}
      <div className="mt-12 sm:mt-16 grid grid-cols-3 border-y border-gray-950 divide-x divide-gray-200 font-TurretRoad">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="px-3 sm:px-6 py-5 sm:py-8 text-center">
            <AnimatedNumber
              value={s.value}
              format={s.format}
              className="block text-3xl sm:text-5xl lg:text-6xl font-extrabold text-gray-950 tabular-nums"
            />
            <span className="mt-2 block text-[10px] sm:text-sm font-bold tracking-widest uppercase text-gray-500">
              {s.label}
            </span>
          </Reveal>
        ))}
      </div>

      {/* What I bring */}
      <motion.ul
        className="mt-8 sm:mt-12 grid sm:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-2xl overflow-hidden"
        initial="hidden"
        whileInView="show"
        viewport={IN_VIEW}
        variants={GRID}
      >
        {SKILLS.map((s, i) => (
          <motion.li key={s.title} variants={ITEM} className="bg-white p-6 sm:p-8">
            <span className="font-TurretRoad text-xs font-extrabold tracking-widest text-gray-400">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-TurretRoad text-xl sm:text-2xl font-extrabold text-gray-950">{s.title}</h3>
            <p className="mt-2 text-sm sm:text-base leading-relaxed text-gray-600">{s.body}</p>
          </motion.li>
        ))}
      </motion.ul>

      {/* Case studies */}
      <div className="mt-12 sm:mt-16 mb-4 font-TurretRoad text-xs sm:text-sm font-extrabold tracking-widest text-gray-500">
        THE BUSINESS SIDE OF TWO PROJECTS
      </div>
      <motion.div
        className="grid md:grid-cols-2 gap-4 sm:gap-6"
        initial="hidden"
        whileInView="show"
        viewport={IN_VIEW}
        variants={GRID}
      >
        {CASES.map((c) => (
          <motion.a
            key={c.name}
            href={c.href}
            variants={ITEM}
            className="group flex flex-col rounded-2xl border-2 border-gray-950 p-6 sm:p-8 transition-colors duration-300 hover:bg-gray-950 hover:text-white"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-TurretRoad text-2xl sm:text-4xl font-extrabold">{c.name}</h3>
              <span aria-hidden className="text-2xl transition-transform duration-300 group-hover:rotate-45">↗</span>
            </div>
            <p className="mt-2 font-TurretRoad text-xs sm:text-sm font-bold tracking-wide text-gray-500 group-hover:text-gray-400">
              {c.role}
            </p>
            <ul className="mt-5 space-y-3">
              {c.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-sm sm:text-base leading-relaxed text-gray-700 group-hover:text-gray-200">
                  <span aria-hidden className="mt-[0.6em] h-px w-4 shrink-0 bg-current" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.a>
        ))}
      </motion.div>
    </div>
  </section>
);

export default BrandGrowth;
