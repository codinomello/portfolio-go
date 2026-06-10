import { useState, useEffect } from 'react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const saved = (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
    setTheme(saved);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Alternar tema"
      className="
        border-2 border-yellow-400 text-yellow-400 px-4 py-2 font-bold text-sm
        hover:bg-yellow-400 hover:text-black transition-all duration-200
        flex items-center gap-2 cursor-pointer
      "
    >
      {theme === 'dark' ? (
        <>
          <span>☀️</span>
        </>
      ) : (
        <>
          <span>🌙</span>
        </>
      )}
    </button>
  );
}