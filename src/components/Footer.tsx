import { FadeIn } from './Animations';

export default function Footer() {
  return (
    <footer className="relative h-[100dvh] w-full snap-start snap-always flex flex-col justify-center bg-zinc-900 dark:bg-stone-50 overflow-hidden pt-24 md:pt-32 pb-12 md:pb-16">
      <div className="flex flex-col justify-center w-full px-4 md:px-24 gap-8 md:gap-16 lg:gap-24 max-w-[1920px] mx-auto">
        <FadeIn>
          <div className="space-y-3 md:space-y-6">
            <span className="text-2xl sm:text-4xl md:text-6xl font-black text-stone-50 dark:text-zinc-900">Elizaveta&Maria</span>
            <p className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-400">
              © 2026 Elizaveta&Maria. Все права защищены.
            </p>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
          <div className="grid grid-cols-2 md:flex flex-wrap gap-6 md:gap-24">
            <div className="flex flex-col gap-2 md:gap-4">
              <span className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-50 font-bold">Навигация</span>
              <a onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }); }} className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-400 hover:text-white transition-opacity opacity-100 hover:opacity-80 cursor-pointer" href="#work">Проекты</a>
              <a onClick={(e) => { e.preventDefault(); document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' }); }} className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-400 hover:text-white transition-opacity opacity-100 hover:opacity-80 cursor-pointer" href="#services">Услуги</a>
            </div>
            <div className="flex flex-col gap-2 md:gap-4">
              <span className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-50 font-bold">Юридическая инф.</span>
              <a className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-400 hover:text-white transition-opacity opacity-100 hover:opacity-80" href="#">Конфиденциальность</a>
              <a className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-400 hover:text-white transition-opacity opacity-100 hover:opacity-80" href="#">Условия</a>
            </div>
            <div className="flex flex-col gap-2 md:gap-4">
              <span className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-50 font-bold">Соцсети</span>
              <a className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-400 hover:text-white transition-opacity opacity-100 hover:opacity-80" href="#">LinkedIn</a>
              <a className="font-sans text-[9px] md:text-xs uppercase tracking-[0.1em] text-stone-400 hover:text-white transition-opacity opacity-100 hover:opacity-80" href="#">Instagram</a>
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
