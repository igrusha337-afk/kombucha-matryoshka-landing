import { useState } from "react";
import Icon from "@/components/ui/icon";

const IMG_KOMBUCHA = "https://cdn.poehali.dev/projects/ddcecc23-8eda-4560-ad9e-acda6c147cb7/files/0dc982f6-861b-44c9-9baa-ea56fb432a22.jpg";
const IMG_JARS = "https://cdn.poehali.dev/projects/ddcecc23-8eda-4560-ad9e-acda6c147cb7/files/45720ffe-b4b2-44f5-9dd1-38dae94159f2.jpg";

const OrnamentDivider = ({ label }: { label?: string }) => (
  <div className="ornament-divider my-4">
    <span className="text-yellow-500 text-xl">❧</span>
    {label && <span className="text-yellow-500/60 text-xs tracking-[0.3em] uppercase" style={{ fontFamily: 'Golos Text, sans-serif' }}>{label}</span>}
    <span className="text-yellow-500 text-xl" style={{ transform: 'scaleX(-1)', display: 'inline-block' }}>❧</span>
  </div>
);

const TopOrnament = () => (
  <div className="flex justify-center gap-2 mb-6 opacity-60">
    <span className="text-yellow-600">◆</span>
    <span className="text-yellow-500">◇</span>
    <span className="text-yellow-600">◆</span>
    <span className="text-yellow-500">◇</span>
    <span className="text-yellow-600">◆</span>
  </div>
);

