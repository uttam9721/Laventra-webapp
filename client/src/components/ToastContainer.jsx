import {
  Sparkles,
  Heart,
  Send,
  CheckCircle2,
  Crown,
  LogOut,
  Smartphone,
} from 'lucide-react';

const ICON_MAP = {
  sparkles: Sparkles,
  heart: Heart,
  send: Send,
  'check-circle-2': CheckCircle2,
  crown: Crown,
  'log-out': LogOut,
  smartphone: Smartphone,
};

export default function ToastContainer({ toasts }) {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => {
        const Icon = ICON_MAP[t.icon] || Sparkles;
        return (
          <div
            key={t.id}
            className="pointer-events-auto px-4 py-2.5 rounded-full bg-[#24101E] text-white text-xs sm:text-sm font-medium shadow-xl border border-pink-500/30 flex items-center gap-2 animate-fade-up"
          >
            <Icon className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{t.msg}</span>
          </div>
        );
      })}
    </div>
  );
}
