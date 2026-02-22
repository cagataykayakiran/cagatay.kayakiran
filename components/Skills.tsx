"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

const categories = [
  {
    title: "Backend",
    tags: [
      "Java 8/11/17", "Spring Boot", "Spring MVC", "Spring Data JPA",
      "Spring Security", "Hibernate", "REST API", "JWT / OAuth2", "Microservices",
    ],
  },
  {
    title: "Frontend",
    tags: [
      "React", "Next.js", "TypeScript", "JavaScript (ES6+)", "Redux",
      "Tailwind CSS", "HTML5", "CSS3 / SASS", "Responsive Design",
    ],
  },
  {
    title: "Veritabanı",
    tags: [
      "PostgreSQL", "MySQL", "MS SQL Server", "Redis",
      "Database Design", "Query Optimization",
    ],
  },
  {
    title: "Mesajlaşma & DevOps",
    tags: ["Kafka", "RabbitMQ", "Docker", "Git / GitHub", "CI/CD", "Maven", "Linux"],
  },
  {
    title: "Mobil",
    tags: ["Kotlin", "Android", "Jetpack Compose", "MVVM", "Dagger-Hilt", "Coroutines"],
  },
  {
    title: "Mimari & Metodoloji",
    tags: [
      "Clean Architecture", "OOP / SOLID", "Design Patterns",
      "Agile / Scrum", "TDD", "RBAC",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-[1100px] px-6">
        <SectionTitle number="02." title="Yetenekler" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              className="group rounded-xl border border-border bg-bg-card p-7 transition-all duration-300 hover:border-accent hover:shadow-[0_0_30px_rgba(99,102,241,0.15)]"
            >
              <h3 className="mb-4 text-xs font-semibold tracking-[0.15em] uppercase text-accent-light">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.tags.map((tag, tagIdx) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: catIdx * 0.08 + tagIdx * 0.04 }}
                    className="rounded-full border border-border bg-bg-primary px-3.5 py-1.5 text-xs font-medium text-text-secondary transition-all duration-300 hover:border-accent hover:bg-accent/15 hover:text-accent-light"
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
