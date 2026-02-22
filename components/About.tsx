"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const cards = [
  {
    icon: "</>",
    title: "Full Stack Developer",
    desc: "Backend'den frontend'e uçtan uca çözümler",
  },
  {
    icon: "⚙",
    title: "Microservices Architect",
    desc: "Dağıtık, ölçeklenebilir sistem tasarımı",
  },
  {
    icon: "⚡",
    title: "Performance Engineer",
    desc: "Sorgu optimizasyonu, caching ve CI/CD",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-[1100px] px-6">
        <SectionTitle number="01." title="Hakkımda" />

        <div className="grid items-start gap-16 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-5">
            {[
              <>
                Çukurova Üniversitesi Bilgisayar Mühendisliği mezunuyum.{" "}
                <strong className="text-text-primary">
                  3+ yıllık profesyonel deneyime
                </strong>{" "}
                sahip, backend ağırlıklı full stack bir yazılım geliştiriciyim.{" "}
                <strong className="text-text-primary">
                  Microservices mimarileri
                </strong>{" "}
                tasarlama ve karmaşık iş mantığını yöneten güçlü{" "}
                <strong className="text-text-primary">RESTful API&apos;ler</strong>{" "}
                geliştirme konusunda kanıtlanmış bir geçmişe sahibim.
              </>,
              <>
                <strong className="text-text-primary">Java 8+</strong> (11 ve
                17 dahil) ve{" "}
                <strong className="text-text-primary">Spring Ekosistemi</strong>{" "}
                ile yüksek performanslı backend servisleri inşa ediyorum.
                Frontend tarafında{" "}
                <strong className="text-text-primary">React</strong>,{" "}
                <strong className="text-text-primary">TypeScript</strong> ve
                modern UI kütüphaneleri ile kullanıcı dostu arayüzler
                geliştiriyorum.
              </>,
              <>
                <strong className="text-text-primary">Kafka</strong> ve{" "}
                <strong className="text-text-primary">RabbitMQ</strong> ile
                dağıtık sistemler,{" "}
                <strong className="text-text-primary">Redis</strong> ile
                gelişmiş cache stratejileri kullanıyorum.{" "}
                <strong className="text-text-primary">Spring Security</strong>,{" "}
                <strong className="text-text-primary">JWT</strong> ve{" "}
                <strong className="text-text-primary">OAuth2</strong> ile
                güvenli enterprise uygulamalar oluşturuyorum. Temiz kod,{" "}
                <strong className="text-text-primary">CI/CD</strong> iş
                akışları ve sürekli sistem iyileştirmeye adanmış bir
                geliştiriciyim.
              </>,
            ].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-base leading-relaxed text-text-secondary"
              >
                {text}
              </motion.p>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-xl border border-border bg-bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-bg-card-hover"
              >
                <div className="mb-3 text-2xl">{card.icon}</div>
                <h3 className="mb-1.5 font-semibold">{card.title}</h3>
                <p className="text-sm text-text-muted">{card.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
