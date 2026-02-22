"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const experiences = [
  {
    title: "Software Developer",
    company: "Teamso",
    date: "Ara 2024 – Günümüz",
    tech: ["Java", "Spring Boot", "Spring Data JPA", "Hibernate", "MySQL", "Redis", "Docker"],
    details: [
      "Enterprise seviye uygulamalar için Java ve Spring Boot ile yüksek performanslı, ölçeklenebilir backend servisleri tasarlama ve geliştirme",
      "MySQL ile ilişkisel veritabanı yönetimi, Spring Data JPA ve Hibernate ile optimize edilmiş veri erişimi ve ORM",
      "SQL sorgu optimizasyonu, Redis ile gelişmiş caching mekanizmaları ve yük dengeleme stratejileri ile performans iyileştirme",
      "Spring Security, JWT ve RBAC ile kapsamlı güvenlik çerçevesi implementasyonu",
    ],
  },
  {
    title: "Software Developer",
    company: "Ülker",
    date: "Kas 2023 – Ara 2024",
    tech: ["Java", "Spring Boot", "JPA", "Hibernate", "MS SQL Server", "T-SQL"],
    details: [
      "Satış iş akışlarını otomatize etmek için Java ve Spring Boot ile güçlü RESTful API'ler tasarlama ve geliştirme",
      "Microsoft SQL Server ile ilişkisel veritabanı mimarisi, veri bütünlüğü ve yüksek erişilebilirlik sağlama",
      "Karmaşık T-SQL sorgularını optimize etme, Hibernate/JPA ile gerçek zamanlı satış operasyonları için yüksek hızlı veri erişimi",
      "KPI ve satış metriklerini izlemek için otomatik raporlama modülleri geliştirme",
    ],
  },
  {
    title: "Software Developer",
    company: "Beko",
    date: "Haz 2023 – Eki 2023",
    tech: ["Kotlin", "Java", "Jetpack Compose", "MVVM", "Dagger-Hilt", "Coroutines"],
    details: [
      "Android TV uygulamaları tasarlama ve geliştirme, büyük ekran cihazlar için sürükleyici kullanıcı deneyimleri",
      "Jetpack Compose ve Kotlin ile responsive ve dinamik kullanıcı arayüzleri oluşturma",
      "MVVM ve Clean Architecture prensipleri ile modüler, ölçeklenebilir ve bakımı kolay kod yapısı",
      "Dagger-Hilt ile bağımlılık yönetimi ve Kotlin Coroutines ile arka plan görevleri optimizasyonu",
    ],
  },
  {
    title: "Full Stack Developer",
    company: "İnfina Yazılım",
    date: "Tem 2023 – Eyl 2023",
    tech: ["Java", "Spring Boot", "React", "JavaScript", "MySQL", "Docker"],
    details: [
      "Java/Spring Boot backend ve React frontend odaklı kapsamlı full-stack geliştirme programı tamamlama",
      "Spring Boot, JPA/Hibernate ve MySQL ile güvenli ve yüksek performanslı backend mimarisi geliştirme",
      "React, JavaScript (ES6+) ve CSS ile sezgisel ve responsive kullanıcı arayüzü mühendisliği",
      "Docker ile uygulama containerization, tutarlı geliştirme ve dağıtım ortamları sağlama",
    ],
  },
  {
    title: "Software Developer",
    company: "E-Commint",
    date: "Eki 2022 – Haz 2023",
    tech: ["Java", "Spring Boot", "JPA", "Hibernate", "SAP Hybris"],
    details: [
      "Java ve Spring Boot ile backend servislerinin geliştirilmesi ve bakımı",
      "SAP Hybris platformu üzerinde e-ticaret çözümlerinin implementasyonu",
      "JPA/Hibernate ile veritabanı operasyonlarının yönetimi ve optimizasyonu",
      "Mevcut sistemlerdeki teknik sorunların analizi, teşhisi ve çözümü",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-[1100px] px-6">
        <SectionTitle number="03." title="İş Deneyimi" />

        <div className="relative pl-10">
          <div className="absolute top-0 bottom-0 left-[7px] w-0.5 bg-gradient-to-b from-accent via-border to-transparent" />

          {experiences.map((exp, i) => (
            <motion.div
              key={`${exp.company}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative mb-10"
            >
              <div className="absolute -left-10 top-1.5 z-[1] h-4 w-4 rounded-full border-[3px] border-accent bg-bg-primary transition-all duration-300 group-hover:bg-accent group-hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]" />

              <div className="rounded-xl border border-border bg-bg-card p-7 transition-all duration-300 hover:border-accent hover:shadow-lg hover:shadow-black/20">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{exp.title}</h3>
                    <span className="text-sm font-medium text-accent-light">
                      {exp.company}
                    </span>
                  </div>
                  <span className="shrink-0 font-[family-name:var(--font-mono)] text-xs text-text-muted">
                    {exp.date}
                  </span>
                </div>

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[0.7rem] font-medium text-accent-light"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2">
                  {exp.details.map((detail, j) => (
                    <li
                      key={j}
                      className="relative pl-5 text-sm text-text-secondary before:absolute before:left-0 before:text-accent before:content-['▹']"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
