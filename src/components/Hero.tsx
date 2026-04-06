import { FadeIn } from './Animations';

export default function Hero() {
  return (
    <section id="hero" className="relative h-[100dvh] w-full snap-start snap-always flex flex-col justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          alt="Hero Background" 
          className="w-full h-full object-cover grayscale brightness-50" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwDNfNpuCl2ASAuU5mvbl9rl2uHh4Ie8Sy8-Auy0p4Z-z5rDwxr-WYG6c_XrHFI4ztxUSmAa_ojGByY06ur7fd_Zd6urjDga0UNoGzzb-2nwJGUGNYLzcft-N_MMxZoQ5Prur74n811_JLDV308VSnYXWOCwp0fG3GP_6vpZ8vdSUBiZTV2rOsQlNJRzk6QhEjq5RHgCV38n1JDchoU8cK86qIrrVRfUR5z991kU6d1O88V1J7kdNCdkPJTBM8brgEo6iRb2u1h2gi"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/40 to-black/60"></div>
      </div>
      <div className="relative z-10 w-full max-w-[1920px] px-4 md:px-24 pt-24 md:pt-32">
        <div className="max-w-4xl">
          <FadeIn delay={0.1}>
            <span className="text-brand-accent text-[10px] md:text-sm font-bold tracking-[0.3em] uppercase mb-3 md:mb-6 block">
              Премиальное SMM Агентство
            </span>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h1 className="text-white text-4xl sm:text-6xl md:text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-4 md:mb-8">
              АРХИТЕКТУРНЫЙ SMM<br/>ДЛЯ НОВОЙ ЭРЫ
            </h1>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="text-zinc-300 text-sm md:text-xl max-w-xl font-light leading-relaxed mb-6 md:mb-12">
              Создаем цифровые монолиты через стратегический контент и визуальное повествование.
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-6">
              <a 
                onClick={(e) => { e.preventDefault(); document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="bg-brand-accent text-zinc-900 px-6 py-3 md:px-8 md:py-4 text-[10px] md:text-sm font-bold uppercase tracking-widest hover:brightness-110 transition-all inline-block text-center cursor-pointer" 
                href="#work"
              >
                Смотреть проекты
              </a>
              <a 
                onClick={(e) => { e.preventDefault(); document.querySelector('#philosophy')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="border border-white/30 text-white px-6 py-3 md:px-8 md:py-4 text-[10px] md:text-sm font-bold uppercase tracking-widest backdrop-blur-md hover:bg-white/10 transition-all inline-block text-center cursor-pointer" 
                href="#philosophy"
              >
                Наш метод
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
      <div className="absolute bottom-8 md:bottom-12 right-6 md:right-12 hidden lg:block">
        <p className="text-white/40 text-xs uppercase tracking-[0.5em] vertical-rl rotate-180">
          Скролльте вниз
        </p>
      </div>
    </section>
  );
}
