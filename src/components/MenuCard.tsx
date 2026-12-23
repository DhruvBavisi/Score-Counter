import { LucideIcon } from 'lucide-react';

interface MenuCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color: 'primary' | 'accent' | 'success' | 'secondary' | 'dark';
  onClick: () => void;
  delay?: number;
}

const colorClasses = {
  primary: 'from-emerald-500/25 via-emerald-400/10 to-teal-500/10 border-emerald-400/35',
  accent: 'from-amber-500/25 via-amber-400/10 to-yellow-500/10 border-amber-400/35',
  success: 'from-teal-500/25 via-cyan-400/10 to-emerald-400/10 border-teal-400/35',
  secondary: 'from-emerald-950/60 via-zinc-900/50 to-zinc-800/30 border-emerald-800/40',
  dark: 'from-zinc-800/50 via-zinc-700/40 to-zinc-600/30 border-zinc-600/70',
};

const iconColorClasses = {
  primary: 'text-emerald-400',
  accent: 'text-amber-400',
  success: 'text-teal-400',
  secondary: 'text-emerald-200/80',
  dark: 'text-white',
};

export function MenuCard({
  icon: Icon,
  title,
  description,
  color,
  onClick,
  delay = 0,
}: MenuCardProps) {
  return (
    <button
      onClick={onClick}
      className={`menu-card w-full p-6 text-left bg-gradient-to-br ${colorClasses[color]} border shadow-md hover:shadow-lg transition-shadow`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center mb-4 shadow-sm`}>
        <Icon className={`w-7 h-7 ${iconColorClasses[color]}`} />
      </div>
      <h3 className="font-display text-lg font-bold text-foreground mb-1">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </button>
  );
}
