"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="mx-auto max-w-[1100px] px-6">
        <SectionTitle number="04." title="Eğitim" />

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md rounded-xl border border-border border-t-[3px] border-t-accent bg-bg-card p-9 text-center transition-all duration-300 hover:border-accent"
          >
            <div className="mb-4 text-4xl">🎓</div>
            <h3 className="text-xl font-semibold">Bilgisayar Mühendisliği</h3>
            <p className="mt-2 font-medium text-accent-light">
              Çukurova Üniversitesi
            </p>
            <span className="mt-2 block font-[family-name:var(--font-mono)] text-xs text-text-muted">
              Eyl 2019 – Eyl 2023
            </span>
            <p className="mt-2 text-sm text-text-secondary">Lisans Derecesi</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-12 max-w-lg"
        >
          <h3 className="mb-5 text-center text-lg font-semibold text-accent-light">
            Diller
          </h3>
          <div className="flex justify-center gap-4">
            {[
              { name: "Türkçe", level: "Anadil" },
              { name: "İngilizce", level: "Profesyonel çalışma yetkinliği" },
            ].map((lang) => (
              <div
                key={lang.name}
                className="flex-1 rounded-xl border border-border bg-bg-card p-4 text-center transition-all duration-300 hover:border-accent"
              >
                <span className="block font-semibold">{lang.name}</span>
                <span className="mt-1 block text-xs text-text-muted">
                  {lang.level}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
