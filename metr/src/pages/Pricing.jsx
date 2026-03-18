import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ArrowRight, Star } from 'lucide-react'

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: 'Стандарт',
      monthlyPrice: 5000,
      annualPrice: 50000,
      description: 'Для малого бизнеса и частных лиц',
      features: [
        'До 10 перевозок в месяц',
        'Отслеживание груза',
        'Страхование до 100 000₽',
        'Email поддержка',
        'Базовые отчеты',
      ],
      popular: false,
    },
    {
      name: 'Бизнес',
      monthlyPrice: 15000,
      annualPrice: 150000,
      description: 'Для среднего бизнеса',
      features: [
        'До 50 перевозок в месяц',
        'Приоритетная обработка',
        'Страхование до 500 000₽',
        'Персональный менеджер',
        'Расширенные отчеты',
        'API интеграция',
        'Скидка 5% на все услуги',
      ],
      popular: true,
    },
    {
      name: 'Корпоративный',
      monthlyPrice: 50000,
      annualPrice: 500000,
      description: 'Для крупных компаний',
      features: [
        'Неограниченное количество перевозок',
        'Максимальный приоритет',
        'Полное страхование',
        'Выделенная команда',
        'Кастомные отчеты',
        'Полная API интеграция',
        'Скидка 10% на все услуги',
        '24/7 поддержка',
        'Индивидуальные условия',
      ],
      popular: false,
    },
  ]

  return (
    <div className="pt-20">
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
      `}</style>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[rgba(37,99,235,0.1)] to-transparent">
        <div className="max-w-7xl mx-auto text-center fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Тарифы
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Выберите оптимальный тарифный план для вашего бизнеса
          </p>
          <div className="flex items-center justify-center gap-4">
            <span className={`text-sm ${!isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Месяц
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-14 h-8 rounded-full transition-colors ${
                isAnnual ? 'bg-[#06b6d4]' : 'bg-gray-600'
              }`}
            >
              <span
                className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-sm ${isAnnual ? 'text-white' : 'text-gray-400'}`}>
              Год
            </span>
            {isAnnual && (
              <span className="px-3 py-1 rounded-full bg-[#06b6d4]/20 text-[#06b6d4] text-sm font-semibold">
                Экономия 17%
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div
                key={idx}
                className={`relative p-8 rounded-xl border transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-br from-[#2563eb]/20 to-[#06b6d4]/20 border-[#06b6d4] scale-105'
                    : 'bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.12)]'
                } hover:scale-105`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#2563eb] to-[#06b6d4] text-sm font-semibold flex items-center gap-1">
                    <Star className="w-4 h-4 fill-white text-white" />
                    Популярный
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                  <div className="mb-4">
                    <span className="text-5xl font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
                      {isAnnual ? plan.annualPrice.toLocaleString() : plan.monthlyPrice.toLocaleString()}₽
                    </span>
                    <span className="text-gray-400">/{isAnnual ? 'год' : 'мес'}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#06b6d4] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contacts"
                  className={`block w-full text-center py-3 rounded-lg font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#2563eb] to-[#06b6d4] hover:scale-105 hover:shadow-lg hover:shadow-[#06b6d4]/50'
                      : 'bg-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.15)]'
                  }`}
                >
                  Выбрать план
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Сравнение тарифов
            </span>
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.12)]">
                  <th className="text-left py-4 px-4">Функция</th>
                  <th className="text-center py-4 px-4">Стандарт</th>
                  <th className="text-center py-4 px-4">Бизнес</th>
                  <th className="text-center py-4 px-4">Корпоративный</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: 'Перевозок в месяц', standard: 'До 10', business: 'До 50', corporate: 'Неограниченно' },
                  { feature: 'Страхование', standard: 'До 100 000₽', business: 'До 500 000₽', corporate: 'Полное' },
                  { feature: 'Менеджер', standard: '—', business: '✓', corporate: 'Выделенная команда' },
                  { feature: 'API', standard: '—', business: '✓', corporate: '✓' },
                  { feature: 'Поддержка', standard: 'Email', business: 'Email + Телефон', corporate: '24/7' },
                  { feature: 'Скидки', standard: '—', business: '5%', corporate: '10%' },
                ].map((row, idx) => (
                  <tr key={idx} className="border-b border-[rgba(255,255,255,0.12)]">
                    <td className="py-4 px-4 text-gray-300">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-gray-400">{row.standard}</td>
                    <td className="py-4 px-4 text-center text-[#06b6d4] font-semibold">{row.business}</td>
                    <td className="py-4 px-4 text-center text-[#06b6d4] font-semibold">{row.corporate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center p-12 rounded-2xl bg-gradient-to-br from-[#2563eb]/20 to-[#06b6d4]/20 border border-[rgba(255,255,255,0.12)]">
          <h2 className="text-3xl font-bold mb-4">Нужен индивидуальный тариф?</h2>
          <p className="text-gray-300 mb-8">
            Свяжитесь с нами, и мы подберем оптимальное решение для вашего бизнеса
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












