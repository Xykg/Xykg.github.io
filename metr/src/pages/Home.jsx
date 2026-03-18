import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Truck,
  Clock,
  Shield,
  MapPin,
  TrendingUp,
  Users,
  Package,
  ArrowRight,
  CheckCircle,
  Star,
} from 'lucide-react'

export default function Home() {
  const [counters, setCounters] = useState({ clients: 0, deliveries: 0, cities: 0, years: 0 })
  const countersRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetValues = { clients: 5000, deliveries: 15000, cities: 120, years: 15 }
            const duration = 2000
            const steps = 60
            const stepValues = {}
            Object.keys(targetValues).forEach((key) => {
              stepValues[key] = targetValues[key] / steps
            })

            let currentStep = 0
            const interval = setInterval(() => {
              currentStep++
              setCounters({
                clients: Math.min(Math.floor(stepValues.clients * currentStep), targetValues.clients),
                deliveries: Math.min(Math.floor(stepValues.deliveries * currentStep), targetValues.deliveries),
                cities: Math.min(Math.floor(stepValues.cities * currentStep), targetValues.cities),
                years: Math.min(Math.floor(stepValues.years * currentStep), targetValues.years),
              })
              if (currentStep >= steps) clearInterval(interval)
            }, duration / steps)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.5 }
    )

    if (countersRef.current) {
      observer.observe(countersRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        @keyframes routeLine {
          0% {
            stroke-dashoffset: 1000;
          }
          100% {
            stroke-dashoffset: 0;
          }
        }
        .route-line {
          stroke-dasharray: 1000;
          animation: routeLine 3s ease-in-out infinite;
        }
      `}</style>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 opacity-20">
          <svg className="w-full h-full" viewBox="0 0 1200 800">
            <path
              d="M100,200 Q300,100 500,200 T900,200"
              fill="none"
              stroke="url(#gradient1)"
              strokeWidth="2"
              className="route-line"
            />
            <path
              d="M200,400 Q400,300 600,400 T1000,400"
              fill="none"
              stroke="url(#gradient2)"
              strokeWidth="2"
              className="route-line"
              style={{ animationDelay: '1s' }}
            />
            <defs>
              <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563eb" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.5" />
              </linearGradient>
              <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#2563eb" stopOpacity="0.5" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#2563eb] via-[#06b6d4] to-[#2563eb] bg-clip-text text-transparent">
                Логистика нового уровня
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Надежные грузоперевозки и экспресс-доставка по России и СНГ. 
              Скорость, безопасность, профессионализм.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/services"
                className="px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#06b6d4] rounded-lg font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-[#06b6d4]/50 inline-flex items-center gap-2"
              >
                Наши услуги
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contacts"
                className="px-8 py-4 border-2 border-[rgba(255,255,255,0.12)] rounded-lg font-semibold text-lg hover:bg-[rgba(255,255,255,0.05)] transition-colors"
              >
                Связаться с нами
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Почему выбирают нас
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Clock, title: 'Экспресс-доставка', desc: 'Доставка в течение 24-48 часов по России' },
              { icon: Shield, title: 'Страхование груза', desc: 'Полная защита вашего груза на всех этапах' },
              { icon: MapPin, title: 'География', desc: 'Доставка в 120+ городов России и СНГ' },
              { icon: TrendingUp, title: 'Отслеживание', desc: 'Онлайн-трекинг груза в реальном времени' },
              { icon: Users, title: 'Опытная команда', desc: '15 лет опыта в логистике и перевозках' },
              { icon: Package, title: 'Любые грузы', desc: 'От документов до крупногабаритных грузов' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] hover:scale-105 hover:translate-y-[-5px] transition-all hover:border-[#06b6d4] group"
              >
                <div className="p-3 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4] w-fit mb-4 group-hover:scale-110 transition-transform">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              География доставки
            </span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Москва', 'Санкт-Петербург', 'Екатеринбург', 'Новосибирск', 'Казань', 'Нижний Новгород', 'Челябинск', 'Самара'].map((city) => (
              <div
                key={city}
                className="p-4 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-center hover:scale-105 transition-transform"
              >
                <MapPin className="w-6 h-6 text-[#06b6d4] mx-auto mb-2" />
                <p className="font-semibold">{city}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={countersRef} className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Цифры компании
            </span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: counters.clients, suffix: '+', label: 'Довольных клиентов' },
              { value: counters.deliveries, suffix: '+', label: 'Успешных доставок' },
              { value: counters.cities, suffix: '+', label: 'Городов' },
              { value: counters.years, suffix: '', label: 'Лет опыта' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Как мы работаем
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Заявка', desc: 'Оставьте заявку на сайте или позвоните нам' },
              { step: '02', title: 'Расчет', desc: 'Рассчитаем стоимость и сроки доставки' },
              { step: '03', title: 'Доставка', desc: 'Быстрая и безопасная доставка вашего груза' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative p-8 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]"
              >
                <div className="text-6xl font-bold text-[rgba(255,255,255,0.1)] absolute top-4 right-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-semibold mb-4 relative z-10">{item.title}</h3>
                <p className="text-gray-400 relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Отзывы клиентов
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Иван Петров', company: 'ООО "Торговый дом"', text: 'Отличный сервис! Доставили груз точно в срок. Рекомендую!' },
              { name: 'Мария Сидорова', company: 'ИП Сидорова', text: 'Работаем с Метр уже 3 года. Всегда быстро и надежно.' },
              { name: 'Алексей Козлов', company: 'ООО "Стройматериалы"', text: 'Профессиональная команда, качественный сервис. 5 звезд!' },
            ].map((review, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#06b6d4] text-[#06b6d4]" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">{review.text}</p>
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-gray-400">{review.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center p-12 rounded-2xl bg-gradient-to-br from-[#2563eb]/20 to-[#06b6d4]/20 border border-[rgba(255,255,255,0.12)]">
          <h2 className="text-4xl font-bold mb-4">Готовы начать?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Рассчитайте стоимость доставки прямо сейчас
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#06b6d4] rounded-lg font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-[#06b6d4]/50"
          >
            Связаться с нами
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}












