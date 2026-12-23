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
  primary: 'from-sky-400/20 via-blue-500/10 to-indigo-950/30 border-sky-200/25',
  accent: 'from-amber-200/18 via-amber-400/8 to-slate-950/35 border-amber-200/25',
  success: 'from-indigo-300/18 via-blue-600/10 to-slate-950/35 border-indigo-200/25',
  secondary: 'from-slate-300/12 via-slate-800/35 to-slate-950/45 border-white/15',
  dark: 'from-slate-800/55 via-slate-900/45 to-slate-950/50 border-white/15',
};

const iconColorClasses = {
  primary: 'text-sky-200',
  accent: 'text-amber-200',
  success: 'text-indigo-200',
  secondary: 'text-slate-200',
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
