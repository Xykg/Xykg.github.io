import {
  Target,
  Award,
  Users,
  Truck,
  CheckCircle,
  Building2,
  Shield,
  TrendingUp,
} from 'lucide-react'

export default function About() {
  const team = [
    { name: 'ИП', role: 'Генеральный директор', initial: 'ИП' },
    { name: 'АС', role: 'Директор по логистике', initial: 'АС' },
    { name: 'МК', role: 'Руководитель отдела продаж', initial: 'МК' },
    { name: 'ДВ', role: 'Главный диспетчер', initial: 'ДВ' },
    { name: 'ЕС', role: 'Финансовый директор', initial: 'ЕС' },
    { name: 'ПН', role: 'Руководитель склада', initial: 'ПН' },
  ]

  const fleet = [
    { type: 'Грузовики', count: '50+', icon: Truck },
    { type: 'Фургоны', count: '30+', icon: Truck },
    { type: 'Контейнеры', count: '100+', icon: Truck },
  ]

  const values = [
    { icon: Shield, title: 'Надежность', desc: 'Гарантируем безопасность и сохранность вашего груза' },
    { icon: Target, title: 'Точность', desc: 'Соблюдаем сроки доставки с точностью до часа' },
    { icon: TrendingUp, title: 'Развитие', desc: 'Постоянно улучшаем сервис и расширяем возможности' },
    { icon: Users, title: 'Клиентоориентированность', desc: 'Ваши потребности - наш приоритет' },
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
              О компании
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Более 15 лет мы обеспечиваем надежную логистику для тысяч клиентов по всей России и СНГ
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
                  Наша история
                </span>
              </h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  Компания «Метр» была основана в 2009 году с целью предоставления качественных 
                  логистических услуг на рынке грузоперевозок. Начиная с небольшого автопарка, 
                  мы выросли в крупную транспортную компанию федерального уровня.
                </p>
                <p>
                  За годы работы мы накопили огромный опыт в организации перевозок различных типов грузов, 
                  от документов до крупногабаритных промышленных партий. Наша команда профессионалов 
                  обеспечивает высокий уровень сервиса и индивидуальный подход к каждому клиенту.
                </p>
                <p>
                  Сегодня «Метр» - это современная логистическая платформа с развитой инфраструктурой, 
                  собственным автопарком, складскими комплексами и партнерской сетью по всей России и СНГ.
                </p>
              </div>
            </div>
            <div className="p-8 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 rounded-lg bg-[rgba(255,255,255,0.05)]">
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent mb-2">
                    15+
                  </div>
                  <p className="text-gray-400">Лет на рынке</p>
                </div>
                <div className="text-center p-6 rounded-lg bg-[rgba(255,255,255,0.05)]">
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent mb-2">
                    5000+
                  </div>
                  <p className="text-gray-400">Клиентов</p>
                </div>
                <div className="text-center p-6 rounded-lg bg-[rgba(255,255,255,0.05)]">
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent mb-2">
                    120+
                  </div>
                  <p className="text-gray-400">Городов</p>
                </div>
                <div className="text-center p-6 rounded-lg bg-[rgba(255,255,255,0.05)]">
                  <div className="text-4xl font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent mb-2">
                    15000+
                  </div>
                  <p className="text-gray-400">Доставок</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Миссия и ценности
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-center hover:scale-105 transition-transform"
              >
                <div className="p-3 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4] w-fit mx-auto mb-4">
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Наша команда
            </span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="text-center p-6 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] hover:scale-105 transition-transform"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2563eb] to-[#06b6d4] flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {member.initial}
                </div>
                <h3 className="font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-gray-400">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Парк техники
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fleet.map((item, idx) => (
              <div
                key={idx}
                className="p-8 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-center hover:scale-105 transition-transform"
              >
                <div className="p-4 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4] w-fit mx-auto mb-6">
                  <item.icon className="w-10 h-10 text-white" />
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent mb-2">
                  {item.count}
                </div>
                <p className="text-xl font-semibold">{item.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Партнеры
            </span>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[...Array(6)].map((_, idx) => (
              <div
                key={idx}
                className="p-8 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] flex items-center justify-center hover:scale-105 transition-transform"
              >
                <Building2 className="w-12 h-12 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Лицензии и сертификаты
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Лицензия на перевозки', desc: 'Федеральная лицензия №12345' },
              { title: 'Сертификат ISO 9001', desc: 'Система менеджмента качества' },
              { title: 'Страхование', desc: 'Полное страхование грузов' },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-center"
              >
                <Award className="w-12 h-12 text-[#06b6d4] mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}












