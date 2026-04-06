export default function Navbar({ scrolled }: { scrolled: boolean }) {
  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-stone-50/90 dark:bg-zinc-900/90 backdrop-blur-xl shadow-[0px_20px_40px_rgba(28,27,27,0.06)] py-3 md:py-4' : 'bg-transparent py-4 md:py-6'}`}>
      <div className="flex justify-between items-center w-full px-4 md:px-8 max-w-[1920px] mx-auto">
        <span className={`text-lg md:text-2xl font-bold tracking-tighter transition-colors ${scrolled ? 'text-zinc-900 dark:text-stone-50' : 'text-white'}`}>
          Elizaveta&Maria
        </span>
        <div className="hidden md:flex gap-10 items-center">
          {[
            { name: 'Проекты', href: '#work' },
            { name: 'Услуги', href: '#services' },
            { name: 'Философия', href: '#philosophy' },
            { name: 'Контакты', href: '#contact' }
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`font-sans tracking-tight text-sm uppercase font-semibold transition-colors duration-300 ${
                scrolled 
                  ? 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-stone-50' 
                  : 'text-white/70 hover:text-white'
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>
        <button 
          onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          className={`${scrolled ? 'bg-primary text-on-primary' : 'bg-white text-black'} px-3 py-2 md:px-6 md:py-2.5 rounded-lg text-[10px] md:text-sm font-semibold uppercase tracking-wider scale-95 active:opacity-80 transition-all cursor-pointer`}
        >
          Начать проект
        </button>
      </div>
    </nav>
  );
}
