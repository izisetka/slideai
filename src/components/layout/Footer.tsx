"use client";

import Link from "next/link";
import { Presentation } from "lucide-react";
import { DotPattern } from "@/components/magicui/dot-pattern";
import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="relative bg-[#0F172A] text-gray-400 py-16 overflow-hidden">
      <DotPattern className="fill-white/5" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center">
                <Presentation className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">
                Slide<span className="text-[#2563EB]">AI</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Генератор презентаций на базе искусственного интеллекта. Создавайте профессиональные слайды за секунды.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Продукт</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/create" className="hover:text-white transition-colors">
                  Создать презентацию
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-white transition-colors">
                  Возможности
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white transition-colors">
                  Тарифы
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2.5 text-sm">
              <li>info@slideai.ru</li>
              <li>Москва, Россия</li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="text-sm text-center text-gray-500">
          &copy; {new Date().getFullYear()} SlideAI. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
