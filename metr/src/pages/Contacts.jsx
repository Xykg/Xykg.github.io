import { useState } from 'react'
import { Phone, Mail, MapPin, Send, Clock } from 'lucide-react'

export default function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('Спасибо за обращение! Мы свяжемся с вами в ближайшее время.')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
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
      `}</style>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[rgba(37,99,235,0.1)] to-transparent">
        <div className="max-w-7xl mx-auto text-center fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Контакты
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Свяжитесь с нами любым удобным способом. Мы всегда на связи!
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-8">
                <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
                  Свяжитесь с нами
                </span>
              </h2>
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4 p-6 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4]">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Телефон</h3>
                    <a href="tel:+78001234567" className="text-[#06b6d4] hover:text-[#2563eb] transition-colors">
                      +7 (800) 123-45-67
                    </a>
                    <p className="text-sm text-gray-400 mt-1">Бесплатный звонок по России</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4]">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a href="mailto:info@metr.ru" className="text-[#06b6d4] hover:text-[#2563eb] transition-colors">
                      info@metr.ru
                    </a>
                    <p className="text-sm text-gray-400 mt-1">Ответим в течение часа</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4]">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Адрес</h3>
                    <p className="text-gray-300">Москва, ул. Логистическая, д. 1</p>
                    <p className="text-sm text-gray-400 mt-1">Офис работает: Пн-Пт 9:00-18:00</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 rounded-xl bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)]">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-[#2563eb] to-[#06b6d4]">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Режим работы</h3>
                    <p className="text-gray-300">Пн-Пт: 9:00 - 18:00</p>
                    <p className="text-gray-300">Сб-Вс: Выходной</p>
                    <p className="text-sm text-[#06b6d4] mt-1">Диспетчерская служба работает 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-8">
                <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
                  Форма обратной связи
                </span>
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Ваше имя"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4] transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4] transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Телефон"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4] transition-colors"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Сообщение"
                    rows="5"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.12)] text-white placeholder-gray-400 focus:outline-none focus:border-[#06b6d4] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-[#2563eb] to-[#06b6d4] rounded-lg font-semibold text-lg hover:scale-105 transition-transform hover:shadow-lg hover:shadow-[#06b6d4]/50 flex items-center justify-center gap-2"
                >
                  Отправить сообщение
                  <Send className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[rgba(255,255,255,0.02)]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-[#2563eb] to-[#06b6d4] bg-clip-text text-transparent">
              Как нас найти
            </span>
          </h2>
          <div className="rounded-xl overflow-hidden border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.05)] h-96 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-[#06b6d4] mx-auto mb-4" />
              <p className="text-gray-400">Карта будет здесь</p>
              <p className="text-sm text-gray-500 mt-2">Москва, ул. Логистическая, д. 1</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}












