import { Ruler, BookOpen, Clapperboard, LineChart } from 'lucide-react';
import { FadeIn, StaggerContainer, StaggerItem } from './Animations';

export default function Services() {
  const services = [
    {
      icon: <Ruler className="w-6 h-6 md:w-10 md:h-10 text-brand-accent mb-3 md:mb-12 group-hover:text-white transition-colors" />,
      title: "Стратегия",
      desc: "Глубокое исследование рынка и конкурентов для создания нерушимого плана."
    },
    {
      icon: <BookOpen className="w-6 h-6 md:w-10 md:h-10 text-brand-accent mb-3 md:mb-12 group-hover:text-white transition-colors" />,
      title: "Контент",
      desc: "Ритмичное и осмысленное распределение смыслов. Каждая публикация — кирпич в стене."
    },
    {
      icon: <Clapperboard className="w-6 h-6 md:w-10 md:h-10 text-brand-accent mb-3 md:mb-12 group-hover:text-white transition-colors" />,
      title: "Reels",
      desc: "Визуальное искусство в динамике. Короткие видео, которые продают эстетику."
    },
    {
      icon: <LineChart className="w-6 h-6 md:w-10 md:h-10 text-brand-accent mb-3 md:mb-12 group-hover:text-white transition-colors" />,
      title: "Аналитика",
      desc: "Математическая точность в оценке результатов. Мы проектируем рост на основе данных."
    }
  ];

  return (
    <section id="services" className="relative h-[100dvh] w-full snap-start snap-always flex flex-col justify-center bg-surface overflow-hidden pt-24 md:pt-32 pb-12 md:pb-16">
      <div className="w-full max-w-[1920px] mx-auto px-4 md:px-24">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-12 mb-6 md:mb-12 lg:mb-16 items-end">
            <div className="md:col-span-8">
              <span className="text-brand-accent text-[10px] md:text-sm font-bold uppercase tracking-[0.2em]">Наши услуги</span>
              <h2 className="text-3xl sm:text-5xl md:text-5xl lg:text-7xl font-black tracking-tighter text-zinc-900 mt-1 md:mt-4 leading-none">
                СТРУКТУРА ЦИФРОВОГО УСПЕХА
              </h2>
            </div>
            <div className="md:col-span-4 hidden md:block">
              <p className="text-zinc-500 text-xs md:text-sm uppercase tracking-widest leading-loose">
                Мы подходим к социальным сетям как к архитектуре: сначала прочный фундамент, затем эстетическая надстройка.
              </p>
            </div>
          </div>
        </FadeIn>
        
        <StaggerContainer className="grid grid-cols-2 lg:grid-cols-4 gap-1">
          {services.map((service, idx) => (
            <StaggerItem key={idx} className="h-full">
              <div className="bg-surface-container-low p-4 md:p-8 lg:p-12 group hover:bg-brand-primary transition-colors duration-500 h-full flex flex-col justify-start md:justify-between">
                <div>
                  {service.icon}
                  <h3 className="text-sm md:text-xl lg:text-2xl font-bold mb-1 md:mb-4 group-hover:text-white transition-colors">{service.title}</h3>
                </div>
                <p className="text-zinc-500 text-[10px] md:text-sm leading-relaxed group-hover:text-white/80 transition-colors mt-2 md:mt-0">
                  {service.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
