"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">
                Slide<span className="text-primary">AI</span>
              </span>
            </div>
            <p className="text-sm">
              Генератор презентаций на базе искусственного интеллекта. Создавайте профессиональные слайды за секунды.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Продукт</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/create" className="hover:text-white transition-colors">Создать презентацию</Link></li>
              <li><Link href="/#features" className="hover:text-white transition-colors">Возможности</Link></li>
              <li><Link href="/#pricing" className="hover:text-white transition-colors">Тарифы</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm">
              <li>info@slideai.ru</li>
              <li>Москва, Россия</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          &copy; {new Date().getFullYear()} SlideAI. Все права защищены.
        </div>
      </div>
    </footer>
  );
}
