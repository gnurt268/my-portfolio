"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { Download, Mail, MapPin } from "lucide-react";
import { profile, ui, t } from "@/data/content";
import { useLang } from "@/lib/i18n";
import { GithubIcon, LinkedinIcon } from "./icons";

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export function Hero() {
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const orbY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const orbOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.25]);
  const wordY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const wordOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.1 } },
  };

  return (
    <section
      ref={ref}
      id="about"
      className="relative isolate overflow-hidden px-4 pt-12 pb-20 sm:px-6 sm:pt-20 sm:pb-28"
    >
      {/* Big faint word behind the orb (text-behind-object). */}
      <motion.span
        aria-hidden
        style={{ y: wordY, opacity: wordOpacity }}
        className="pointer-events-none absolute inset-x-0 top-[34%] -z-[1] select-none text-center text-[28vw] font-black uppercase leading-none tracking-tighter text-foreground/[0.045]"
      >
        NVT
      </motion.span>

      {/* Glowing orb. */}
      <motion.div
        aria-hidden
        style={{ y: orbY, scale: orbScale, opacity: orbOpacity }}
        className="pointer-events-none absolute left-1/2 top-2 -z-[1] -translate-x-1/2"
      >
        <div className="relative h-[20rem] w-[20rem] sm:h-[24rem] sm:w-[24rem]">
          <div
            className="absolute inset-0 rounded-full opacity-70 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(129,140,248,0.55), transparent 65%)" }}
          />
          <div
            className="ring-spin absolute inset-[20%] rounded-full opacity-60"
            style={{
              background:
                "conic-gradient(from 0deg, transparent, rgba(168,85,247,0.6), transparent 45%)",
            }}
          />
          <div
            className="absolute inset-[26%] rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #c4b5fd, #6366f1 45%, #312e81 100%)",
              boxShadow: "0 0 80px rgba(99,102,241,0.45)",
            }}
          />
        </div>
      </motion.div>

      {/* Content. */}
      <motion.div
        variants={container}
        initial={reduce ? false : "hidden"}
        animate="show"
        className="relative z-10 flex flex-col items-center text-center"
      >
        <motion.span
          variants={item}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-card-border bg-card/70 px-3 py-1 text-xs font-medium text-muted backdrop-blur"
        >
          <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-500" />
          {t(ui.hero.available, lang)}
        </motion.span>

        <motion.div variants={item} className="avatar-float relative">
          <div
            className="ring-spin absolute -inset-[3px] rounded-full"
            style={{
              background:
                "conic-gradient(from 0deg, var(--primary), #a78bfa, #ec4899, var(--primary))",
            }}
          />
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={144}
            height={144}
            unoptimized
            priority
            className="relative block h-32 w-32 rounded-full bg-card object-cover object-top sm:h-36 sm:w-36"
          />
        </motion.div>

        <motion.p variants={item} className="mt-7 text-sm font-medium text-primary">
          {t(ui.hero.greeting, lang)}
        </motion.p>
        <motion.h1
          variants={item}
          className="text-gradient mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl"
        >
          {profile.name}
        </motion.h1>
        <motion.p variants={item} className="mt-2 text-lg font-semibold text-muted">
          {t(ui.hero.role, lang)}
        </motion.p>
        <motion.p
          variants={item}
          className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted"
        >
          <MapPin className="h-4 w-4" />
          {t(ui.hero.location, lang)}
        </motion.p>

        <motion.p variants={item} className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
          {t(ui.hero.objective, lang)}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={profile.cvPath}
            download
            className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-transform hover:scale-105"
            style={{ backgroundImage: "linear-gradient(120deg, var(--primary), #8b5cf6)" }}
          >
            <Download className="h-4 w-4" />
            {t(ui.hero.downloadCV, lang)}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-card-border bg-card/50 px-5 py-2.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-primary/50 hover:text-primary"
          >
            {t(ui.hero.contactMe, lang)}
          </a>
        </motion.div>

        <motion.div variants={item} className="mt-7 flex items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted transition-all hover:scale-110 hover:text-primary"
          >
            <GithubIcon className="h-6 w-6" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted transition-all hover:scale-110 hover:text-primary"
          >
            <LinkedinIcon className="h-6 w-6" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-muted transition-all hover:scale-110 hover:text-primary"
          >
            <Mail className="h-6 w-6" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
