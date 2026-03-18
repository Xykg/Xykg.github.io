import { Link } from 'react-router-dom'
import { TrendingUp, Package, MapPin, Clock, ArrowRight } from 'lucide-react'

export default function Cases() {
  const cases = [
    {
      title: 'Доставка оборудования для завода',
      client: 'Промышленный холдинг',
      task: 'Требовалась срочная доставка крупногабаритного оборудования из Москвы в Новосибирск с соблюдением температурного режима.',
      solution: 'Организовали специализированный транспорт с климат-контролем, обеспечили сопровождение и круглосуточный мониторинг.',
      result: 'Доставка выполнена на 2 дня раньше срока, оборудование в идеальном состоянии.',
      metrics: [
        { label: 'Вес', value: '25 тонн' },
        { label: 'Расстояние', value: '3300 км' },
        { label: 'Срок', value: '3 дня' },
      ],
    },
    {
      title: 'Логистика для интернет-магазина',
      client: 'E-commerce платформа',
      task: 'Необходимо было организовать доставку товаров в 50+ городов России с единой системой отслеживания.',
      solution: 'Внедрили комплексную логистическую систему с интеграцией API, организовали складскую логистику и курьерскую доставку.',
      result: 'Сократили время доставки на 40%, увеличили удовлетворенность клиентов до 98%.',
      metrics: [
        { label: 'Городов', value: '50+' },
        { label: 'Заказов/мес', value: '15000+' },
        { label: 'Срок доставки', value: '24-48ч' },
      ],
    },
    {
      title: 'Международная перевозка контейнеров',
      client: 'Торговая компания',
      task: 'Требовалась перевозка 20 контейнеров из Китая в Москву с таможенным оформлением.',
      solution: 'Организовали морскую перевозку, обеспечили полное таможенное оформление и доставку до склада клиента.',
      result: 'Все контейнеры доставлены в срок, таможенное оформление без задержек.',
      metrics: [
        { label: 'Контейнеров', value: '20' },
        { label: 'Маршрут', value: 'Китай → Москва' },
        { label: 'Срок', value: '45 дней' },
      ],
    },
    {
      title: 'Экспресс-доставка документов',
      client: 'Юридическая фирма',
      task: 'Критически важные документы необходимо было доставить из Санкт-Петербурга в Казань за 12 часов.',
      solution: 'Использовали авиадоставку с курьерским сопровождением и приоритетной обработкой.',
      result: 'Документы доставлены за 8 часов, клиент успел на важную встречу.',
      metrics: [
        { label: 'Время', value: '8 часов' },
        { label: 'Расстояние', value: '1400 км' },
        { label: 'Тип', value: 'Авиа' },
      ],
    },
    {
      title: 'Складская логистика для ритейла',
      client: 'Сеть магазинов',
      task: 'Требовалась организация складской логистики с системой комплектации и отгрузки для 200+ точек продаж.',
      solution: 'Создали распределительный центр с WMS системой, организовали ежедневные отгрузки по всем регионам.',
      result: 'Оптимизировали складские процессы, сократили время комплектации на 60%.',
      metrics: [
        { label: 'Точек', value: '200+' },
        { label: 'Отгрузок/день', value: '150+' },
        { label: 'Точность', value: '99.8%' },
      ],
    },
    {
      title: 'Перевозка опасных грузов',
      client: 'Химическая компания',
      task: 'Требовалась перевозка опасных химических веществ с соблюдением всех норм безопасности.',
      solution: 'Использовали специализированный транспорт с лицензией, обеспечили полное сопровождение и страховку.',
      result: 'Все грузы доставлены безопасно, без происшествий, с полным соблюдением норм.',
      metrics: [
        { label: 'Грузов', value: '15' },
        { label: 'Класс опасности', value: '3-4' },
        { label: 'Безопасность', value: '100%' },
      ],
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
              Кейсы
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Реальные проекты и успешные решения для наших клиентов
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {cases.map((caseItem, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] hover:scale-105 hover:translate-y-[-5px] transition-all hover:border-[#06b6d4]"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{caseItem.title}</h3>
                    <p className="text-[#06b6d4] font-semibold">{caseItem.client}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4]">
                    <Package className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="text-sm font-semibold text-[#06b6d4] mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#06b6d4]"></span>
                      Задача
                    </h4>
                    <p className="text-gray-300 text-sm">{caseItem.task}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#06b6d4] mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#06b6d4]"></span>
                      Решение
                    </h4>
                    <p className="text-gray-300 text-sm">{caseItem.solution}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#06b6d4] mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#06b6d4]"></span>
                      Результат
                    </h4>
                    <p className="text-gray-300 text-sm font-semibold">{caseItem.result}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[rgba(255,255,255,0.12)]">
                  {caseItem.metrics.map((metric, i) => (
                    <div key={i} className="text-center">
                      <div className="text-lg font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
                        {metric.value}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-4xl mx-auto text-center p-12 rounded-2xl bg-gradient-to-br from-[#2563eb]/20 to-[#06b6d4]/20 border border-[rgba(255,255,255,0.12)]">
          <h2 className="text-3xl font-bold mb-4">Станьте нашим следующим успешным кейсом</h2>
          <p className="text-gray-300 mb-8">
            Свяжитесь с нами, и мы найдем оптимальное решение для вашей логистической задачи
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#06b6d4] rounded-lg font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-[#06b6d4]/50"
          >
            Обсудить проект
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

