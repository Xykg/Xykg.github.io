import { Link } from 'react-router-dom'
import {
  Truck,
  Train,
  Plane,
  Container,
  Warehouse,
  Package,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Truck,
      title: 'Автоперевозки',
      desc: 'Перевозка грузов автомобильным транспортом по всей России и СНГ. От малых партий до крупногабаритных грузов.',
      features: ['До 20 тонн', 'Любые расстояния', 'Отслеживание в реальном времени', 'Страхование'],
    },
    {
      icon: Train,
      title: 'ЖД перевозки',
      desc: 'Экономичные железнодорожные перевозки для крупных партий грузов. Идеально для промышленных предприятий.',
      features: ['До 70 тонн', 'Контейнерные перевозки', 'Международные маршруты', 'Сниженные тарифы'],
    },
    {
      icon: Plane,
      title: 'Авиадоставка',
      desc: 'Экспресс-доставка грузов авиатранспортом. Максимальная скорость для срочных отправлений.',
      features: ['24-48 часов', 'Международные рейсы', 'Хрупкие грузы', 'Документы'],
    },
    {
      icon: Container,
      title: 'Контейнерные перевозки',
      desc: 'Перевозка грузов в контейнерах. Безопасность и сохранность для вашего товара.',
      features: ['20ft и 40ft контейнеры', 'Морские перевозки', 'Таможенное оформление', 'Складские услуги'],
    },
    {
      icon: Warehouse,
      title: 'Складская логистика',
      desc: 'Полный комплекс складских услуг: хранение, комплектация, упаковка и отгрузка.',
      features: ['Современные склады', 'Температурный режим', 'WMS система', 'Круглосуточная работа'],
    },
    {
      icon: Package,
      title: 'Экспресс-доставка',
      desc: 'Быстрая доставка документов и малых грузов. Курьерская служба по всей России.',
      features: ['До 24 часов', 'Документы и посылки', 'Курьерская доставка', 'Онлайн-трекинг'],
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
              Наши услуги
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Полный спектр логистических услуг для вашего бизнеса. 
            От экспресс-доставки до комплексной логистики.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] hover:scale-105 hover:translate-y-[-5px] transition-all hover:border-[#06b6d4]"
              >
                <div className="p-4 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4] w-fit mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-400 mb-6">{service.desc}</p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-[#06b6d4] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contacts"
                  className="inline-flex items-center gap-2 text-[#06b6d4] hover:text-[#2563eb] font-semibold transition-colors"
                >
                  Узнать больше
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-4xl mx-auto">
          <div className="p-12 rounded-2xl bg-gradient-to-br from-[#2563eb]/20 to-[#06b6d4]/20 border border-[rgba(255,255,255,0.12)]">
            <h2 className="text-3xl font-bold mb-4 text-center">Рассчитать стоимость</h2>
            <p className="text-gray-300 mb-8 text-center">
              Заполните форму, и мы рассчитаем стоимость доставки вашего груза
            </p>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Откуда"
                  className="px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4]"
                />
                <input
                  type="text"
                  placeholder="Куда"
                  className="px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4]"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Вес (кг)"
                  className="px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4]"
                />
                <input
                  type="text"
                  placeholder="Объем (м³)"
                  className="px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4]"
                />
              </div>
              <input
                type="text"
                placeholder="Ваше имя"
                className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4]"
              />
              <input
                type="tel"
                placeholder="Телефон"
                className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4]"
              />
              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#06b6d4] rounded-lg font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-[#06b6d4]/50"
              >
                Рассчитать стоимость
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}












