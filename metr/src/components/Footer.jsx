import { Link } from 'react-router-dom'
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react'
import metrLogo from '../assets/metr-logo.svg'

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.12)] bg-[rgba(8,8,15,0.5)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-11 h-11 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] flex items-center justify-center">
                <img src={metrLogo} alt="Метр" className="w-9 h-9" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
                Метр
              </span>
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              Надежная транспортная компания с многолетним опытом. 
              Грузоперевозки, логистика и экспресс-доставка по России и СНГ.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 rounded-lg bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] transition-colors"
              >
                <Github className="w-5 h-5 text-gray-400" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] transition-colors"
              >
                <Twitter className="w-5 h-5 text-gray-400" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] transition-colors"
              >
                <Linkedin className="w-5 h-5 text-gray-400" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.1)] transition-colors"
              >
                <Instagram className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Компания</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-[#06b6d4] text-sm transition-colors">
                  О нас
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-400 hover:text-[#06b6d4] text-sm transition-colors">
                  Услуги
                </Link>
              </li>
              <li>
                <Link to="/cases" className="text-gray-400 hover:text-[#06b6d4] text-sm transition-colors">
                  Кейсы
                </Link>
              </li>
              <li>
                <Link to="/contacts" className="text-gray-400 hover:text-[#06b6d4] text-sm transition-colors">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Информация</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/pricing" className="text-gray-400 hover:text-[#06b6d4] text-sm transition-colors">
                  Тарифы
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-400 hover:text-[#06b6d4] text-sm transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#06b6d4] text-sm transition-colors">
                  Лицензии
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#06b6d4] text-sm transition-colors">
                  Документы
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Контакты</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>+7 (800) 123-45-67</li>
              <li>info@metr.ru</li>
              <li>Москва, ул. Логистическая, 1</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[rgba(255,255,255,0.12)] text-center text-sm text-gray-400">
          <p>&copy; 2024 Метр. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}


