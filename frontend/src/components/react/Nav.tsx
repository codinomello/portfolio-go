import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

const menuItems = [
  { id: 'home',           label: '[1] INÍCIO',        key: '1', icon: '◆', colorClass: 'nav-cyan'    },
  { id: 'about',          label: '[2] SOBRE',          key: '2', icon: '●', colorClass: 'nav-green'   },
  { id: 'skills',         label: '[3] HABILIDADES',    key: '3', icon: '■', colorClass: 'nav-yellow'  },
  { id: 'languages',      label: '[4] IDIOMAS',        key: '4', icon: '🌐', colorClass: 'nav-blue'   },
  { id: 'certifications', label: '[5] CERTIFICAÇÕES',  key: '5', icon: '🏆', colorClass: 'nav-orange' },
  { id: 'projects',       label: '[6] PROJETOS',       key: '6', icon: '▲', colorClass: 'nav-fuchsia' },
  { id: 'contact',        label: '[7] CONTATO',        key: '7', icon: '♦', colorClass: 'nav-red'     },
];

const colorMap: Record<string, { base: string; active: string }> = {
  'nav-cyan':    { base: 'text-cyan-400 border-cyan-400 hover:bg-cyan-400 hover:text-black',       active: 'bg-cyan-400 text-black border-cyan-400' },
  'nav-green':   { base: 'text-green-400 border-green-400 hover:bg-green-400 hover:text-black',    active: 'bg-green-400 text-black border-green-400' },
  'nav-yellow':  { base: 'text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-black', active: 'bg-yellow-400 text-black border-yellow-400' },
  'nav-blue':    { base: 'text-blue-400 border-blue-400 hover:bg-blue-400 hover:text-black',       active: 'bg-blue-400 text-black border-blue-400' },
  'nav-orange':  { base: 'text-orange-400 border-orange-400 hover:bg-orange-400 hover:text-black', active: 'bg-orange-400 text-black border-orange-400' },
  'nav-fuchsia': { base: 'text-fuchsia-400 border-fuchsia-400 hover:bg-fuchsia-400 hover:text-black', active: 'bg-fuchsia-400 text-black border-fuchsia-400' },
  'nav-red':     { base: 'text-red-400 border-red-400 hover:bg-red-400 hover:text-black',          active: 'bg-red-400 text-black border-red-400' },
};

export default function Nav() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 110;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      const target = menuItems.find(item => item.key === e.key);
      if (target) scrollToSection(target.id);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Intersection observer for active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    menuItems.forEach(item => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="border-4 border-double border-cyan-400 p-3 mb-6 bg-inherit sticky top-2 z-50 shadow-2xl shadow-cyan-400/20">
      <div className="flex items-center">
        <div className="flex flex-wrap gap-2">
          {menuItems.map(item => {
            const isActive = activeSection === item.id;
            const colors = colorMap[item.colorClass];

            return (
              <button
                key={item.id} 
                onClick={() => scrollToSection(item.id)}
                className={`
                  px-3 py-2 border-2 transition-all duration-200 font-bold text-xs md:text-sm cursor-pointer
                  ${isActive ? colors.active : colors.base}
                `}
              >
                <span className="mr-1">{item.icon}</span>
                <span className="hidden sm:inline">{item.label}</span>
                <span className="sm:hidden">{item.key}</span>
              </button>
            );
          })}
        </div>

        <div className="ml-auto">
            <ThemeToggle />
        </div>

      </div>
    </nav>
  );
}