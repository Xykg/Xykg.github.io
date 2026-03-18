import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import metrLogo from '../assets/metr-logo.svg'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { path: '/', label: 'Главная' },
    { path: '/services', label: 'Услуги' },
    { path: '/about', label: 'О компании' },
    { path: '/pricing', label: 'Тарифы' },
    { path: '/cases', label: 'Кейсы' },
    { path: '/contacts', label: 'Контакты' },
    { path: '/faq', label: 'FAQ' },
  ]

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[rgba(8,8,15,0.8)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.12)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-11 h-11 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] flex items-center justify-center group-hover:scale-110 transition-transform">
                <img src={metrLogo} alt="Метр" className="w-9 h-9" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
                Метр
              </span>
            </Link>

            <div className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-sm font-medium transition-colors ${
                    location.pathname === link.path
                      ? 'text-[#06b6d4]'
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-[#2563eb] to-[#06b6d4]"></span>
                  )}
                </Link>
              ))}
            </div>

            <div className="hidden lg:block">
              <Link
                to="/contacts"
                className="px-6 py-2.5 bg-gradient-to-r from-[#2563eb] to-[#06b6d4] rounded-lg font-semibold text-sm hover:scale-105 transition-transform hover:shadow-lg hover:shadow-[#06b6d4]/50"
              >
                Связаться
              </Link>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 lg:hidden transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="absolute inset-0 bg-[rgba(8,8,15,0.95)] backdrop-blur-xl">
          <div className="flex flex-col h-full pt-24 px-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`py-4 text-lg font-medium border-b border-[rgba(255,255,255,0.12)] ${
                  location.pathname === link.path
                    ? 'text-[#06b6d4]'
                    : 'text-gray-300'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contacts"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-6 px-6 py-3 bg-gradient-to-r from-[#2563eb] to-[#06b6d4] rounded-lg font-semibold text-center"
            >
              Связаться
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}


