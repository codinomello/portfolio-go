import { useState, useEffect } from 'react';

interface SkillBarProps {
  name: string;
  level: number;
  color: string;
  icon: string;
}

// Map bg- classes to text- equivalents for explicit coloring
const colorTextMap: Record<string, string> = {
  'bg-cyan-400':    'text-cyan-400',
  'bg-blue-400':    'text-blue-400',
  'bg-green-400':   'text-green-400',
  'bg-yellow-400':  'text-yellow-400',
  'bg-purple-400':  'text-purple-400',
  'bg-red-400':     'text-red-400',
  'bg-fuchsia-400': 'text-fuchsia-400',
};

export default function SkillBar({ name, level, color, icon }: SkillBarProps) {
  const [width, setWidth] = useState(0);
  const textColor = colorTextMap[color] || 'text-cyan-400';

  useEffect(() => {
    const timer = setTimeout(() => setWidth(level), 150);
    return () => clearTimeout(timer);
  }, [level]);

  return (
    <div className="mb-5">
      <div className="flex justify-between mb-2 items-center">
        <span className={`font-bold flex items-center gap-2 ${textColor}`}>
          <span className="text-xl">{icon}</span>
          {name}
        </span>
        <span className="text-cyan-400 font-bold text-base">{level}%</span>
      </div>
      <div className="border-2 border-green-400 h-8 relative overflow-hidden bg-black/70 shadow-inner">
        <div
          className={`h-full ${color} transition-all duration-1000 ease-out relative overflow-hidden`}
          style={{ width: `${width}%` }}
        >
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
        </div>
        <span className={`absolute right-2 top-1/2 -translate-y-1/2 text-black font-bold text-xs`}
              style={{ mixBlendMode: 'normal' }}>
        </span>
      </div>
    </div>
  );
}