"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Zap,
  Layout,
  Download,
  Monitor,
  Globe,
  Smartphone,
  FileText,
  Sparkles,
  ArrowRight,
  Check,
  Star,
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedGradientText } from "@/components/magicui/animated-gradient-text";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { Particles } from "@/components/magicui/particles";
import { MagicCard } from "@/components/magicui/magic-card";
import { BorderBeam } from "@/components/magicui/border-beam";
import { ShineBorder } from "@/components/magicui/shine-border";
import { Marquee } from "@/components/magicui/marquee";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { BentoGrid } from "@/components/magicui/bento-grid";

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
    Icon: Zap,
    name: "Генерация за секунды",
    description: "Введите тему — получите готовую презентацию. ИИ создаёт структуру, тексты и оформление автоматически.",
    className: "col-span-3 lg:col-span-1",
  },
  {
    Icon: Layout,
    name: "4 профессиональных шаблона",
    description: "Корпоративный, современный, минималистичный и креативный — выберите стиль под вашу задачу.",
    className: "col-span-3 lg:col-span-2",
  },
  {
    Icon: Download,
    name: "Экспорт в PPTX",
    description: "Скачивайте готовую презентацию в формате PowerPoint. Полная поддержка кириллицы.",
    className: "col-span-3 lg:col-span-2",
  },
  {
    Icon: Monitor,
    name: "Превью в браузере",
    description: "Просматривайте слайды прямо в браузере с навигацией клавишами. Как в настоящем PowerPoint.",
    className: "col-span-3 lg:col-span-1",
  },
  {
    Icon: Globe,
    name: "Полностью на русском",
    description: "Весь контент генерируется на русском языке. Идеально для российского рынка.",
    className: "col-span-3 lg:col-span-1",
  },
  {
    Icon: Smartphone,
    name: "Адаптивный дизайн",
    description: "Работает на любом устройстве — от мобильного телефона до широкоформатного монитора.",
    className: "col-span-3 lg:col-span-2",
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

const reviews = [
  { name: "Алексей М.", role: "Маркетолог", text: "Сэкономил часы работы. Теперь делаю презентации для клиентов за 5 минут!", rating: 5 },
  { name: "Елена К.", role: "Преподаватель", text: "Идеально для подготовки лекций. Структура всегда логичная и понятная.", rating: 5 },
  { name: "Дмитрий В.", role: "Стартапер", text: "Питч-дек для инвесторов готов за минуту. Очень удобный инструмент.", rating: 5 },
  { name: "Мария С.", role: "HR-менеджер", text: "Использую для онбординга новых сотрудников. Экономит массу времени.", rating: 5 },
  { name: "Павел Т.", role: "Студент", text: "Спас мою курсовую! Презентация получилась лучше, чем у всей группы.", rating: 5 },
  { name: "Ольга Н.", role: "Дизайнер", text: "Хорошая основа для быстрого прототипирования презентаций.", rating: 4 },
];

function ReviewCard({ name, role, text, rating }: typeof reviews[0]) {
  return (
    <Card className="w-72 shrink-0 border-border/50 bg-white/80 backdrop-blur-sm">
      <CardContent className="p-5">
        <div className="flex gap-0.5 mb-3">
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{text}</p>
        <div>
          <p className="text-sm font-semibold text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function HowItWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);
  const aiRef = useRef<HTMLDivElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">Как это работает</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Три простых шага до готовой презентации
          </p>
        </motion.div>

        <div ref={containerRef} className="relative flex items-center justify-center gap-8 md:gap-16 lg:gap-24 py-12 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            ref={inputRef}
            className="flex flex-col items-center gap-3 z-10"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#2563EB]/10 flex items-center justify-center border border-[#2563EB]/20">
              <FileText className="w-7 h-7 text-[#2563EB]" />
            </div>
            <span className="text-sm font-medium text-foreground">Ввод темы</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            ref={aiRef}
            className="flex flex-col items-center gap-3 z-10"
          >
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center shadow-xl shadow-[#2563EB]/20">
              <Sparkles className="w-9 h-9 text-white" />
            </div>
            <span className="text-sm font-medium text-foreground">ИИ генерация</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            ref={outputRef}
            className="flex flex-col items-center gap-3 z-10"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#7C3AED]/10 flex items-center justify-center border border-[#7C3AED]/20">
              <Monitor className="w-7 h-7 text-[#7C3AED]" />
            </div>
            <span className="text-sm font-medium text-foreground">Готовые слайды</span>
          </motion.div>

          <AnimatedBeam
            containerRef={containerRef}
            fromRef={inputRef}
            toRef={aiRef}
            curvature={-20}
            gradientStartColor="#2563EB"
            gradientStopColor="#7C3AED"
          />
          <AnimatedBeam
            containerRef={containerRef}
            fromRef={aiRef}
            toRef={outputRef}
            curvature={-20}
            gradientStartColor="#7C3AED"
            gradientStopColor="#2563EB"
          />
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white to-purple-50/80" />
        <Particles className="absolute inset-0" quantity={60} color="#2563EB" size={0.4} />
        <Particles className="absolute inset-0" quantity={30} color="#7C3AED" size={0.3} />

        <motion.div
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <div className="text-center max-w-4xl mx-auto">
            <motion.div variants={fadeUp} className="mb-6">
              <Badge variant="secondary" className="px-4 py-2 text-sm font-medium bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/20 hover:bg-[#2563EB]/15">
                <span className="w-2 h-2 bg-[#2563EB] rounded-full animate-pulse mr-2 inline-block" />
                Новый ИИ-генератор презентаций
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6"
            >
              Создавайте презентации{" "}
              <AnimatedGradientText className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                за секунды
              </AnimatedGradientText>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Введите тему — ИИ сгенерирует профессиональную презентацию с продуманной структурой, текстами и стильным оформлением
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/create">
                <ShimmerButton
                  background="linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)"
                  shimmerColor="#ffffff"
                  className="text-lg font-semibold px-8 py-4 shadow-2xl shadow-[#2563EB]/25"
                >
                  Создать презентацию бесплатно
                  <ArrowRight className="w-5 h-5 ml-1" />
                </ShimmerButton>
              </Link>
              <a href="#features">
                <Button
                  variant="outline"
                  className="text-lg px-8 py-4 h-auto rounded-[100px] border-2 border-gray-200 hover:border-[#2563EB]/30 font-semibold"
                >
                  Узнать больше
                </Button>
              </a>
            </motion.div>
          </div>

          {/* Demo slide preview */}
          <motion.div variants={fadeUp} className="mt-16 max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
              <BorderBeam size={250} duration={12} delay={0} />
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

      {/* Features Section - Bento Grid */}
      <section id="features" className="py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Всё что нужно для идеальной презентации</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Мощный ИИ в сочетании с профессиональными шаблонами — ваш результат за минуту
            </p>
          </motion.div>

          <BentoGrid className="auto-rows-[18rem] grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={feature.className}
              >
                <MagicCard
                  gradientColor="#2563EB"
                  gradientOpacity={0.08}
                  className="h-full p-6 flex flex-col justify-between border-border/50 hover:shadow-lg transition-shadow duration-300"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#2563EB]/10 text-[#2563EB] flex items-center justify-center mb-4">
                      <feature.Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{feature.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                  <BorderBeam size={120} duration={20} delay={i * 2} colorFrom="#2563EB" colorTo="#7C3AED" borderWidth={1} />
                </MagicCard>
              </motion.div>
            ))}
          </BentoGrid>
        </div>
      </section>

      {/* How it works */}
      <HowItWorksSection />

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Простые и прозрачные тарифы</h2>
            <p className="text-lg text-muted-foreground">Начните бесплатно, обновите когда будете готовы</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                {plan.popular ? (
                  <ShineBorder
                    borderRadius={16}
                    borderWidth={2}
                    duration={10}
                    color={["#2563EB", "#7C3AED", "#2563EB"]}
                    className="h-full"
                  >
                    <div className="rounded-2xl p-8 bg-[#0F172A] text-white h-full flex flex-col">
                      <Badge className="w-fit mb-4 bg-[#2563EB] hover:bg-[#2563EB] text-white border-0">
                        Популярный
                      </Badge>
                      <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                      <p className="text-sm text-gray-300 mb-4">{plan.description}</p>
                      <div className="mb-6">
                        <span className="text-4xl font-bold text-white">{plan.price}</span>
                        <span className="text-sm text-gray-300">{plan.period}</span>
                      </div>
                      <ul className="space-y-3 mb-8 flex-1">
                        {plan.features.map((feature, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 flex-shrink-0 text-[#93C5FD]" />
                            <span className="text-gray-200">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href="/create">
                        <Button className="w-full bg-[#2563EB] hover:bg-[#60A5FA] text-white rounded-xl h-12">
                          {plan.cta}
                        </Button>
                      </Link>
                    </div>
                  </ShineBorder>
                ) : (
                  <Card className="h-full border-border/50">
                    <CardContent className="p-8 flex flex-col h-full">
                      <h3 className="text-xl font-bold text-foreground mb-2">{plan.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{plan.description}</p>
                      <div className="mb-6">
                        <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                        <span className="text-sm text-muted-foreground">{plan.period}</span>
                      </div>
                      <ul className="space-y-3 mb-8 flex-1">
                        {plan.features.map((feature, j) => (
                          <li key={j} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 flex-shrink-0 text-[#2563EB]" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href="/create">
                        <Button variant="outline" className="w-full rounded-xl h-12 hover:bg-gray-50">
                          {plan.cta}
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Marquee */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-foreground mb-4">Что говорят пользователи</h2>
            <p className="text-lg text-muted-foreground">Тысячи довольных пользователей уже создают презентации с SlideAI</p>
          </motion.div>
        </div>

        <div className="relative">
          <Marquee pauseOnHover className="[--duration:30s]">
            {reviews.map((review, i) => (
              <ReviewCard key={i} {...review} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-white to-transparent" />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] relative overflow-hidden">
        <Particles className="absolute inset-0" quantity={40} color="#ffffff" size={0.3} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Готовы создать презентацию?</h2>
            <p className="text-xl text-white/80 mb-8">
              Первые 3 презентации бесплатно. Без регистрации.
            </p>
            <Link href="/create">
              <ShimmerButton
                background="rgba(255, 255, 255, 1)"
                shimmerColor="#2563EB"
                className="text-lg font-semibold px-10 py-4 text-[#2563EB] shadow-xl"
              >
                Попробовать бесплатно
                <ArrowRight className="w-5 h-5 ml-1" />
              </ShimmerButton>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
