import { FadeIn, StaggerContainer, StaggerItem } from './Animations';

export default function Philosophy() {
  const principles = [
    {
      num: "01",
      title: "Профессионализм",
      desc: "Безупречное исполнение на каждом этапе, от первого брифа до итогового отчета."
    },
    {
      num: "02",
      title: "Сначала стратегия",
      desc: "Контент без цели — это просто шум. Мы начинаем с архитектурного чертежа ваших целей."
    },
    {
      num: "03",
      title: "Гибкость",
      desc: "В быстро меняющемся цифровом ландшафте мы остаемся адаптивными."
    },
    {
      num: "04",
      title: "Логика трендов",
      desc: "Мы не следуем трендам слепо. Мы интегрируем их в ДНК вашего бренда."
    }
  ];

  return (
    <section id="philosophy" className="relative h-[100dvh] w-full snap-start snap-always flex flex-col justify-center bg-surface overflow-hidden pt-24 md:pt-32 pb-12 md:pb-16">
      <div className="w-full max-w-[1920px] mx-auto px-4 md:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 xl:gap-24">
          <div className="lg:col-span-5 relative flex flex-col justify-center">
            <FadeIn>
              <h2 className="text-3xl sm:text-5xl md:text-5xl lg:text-7xl font-black tracking-tighter text-zinc-900 leading-[0.9] mb-3 md:mb-8 lg:mb-12">
                ПОСТРОЕНО НА ПРИНЦИПАХ
              </h2>
              <p className="text-zinc-500 text-xs md:text-lg leading-relaxed mb-6 md:mb-12">
                Мы не просто ведем соцсети. Мы проектируем опыт. Каждый наш шаг продиктован философией архитектурной точности и визуальной чистоты.
              </p>
            </FadeIn>
            <div className="relative hidden md:block">
              <span className="text-[12rem] font-black text-zinc-100 absolute -top-24 -left-12 -z-10 select-none">AM</span>
            </div>
          </div>
          
          <div className="lg:col-span-7">
            <StaggerContainer className="grid grid-cols-2 gap-px bg-zinc-200">
              {principles.map((p, idx) => (
                <StaggerItem key={idx} className="h-full">
                  <div className="bg-surface p-4 md:p-8 lg:p-12 flex flex-col justify-start md:justify-between h-full">
                    <div>
                      <span className="text-brand-accent font-bold text-sm md:text-xl mb-2 md:mb-6 block">{p.num}</span>
                      <h4 className="text-sm md:text-2xl font-bold mb-1 md:mb-4">{p.title}</h4>
                      <p className="text-zinc-500 text-[10px] md:text-sm leading-relaxed">{p.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