export default function Index() {
  const [form, setForm] = useState({ name: "", phone: "", city: "", comment: "" });
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="folk-bg folk-pattern min-h-screen">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4"
        style={{ background: 'linear-gradient(180deg, rgba(26,18,10,0.97) 0%, rgba(26,18,10,0.7) 100%)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(212,160,23,0.2)' }}>
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="text-2xl">🍄</span>
          <span className="font-bold text-xl text-yellow-400 tracking-wide" style={{ fontFamily: 'Cormorant, serif' }}>Матушкин Гриб</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {["О продукте", "Преимущества", "Галерея", "Заказ", "Контакты"].map((item, i) => (
            <a key={i} href={`#${["about", "advantages", "gallery", "order", "contacts"][i]}`} className="nav-link">{item}</a>
          ))}
        </div>
        <a href="#order" className="btn-folk rounded-sm text-sm py-2 px-5 hidden md:block">Заказать</a>
        <button className="md:hidden text-yellow-400" onClick={() => setMenuOpen(!menuOpen)}>
          <Icon name={menuOpen ? "X" : "Menu"} size={24} />
        </button>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 pt-20 px-6 flex flex-col gap-4"
          style={{ background: 'rgba(26,18,10,0.98)' }}>
          {["О продукте", "Преимущества", "Галерея", "Заказ", "Контакты"].map((item, i) => (
            <a key={i} href={`#${["about", "advantages", "gallery", "order", "contacts"][i]}`}
              className="nav-link text-lg py-3 border-b border-yellow-900/30"
              onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <a href="#order" className="btn-folk rounded-sm mt-4 text-center" onClick={() => setMenuOpen(false)}>Заказать</a>
        </div>
      )}

      {/* HERO */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #8B1A2F, transparent)' }} />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #D4A017, transparent)' }} />
        </div>

        <div className="absolute top-24 left-6 text-yellow-700 text-4xl opacity-30 select-none">✦</div>
        <div className="absolute top-24 right-6 text-yellow-700 text-4xl opacity-30 select-none">✦</div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-in-up">
          <TopOrnament />
          <p className="text-yellow-500/70 tracking-[0.4em] text-xs uppercase mb-4" style={{ fontFamily: 'Golos Text, sans-serif' }}>Живой продукт из России</p>

          <h1 className="section-title text-6xl md:text-8xl mb-6 leading-none">
            <span className="gold-shimmer">Матушкин</span><br />
            <span style={{ color: '#F5E6C8' }}>Гриб</span>
          </h1>

          <div className="flex justify-center mb-8">
            <div className="folk-border px-8 py-1 inline-block">
              <p className="text-yellow-400/80 tracking-[0.2em] text-sm" style={{ fontFamily: 'Cormorant, serif', fontStyle: 'italic' }}>
                Чайный гриб с вековыми традициями
              </p>
            </div>
          </div>

          <p className="text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed" style={{ color: 'rgba(245, 230, 200, 0.7)', fontFamily: 'Golos Text, sans-serif' }}>
            Живой чайный гриб, выращенный с любовью по старинным рецептам. Здоровье, вкус и гармония — прямо из нашего дома в ваш.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#order" className="btn-folk rounded-sm">
              ✦ Заказать гриб
            </a>
            <a href="#about" className="border border-yellow-700/50 hover:border-yellow-500 hover:text-yellow-300 transition-all px-8 py-3 rounded-sm text-center"
              style={{ color: 'rgba(212,160,23,0.8)', fontFamily: 'Cormorant, serif', fontSize: '1.1rem' }}>
              Узнать больше
            </a>
          </div>

          <OrnamentDivider />
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <Icon name="ChevronDown" size={24} className="text-yellow-600/50" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <OrnamentDivider label="О продукте" />
            <h2 className="section-title text-5xl md:text-6xl mt-6">
              Живой. <span className="gold-text">Настоящий.</span> Родной.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="folk-border rounded-sm overflow-hidden animate-float">
                <img src={IMG_KOMBUCHA} alt="Чайный гриб в банке" className="w-full h-80 object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 text-6xl opacity-20 select-none">🌿</div>
            </div>

            <div className="space-y-6">
              <p className="text-lg leading-relaxed" style={{ color: 'rgba(245, 230, 200, 0.8)', fontFamily: 'Golos Text, sans-serif' }}>
                Наш чайный гриб — это живой организм, который бережно передаётся из поколения в поколение. Каждый экземпляр выращен в чистоте и заботе, с соблюдением всех традиций русского народного знахарства.
              </p>
              <p className="text-base leading-relaxed" style={{ color: 'rgba(245, 230, 200, 0.65)', fontFamily: 'Golos Text, sans-serif' }}>
                Мы не используем химикатов, консервантов и ускорителей роста. Только природа, время и любовь — как завещали наши бабушки.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4">
                {[
                  { emoji: "🫙", label: "Живой гриб", value: "100%" },
                  { emoji: "🌿", label: "Без химии", value: "Натурально" },
                  { emoji: "📦", label: "Доставка", value: "По России" },
                ].map((item, i) => (
                  <div key={i} className="folk-card rounded-sm p-4 text-center">
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <div className="text-yellow-400 font-bold text-sm" style={{ fontFamily: 'Cormorant, serif' }}>{item.value}</div>
                    <div className="text-xs mt-1" style={{ color: 'rgba(245,230,200,0.5)' }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section id="advantages" className="py-24 px-6" style={{ background: 'linear-gradient(180deg, transparent, rgba(139,26,47,0.08), transparent)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <OrnamentDivider label="Преимущества" />
            <h2 className="section-title text-5xl md:text-6xl mt-6">
              Почему выбирают <span className="gold-text">нас</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: "Heart", title: "Живая культура", desc: "Гриб живёт и дышит. Никаких сухих порошков и суррогатов — только настоящий, живой организм.", ornament: "❦" },
              { icon: "Shield", title: "Проверено временем", desc: "Рецепт передаётся в нашей семье уже 4 поколения. Каждый гриб — частичка истории.", ornament: "✦" },
              { icon: "Truck", title: "Доставка по России", desc: "Упаковываем бережно, доставляем быстро. Гриб доедет живым в любой уголок страны.", ornament: "❧" },
              { icon: "BookOpen", title: "Инструкция в подарок", desc: "Расскажем как ухаживать, чем кормить и как готовить целебный напиток дома.", ornament: "◆" },
              { icon: "Users", title: "Поддержка", desc: "Всегда на связи. Ответим на любые вопросы по уходу и приготовлению.", ornament: "✿" },
              { icon: "Award", title: "Гарантия качества", desc: "Если гриб не прижился — заменим бесплатно. Мы доверяем своему продукту.", ornament: "★" },
            ].map((item, i) => (
              <div key={i} className="folk-card rounded-sm p-6 group">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, rgba(139,26,47,0.4), rgba(212,160,23,0.1))', border: '1px solid rgba(212,160,23,0.3)' }}>
                    <Icon name={item.icon} fallback="Star" size={22} className="text-yellow-500" />
                  </div>
                  <div className="text-yellow-700/40 text-3xl group-hover:text-yellow-500/60 transition-colors">{item.ornament}</div>
                </div>
                <h3 className="font-bold text-xl mb-2" style={{ color: '#FFD87A', fontFamily: 'Cormorant, serif' }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,230,200,0.6)', fontFamily: 'Golos Text, sans-serif' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <OrnamentDivider label="Галерея" />
            <h2 className="section-title text-5xl md:text-6xl mt-6">
              Наш <span className="gold-text">продукт</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="folk-border rounded-sm overflow-hidden group cursor-pointer">
              <div className="relative overflow-hidden">
                <img src={IMG_KOMBUCHA} alt="Чайный гриб" className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-yellow-400 font-bold text-lg" style={{ fontFamily: 'Cormorant, serif' }}>Живой гриб</p>
                  <p className="text-xs" style={{ color: 'rgba(245,230,200,0.6)', fontFamily: 'Golos Text' }}>Готов к переезду в ваш дом</p>
                </div>
              </div>
            </div>

            <div className="folk-border rounded-sm overflow-hidden group cursor-pointer">
              <div className="relative overflow-hidden">
                <img src={IMG_JARS} alt="Чайный гриб в банках" className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-yellow-400 font-bold text-lg" style={{ fontFamily: 'Cormorant, serif' }}>Готовый напиток</p>
                  <p className="text-xs" style={{ color: 'rgba(245,230,200,0.6)', fontFamily: 'Golos Text' }}>Янтарный комбуча домашнего приготовления</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 grid grid-cols-3 gap-3">
              {[
                { emoji: "🫙", label: "Упаковка к отправке", bg: "rgba(139,26,47,0.25)" },
                { emoji: "🌿", label: "Натуральный уход", bg: "rgba(62,95,40,0.25)" },
                { emoji: "✨", label: "Ваш результат", bg: "rgba(212,160,23,0.15)" },
              ].map((item, i) => (
                <div key={i} className="folk-card rounded-sm h-32 flex flex-col items-center justify-center gap-2 cursor-pointer"
                  style={{ background: item.bg, border: '1px solid rgba(212,160,23,0.2)' }}>
                  <span className="text-3xl">{item.emoji}</span>
                  <span className="text-xs text-center px-2" style={{ color: 'rgba(245,230,200,0.6)', fontFamily: 'Golos Text' }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ORDER */}
      <section id="order" className="py-24 px-6" style={{ background: 'linear-gradient(180deg, transparent, rgba(139,26,47,0.12), transparent)' }}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <OrnamentDivider label="Заказ" />
            <h2 className="section-title text-5xl md:text-6xl mt-6">
              Оформить <span className="gold-text">заказ</span>
            </h2>
            <p className="mt-4" style={{ color: 'rgba(245,230,200,0.6)', fontFamily: 'Golos Text' }}>
              Оставьте заявку — свяжемся с вами в течение дня
            </p>
          </div>

          <div className="folk-border rounded-sm p-8">
            {sent ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">🌸</div>
                <h3 className="section-title text-3xl text-yellow-400 mb-3">Заявка принята!</h3>
                <p style={{ color: 'rgba(245,230,200,0.7)', fontFamily: 'Golos Text' }}>Свяжемся с вами в ближайшее время.</p>
                <OrnamentDivider />
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { key: "name", label: "Ваше имя", placeholder: "Как вас зовут?", type: "text" },
                  { key: "phone", label: "Телефон", placeholder: "+7 (___) ___-__-__", type: "tel" },
                  { key: "city", label: "Город доставки", placeholder: "Москва, Санкт-Петербург...", type: "text" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm mb-2" style={{ color: 'rgba(212,160,23,0.8)', fontFamily: 'Golos Text', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.key as keyof typeof form]}
                      onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                      required
                      className="w-full px-4 py-3 rounded-sm outline-none transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(212,160,23,0.3)',
                        color: '#F5E6C8',
                        fontFamily: 'Golos Text',
                      }}
                      onFocus={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(212,160,23,0.8)'}
                      onBlur={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(212,160,23,0.3)'}
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-sm mb-2" style={{ color: 'rgba(212,160,23,0.8)', fontFamily: 'Golos Text', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Комментарий (необязательно)
                  </label>
                  <textarea
                    placeholder="Пожелания, вопросы..."
                    rows={3}
                    value={form.comment}
                    onChange={e => setForm(prev => ({ ...prev, comment: e.target.value }))}
                    className="w-full px-4 py-3 rounded-sm resize-none outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid rgba(212,160,23,0.3)',
                      color: '#F5E6C8',
                      fontFamily: 'Golos Text',
                    }}
                    onFocus={e => (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(212,160,23,0.8)'}
                    onBlur={e => (e.target as HTMLTextAreaElement).style.borderColor = 'rgba(212,160,23,0.3)'}
                  />
                </div>

                <button type="submit" className="btn-folk w-full rounded-sm mt-4">
                  ✦ Отправить заявку ✦
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* CONTACTS */}
      <section id="contacts" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <OrnamentDivider label="Контакты" />
            <h2 className="section-title text-5xl md:text-6xl mt-6">
              Будем <span className="gold-text">на связи</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: "Phone", title: "Телефон", value: "+7 (800) 000-00-00", sub: "Ежедневно с 9 до 21" },
              { icon: "Mail", title: "Почта", value: "grib@mushroom.ru", sub: "Ответим в течение суток" },
              { icon: "MapPin", title: "Мы из", value: "Сердца России", sub: "Отправляем по всей стране" },
            ].map((item, i) => (
              <div key={i} className="folk-card rounded-sm p-6 text-center">
                <div className="w-12 h-12 rounded-sm flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'linear-gradient(135deg, rgba(139,26,47,0.5), rgba(212,160,23,0.1))', border: '1px solid rgba(212,160,23,0.3)' }}>
                  <Icon name={item.icon} fallback="Phone" size={22} className="text-yellow-500" />
                </div>
                <h3 className="text-xs tracking-widest uppercase mb-2" style={{ color: 'rgba(212,160,23,0.8)', fontFamily: 'Golos Text' }}>{item.title}</h3>
                <p className="font-bold" style={{ color: '#F5E6C8', fontFamily: 'Cormorant, serif', fontSize: '1.1rem' }}>{item.value}</p>
                <p className="text-xs mt-1" style={{ color: 'rgba(245,230,200,0.4)', fontFamily: 'Golos Text' }}>{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 px-6 text-center" style={{ borderTop: '1px solid rgba(212,160,23,0.15)' }}>
        <TopOrnament />
        <p className="text-2xl font-bold mb-2" style={{ color: 'rgba(212,160,23,0.8)', fontFamily: 'Cormorant, serif' }}>Матушкин Гриб</p>
        <p className="text-xs tracking-widest uppercase" style={{ color: 'rgba(245,230,200,0.3)', fontFamily: 'Golos Text' }}>
          © 2024 · Живой чайный гриб из России
        </p>
        <div className="flex justify-center gap-2 mt-6 opacity-40">
          <span className="text-yellow-600">◆</span>
          <span className="text-yellow-500">◇</span>
          <span className="text-yellow-600">◆</span>
        </div>
      </footer>

    </div>
  );
}