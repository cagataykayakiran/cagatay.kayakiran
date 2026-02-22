"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

function CountUp({ target, duration = 1500 }: { target: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const el = ref.current;
    if (!el) return;

    let current = 0;
    const stepTime = duration / target;
    const timer = setInterval(() => {
      current++;
      el.textContent = String(current);
      if (current >= target) clearInterval(timer);
    }, stepTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <span ref={ref} className="text-3xl font-extrabold text-text-primary md:text-4xl">0</span>;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" as const, delay },
});

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-screen max-w-[1100px] flex-col items-center justify-center gap-12 px-6 pt-36 pb-20 md:flex-row md:gap-16 md:pt-32"
    >
      <div className="z-[1] flex-1 text-center md:text-left">
        <motion.div
          {...fadeUp(0)}
          className="mb-6 inline-block rounded-full border border-accent/30 bg-accent/15 px-4 py-1.5 text-xs font-medium tracking-widest uppercase text-accent-light"
        >
          Full Stack Developer
        </motion.div>

        <motion.h1 {...fadeUp(0.1)}>
          <span className="mb-2 block text-base font-normal text-text-secondary md:text-lg">
            Merhaba, ben
          </span>
          <span className="block bg-gradient-to-br from-accent to-purple-500 bg-clip-text text-4xl leading-tight font-extrabold text-transparent md:text-6xl lg:text-7xl">
            Çağatay
            <br />
            Kayakıran
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.3)}
          className="mx-auto mt-6 max-w-[480px] text-base leading-relaxed text-text-secondary md:mx-0 md:text-lg"
        >
          3+ yıl deneyimli{" "}
          <span className="font-semibold text-accent-light">
            Full Stack Developer
          </span>
          . Java &amp; Spring Boot ile ölçeklenebilir backend sistemler, React
          ile modern frontend arayüzler tasarlıyor ve geliştiriyorum.
        </motion.p>

        <motion.div
          {...fadeUp(0.4)}
          className="mt-9 flex justify-center gap-4 md:justify-start"
        >
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-br from-accent to-purple-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 transition-transform hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/30"
          >
            İletişime Geç
          </a>
          <a
            href="#experience"
            className="rounded-xl border border-accent px-7 py-3 text-sm font-semibold text-accent-light transition-all hover:-translate-y-0.5 hover:bg-accent/15"
          >
            Deneyimlerim
          </a>
        </motion.div>

        <motion.div
          {...fadeUp(0.5)}
          className="mt-14 flex justify-center gap-12 md:justify-start"
        >
          {[
            { target: 3, label: "Yıl Deneyim" },
            { target: 5, label: "Şirket" },
            { target: 10, label: "Proje" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div>
                <CountUp target={stat.target} />
                <span className="text-xl font-bold text-accent">+</span>
              </div>
              <span className="mt-1 block text-[0.7rem] tracking-widest uppercase text-text-muted">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div {...fadeUp(0.4)} className="w-full flex-[0.9] md:w-auto">
        <div className="overflow-hidden rounded-2xl border border-border bg-bg-secondary shadow-2xl shadow-black/40">
          <div className="flex items-center gap-3 border-b border-border bg-bg-card px-5 py-3.5">
            <div className="flex gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>
            <span className="font-[family-name:var(--font-mono)] text-xs text-text-muted">
              FullStackDev.java
            </span>
          </div>
          <pre className="overflow-x-auto p-6 font-[family-name:var(--font-mono)] text-xs leading-relaxed text-text-secondary md:text-sm">
            <code>{`\u001b[0m`}<span className="text-purple-400">public class</span>{" "}
              <span className="text-sky-400">FullStackDev</span>{" "}{"{\n\n"}
              {"    "}<span className="text-purple-400">private</span> String name = <span className="text-green-400">&quot;Çağatay&quot;</span>;{"\n"}
              {"    "}<span className="text-purple-400">private</span> String role = <span className="text-green-400">&quot;Full Stack&quot;</span>;{"\n\n"}
              {"    "}<span className="text-purple-400">private</span> String[] backend = {"{\n"}
              {"        "}<span className="text-green-400">&quot;Java&quot;</span>, <span className="text-green-400">&quot;Spring Boot&quot;</span>,{"\n"}
              {"        "}<span className="text-green-400">&quot;Microservices&quot;</span>, <span className="text-green-400">&quot;Kafka&quot;</span>{"\n"}
              {"    }\n\n"}
              {"    "}<span className="text-purple-400">private</span> String[] frontend = {"{\n"}
              {"        "}<span className="text-green-400">&quot;React&quot;</span>, <span className="text-green-400">&quot;TypeScript&quot;</span>,{"\n"}
              {"        "}<span className="text-green-400">&quot;Next.js&quot;</span>, <span className="text-green-400">&quot;Tailwind&quot;</span>{"\n"}
              {"    }\n\n"}
              {"    "}<span className="text-purple-400">public</span> String <span className="text-amber-400">getPassion</span>() {"{\n"}
              {"        "}<span className="text-purple-400">return</span> <span className="text-green-400">&quot;End-to-end solutions&quot;</span>;{"\n"}
              {"    }\n}"}
            </code>
          </pre>
        </div>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.div
          {...fadeUp(0.6)}
          className="flex h-10 w-[26px] items-start justify-center rounded-xl border-2 border-border-light pt-2"
        >
          <motion.div
            animate={{ y: [0, 12], opacity: [1, 0] }}
            transition={{ duration: 2, ease: "easeOut", repeat: Infinity }}
            className="h-2 w-[3px] rounded-full bg-accent"
          />
        </motion.div>
      </div>
    </section>
  );
}
