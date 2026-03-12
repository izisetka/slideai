"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
};

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Генерация за секунды",
    description: "Введите тему — получите готовую презентацию. ИИ создаёт структуру, тексты и оформление автоматически.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
    title: "4 профессиональных шаблона",
    description: "Корпоративный, современный, минималистичный и креативный — выберите стиль под вашу задачу.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Экспорт в PPTX",
    description: "Скачивайте готовую презентацию в формате PowerPoint. Полная поддержка кириллицы.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Превью в браузере",
    description: "Просматривайте слайды прямо в браузере с навигацией клавишами. Как в настоящем PowerPoint.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    ),
    title: "Полностью на русском",
    description: "Весь контент генерируется на русском языке. Идеально для российского рынка.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
    title: "Адаптивный дизайн",
    description: "Работает на любом устройстве — от мобильного телефона до широкоформатного монитора.",
  },
];

const pricingPlans = [
  {
    name: "Бесплатно",
    price: "0 ₽",
    period: "",
    description: "Попробуйте SlideAI без обязательств",
    features: ["3 презентации", "Все шаблоны", "Экспорт в PPTX", "До 10 слайдов"],
    cta: "Начать бесплатно",
    popular: false,
  },
  {
    name: "Про",
    price: "599 ₽",
    period: "/мес",
    description: "Для активных пользователей",
    features: [
      "Безлимитные презентации",
      "Все шаблоны",
      "До 15 слайдов",
      "Приоритетная генерация",
      "Экспорт в PDF и PPTX",
    ],
    cta: "Подключить Про",
    popular: true,
  },
  {
    name: "Разовая",
    price: "99 ₽",
    period: "",
    description: "Одна презентация без подписки",
    features: ["1 презентация", "Все шаблоны", "До 15 слайдов", "Экспорт в PDF и PPTX"],
    cta: "Купить",
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <motion.div
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <div className="text-center max-w-4xl mx-auto">
            <motion.div variants={fadeUp} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary text-sm font-medium rounded-full">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Новый ИИ-генератор презентаций
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-dark leading-tight mb-6"
            >
              Создавайте презентации{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                за секунды
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Введите тему — ИИ сгенерирует профессиональную презентацию с продуманной структурой, текстами и стильным оформлением
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/create"
                className="px-8 py-4 bg-primary text-white text-lg font-semibold rounded-2xl hover:bg-primary-600 transition-all shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                Создать презентацию бесплатно
              </Link>
              <a
                href="#features"
                className="px-8 py-4 bg-white text-dark text-lg font-semibold rounded-2xl border-2 border-gray-200 hover:border-primary/30 transition-all"
              >
                Узнать больше
              </a>
            </motion.div>
          </div>

          {/* Demo slide preview */}
          <motion.div
            variants={fadeUp}
            className="mt-16 max-w-4xl mx-auto"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
              <div className="slide-aspect bg-gradient-to-br from-slate-900 to-blue-950 p-8 sm:p-12 flex flex-col justify-center">
                <div className="w-16 h-1 bg-blue-500 rounded mb-6" />
                <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
                  Маркетинговая стратегия 2025
                </h2>
                <p className="text-blue-200 text-sm sm:text-lg">
                  Комплексный план развития и продвижения бренда
                </p>
                <div className="absolute bottom-4 right-4 flex gap-1.5">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? "bg-blue-500" : "bg-white/20"}`} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-dark mb-4">Всё что нужно для идеальной презентации</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Мощный ИИ в сочетании с профессиональными шаблонами — ваш результат за минуту
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-dark mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-dark mb-4">Простые и прозрачные тарифы</h2>
            <p className="text-lg text-gray-600">Начните бесплатно, обновите когда будете готовы</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className={`rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-dark text-white ring-2 ring-primary shadow-2xl scale-105"
                    : "bg-white border-2 border-gray-100"
                }`}
              >
                {plan.popular && (
                  <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-medium rounded-full mb-4">
                    Популярный
                  </span>
                )}
                <h3 className={`text-xl font-bold mb-2 ${plan.popular ? "text-white" : "text-dark"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${plan.popular ? "text-white" : "text-dark"}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ${plan.popular ? "text-gray-300" : "text-gray-500"}`}>
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <svg className={`w-5 h-5 flex-shrink-0 ${plan.popular ? "text-primary-300" : "text-primary"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={plan.popular ? "text-gray-200" : "text-gray-600"}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/create"
                  className={`block w-full py-3 text-center rounded-xl font-medium transition-colors ${
                    plan.popular
                      ? "bg-primary text-white hover:bg-primary-400"
                      : "bg-gray-100 text-dark hover:bg-gray-200"
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Готовы создать презентацию?</h2>
            <p className="text-xl text-white/80 mb-8">
              Первые 3 презентации бесплатно. Без регистрации.
            </p>
            <Link
              href="/create"
              className="inline-block px-10 py-4 bg-white text-primary text-lg font-semibold rounded-2xl hover:bg-gray-50 transition-colors shadow-xl"
            >
              Попробовать бесплатно
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
