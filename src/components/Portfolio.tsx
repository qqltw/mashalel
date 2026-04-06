import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from './Animations';

export default function Portfolio() {
  const cases = [
    {
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1ADCu9H5e3tDYOgGxY9Qcv7VP1nUAVPnMbBW5ySjpOnkjx_-ohKH_ghnBeTV_ohJJt6Um0S3_ePE3dulW4NLVbgdVks-savgCIwh2A1rzVf_S6-yAh36YdpFvzINro9tEf4TVy1VvxfWlu76BVAdDfHjVsRKb32dK3hlMvwrdDLCFux4AOGaO1H6OCXLnOh9XL2bcBcEVTUh8llyrzo4VqcYGjwvb9uA0aNzMHxgaWnVK7zUWWVgWRew4bz7EEowC-PouRW_rc9gm",
      title: "Lumina Aesthetic",
      category: "Цифровая идентичность",
      offset: false
    },
    {
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxXct0eLuzm-TNFP4ce0t4Sd1HhCSJORUxeY_Yr2BH0fNAytXzACpxXQfheDegd2Rv31hkUNQRkMAHUTwlskYJ2i9BWg9eKp1uqkoT_DQJdsG-x28IA_KsiwbMjNAeFoxSQbsbTWxiL_1jqzdM178snquwXlJGFDlSthwfkOxrccLL2_4Wp_GRdhrJO4m1R6mC7xUJEdNymjwoVtIvQH-VDPYSpbqtQSeGorrB3RyNiUbnGR4U9e3ytnC1gP_uYJzVSh-Fhp3saCyf",
      title: "Nexus Tech",
      category: "SMM Стратегия",
      offset: true
    },
    {
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBn4mlJUgjUbMNE_acPXODcjc_ytzdfqT4Fgf9PhEZRgiGLFz6C5XeSAGAMrPg8sGLYCH-WPV2ObSpsAql-ueaoXmbDjZ25lT_GugMQ2BmRyMnxAIa7dfXUY-omNXwH5BbN37VIoPZ3bcgDxp7yDyRqVWzVc8RRN3fdGeK3Tu8ajkstVkoMdIkLCwCmIkygf9UyYMnsY_Hfo2jmzOe0xODC-kWgAwCITEBB0dn9jnUYAx9xVxlbNzPSzc9RkGDtf1N447_VC6kX_eMG",
      title: "Aura Organic",
      category: "Бренд-нарратив",
      offset: false
    },
    {
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCb3GgJwcZ4qqk5MZ7RDRX5ge1QeK-Nh9AT3IEZxx7WkBLQuPydsCxoYemXB5_CN3Ws_MwfAAbZSLsEXDcX1thxEksfaiz3e-5Gn5Zfxx7A0E5xNAS6n-g0MIXJd2v6wWhjA5XB6hPrdfOuFFHHKsKFtz0EvfCvzXwsP9ihBBRYzX6RK2P6UxivyNaVwjTT_OMXHID-UpO3hk8sTa9Jw-rpzy0vIP3w_CHsMF_Ov3BXE1c5UhhAp8T44vIZTdTA_smKDzRZ2r7Y3smC",
      title: "Urban Monolith",
      category: "Комьюнити-менеджмент",
      offset: true
    }
  ];

  return (
    <section id="work" className="relative h-[100dvh] w-full snap-start snap-always flex flex-col justify-center bg-zinc-900 text-white overflow-hidden pt-24 md:pt-32 pb-12 md:pb-16">
      <div className="w-full max-w-[1920px] mx-auto px-4 md:px-24">
        <FadeIn>
          <div className="flex justify-between items-end mb-6 md:mb-12 lg:mb-16">
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-black tracking-tighter leading-none">
              ВЫДАЮЩИЕСЯ<br/>РЕЗУЛЬТАТЫ
            </h2>
            <div className="hidden lg:block text-right">
              <span className="text-zinc-500 text-xs font-bold uppercase tracking-[0.4em] block mb-2">Портфолио 2026</span>
              <span className="text-brand-accent text-3xl font-light">04</span>
            </div>
          </div>
        </FadeIn>

        <div className="flex md:grid md:grid-cols-4 gap-4 md:gap-8 overflow-x-auto snap-x snap-mandatory pb-4 md:pb-0 hide-scrollbar w-full">
          {cases.map((item, idx) => (
            <FadeIn key={idx} delay={item.offset ? 0.2 : 0} className="min-w-[75vw] sm:min-w-[50vw] md:min-w-0 snap-center shrink-0">
              <div className={`group cursor-pointer ${item.offset ? 'md:mt-16' : ''}`}>
                <div className="overflow-hidden aspect-[4/5] md:aspect-[3/4] max-h-[45vh] md:max-h-[45vh] lg:max-h-none mb-3 md:mb-6">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale hover:grayscale-0" 
                    src={item.img} 
                    alt={item.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg md:text-2xl font-bold tracking-tight mb-0.5 md:mb-2">{item.title}</h3>
                    <p className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-widest">{item.category}</p>
                  </div>
                  <ArrowUpRight className="text-zinc-600 group-hover:text-brand-accent transition-colors w-4 h-4 md:w-6 md:h-6" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
