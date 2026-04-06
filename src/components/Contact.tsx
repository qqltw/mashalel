import { FadeIn } from './Animations';

export default function Contact() {
  return (
    <section id="contact" className="relative h-[100dvh] w-full snap-start snap-always flex flex-col justify-center bg-surface-container-low overflow-hidden pt-24 md:pt-32 pb-12 md:pb-16">
      <div className="w-full max-w-[1920px] mx-auto px-4 md:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-16 lg:gap-24 items-center">
          <FadeIn>
            <div>
              <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-black tracking-tighter text-zinc-900 leading-[0.9] mb-3 md:mb-8">
                ДАВАЙТЕ СОЗДАВАТЬ ВМЕСТЕ
              </h2>
              <p className="text-zinc-500 text-xs md:text-xl font-light mb-6 md:mb-12">
                Ваш следующий проект заслуживает стать монолитом в индустрии. Напишите нам, чтобы обсудить детали.
              </p>
              <div className="space-y-4 md:space-y-6 hidden md:block">
                <div className="flex items-center gap-6">
                  <span className="w-12 h-px bg-brand-accent"></span>
                  <p className="text-zinc-900 font-bold uppercase tracking-widest text-sm">hello@archmonolith.pro</p>
                </div>
                <div className="flex items-center gap-6">
                  <span className="w-12 h-px bg-brand-accent"></span>
                  <p className="text-zinc-900 font-bold uppercase tracking-widest text-sm">+7 (900) 123-45-67</p>
                </div>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <div className="bg-white p-5 md:p-16 shadow-[0px_40px_80px_rgba(0,0,0,0.04)]">
              <form className="space-y-4 md:space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-1 md:space-y-2">
                  <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Ваше Имя</label>
                  <input 
                    className="w-full border-0 border-b border-zinc-200 px-0 py-1.5 md:py-4 focus:ring-0 focus:border-brand-accent transition-colors placeholder:text-zinc-300 outline-none text-xs md:text-base" 
                    placeholder="Имя Фамилия" 
                    type="text"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                  <div className="space-y-1 md:space-y-2">
                    <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Email Адрес</label>
                    <input 
                      className="w-full border-0 border-b border-zinc-200 px-0 py-1.5 md:py-4 focus:ring-0 focus:border-brand-accent transition-colors placeholder:text-zinc-300 outline-none text-xs md:text-base" 
                      placeholder="example@mail.com" 
                      type="email"
                    />
                  </div>
                  <div className="space-y-1 md:space-y-2">
                    <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Компания</label>
                    <input 
                      className="w-full border-0 border-b border-zinc-200 px-0 py-1.5 md:py-4 focus:ring-0 focus:border-brand-accent transition-colors placeholder:text-zinc-300 outline-none text-xs md:text-base" 
                      placeholder="Название компании" 
                      type="text"
                    />
                  </div>
                </div>
                <div className="space-y-1 md:space-y-2">
                  <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Сообщение</label>
                  <textarea 
                    className="w-full border-0 border-b border-zinc-200 px-0 py-1.5 md:py-4 focus:ring-0 focus:border-brand-accent transition-colors placeholder:text-zinc-300 resize-none outline-none text-xs md:text-base" 
                    placeholder="Расскажите о вашем проекте..." 
                    rows={2}
                  ></textarea>
                </div>
                <button className="w-full bg-brand-primary text-white py-3 md:py-6 text-[10px] md:text-sm font-bold uppercase tracking-widest hover:bg-zinc-900 transition-colors mt-2 md:mt-0">
                  Отправить запрос
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
