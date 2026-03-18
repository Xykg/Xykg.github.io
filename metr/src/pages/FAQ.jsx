import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Какие виды грузов вы перевозите?',
      answer: 'Мы перевозим практически любые виды грузов: от документов и посылок до крупногабаритных и опасных грузов. Это включает в себя товары народного потребления, промышленное оборудование, продукты питания, химические вещества (с соответствующей лицензией), строительные материалы и многое другое.',
    },
    {
      question: 'Как быстро можно доставить груз?',
      answer: 'Сроки доставки зависят от расстояния и выбранного типа перевозки. Экспресс-доставка по России занимает 24-48 часов. Стандартная доставка между крупными городами - 3-5 дней. Для точного расчета сроков свяжитесь с нашим менеджером.',
    },
    {
      question: 'Страхуете ли вы грузы?',
      answer: 'Да, мы предоставляем полное страхование грузов. Страховая сумма зависит от выбранного тарифного плана. Для корпоративных клиентов доступны индивидуальные условия страхования.',
    },
    {
      question: 'Можно ли отслеживать груз в реальном времени?',
      answer: 'Да, мы предоставляем систему онлайн-трекинга для всех перевозок. Вы можете отслеживать местоположение вашего груза в реальном времени через личный кабинет или мобильное приложение. Также доступны SMS и email уведомления о статусе доставки.',
    },
    {
      question: 'Какие документы нужны для оформления перевозки?',
      answer: 'Для физических лиц достаточно паспорта. Для юридических лиц необходимы: документы компании, доверенность на подписание договора, документы на груз (накладные, сертификаты, лицензии при необходимости). Наш менеджер предоставит полный список документов после уточнения деталей перевозки.',
    },
    {
      question: 'Работаете ли вы с международными перевозками?',
      answer: 'Да, мы осуществляем международные перевозки в страны СНГ, а также в Европу и Азию. Предоставляем полный комплекс услуг: таможенное оформление, документальное сопровождение, складские услуги. Для международных перевозок требуется дополнительное время на таможенное оформление.',
    },
    {
      question: 'Как рассчитывается стоимость доставки?',
      answer: 'Стоимость зависит от нескольких факторов: веса и объема груза, расстояния, типа перевозки (авто, ж/д, авиа), необходимости дополнительных услуг (упаковка, страхование, срочность). Вы можете рассчитать примерную стоимость через форму на сайте или связаться с нашим менеджером для точного расчета.',
    },
    {
      question: 'Что делать, если груз поврежден или утерян?',
      answer: 'В случае повреждения или утери груза мы проводим расследование и компенсируем ущерб в соответствии с условиями договора и страхового полиса. Все наши перевозки застрахованы, поэтому клиент получает полную компенсацию. Для решения таких вопросов работает специальная служба поддержки.',
    },
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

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
        @keyframes slideDown {
          from {
            max-height: 0;
            opacity: 0;
          }
          to {
            max-height: 500px;
            opacity: 1;
          }
        }
        .faq-answer {
          animation: slideDown 0.3s ease-out forwards;
        }
      `}</style>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[rgba(37,99,235,0.1)] to-transparent">
        <div className="max-w-7xl mx-auto text-center fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Часто задаваемые вопросы
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ответы на самые популярные вопросы о наших услугах
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] overflow-hidden hover:border-[#06b6d4] transition-colors"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-[rgba(255,255,255,0.02)] transition-colors"
                >
                  <span className="font-semibold text-lg flex-1">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#06b6d4] flex-shrink-0 transition-transform ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <div className="faq-answer text-gray-300 leading-relaxed">{faq.answer}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-4xl mx-auto text-center p-12 rounded-2xl bg-gradient-to-br from-[#2563eb]/20 to-[#06b6d4]/20 border border-[rgba(255,255,255,0.12)]">
          <h2 className="text-3xl font-bold mb-4">Не нашли ответ на свой вопрос?</h2>
          <p className="text-gray-300 mb-8">
            Свяжитесь с нами, и мы с радостью ответим на все ваши вопросы
          </p>
          <Link
            to="/contacts"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#06b6d4] rounded-lg font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-[#06b6d4]/50"
          >
            Связаться с нами
          </Link>
        </div>
      </section>
    </div>
  )
}

