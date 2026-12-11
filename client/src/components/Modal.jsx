import { X } from 'lucide-react';

export function OtpLoginModal({ onClose, onLogin }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  return (
    <div className="p-6 sm:p-7 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif-brand text-2xl font-bold">
          OTP Login · Laventra
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-xl btn-secondary flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
        Sign in with your mobile number. Demo OTP <strong>819553</strong> logs
        you in immediately.
      </p>
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <input
          type="tel"
          maxLength={10}
          defaultValue="9721039470"
          placeholder="9876543210"
          className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
          required
        />
        <input
          type="text"
          maxLength={6}
          defaultValue="819553"
          placeholder="6-digit OTP"
          className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm tracking-widest font-bold"
          required
        />
        <button
          type="submit"
          className="w-full py-3 rounded-xl btn-primary text-sm font-bold"
        >
          Verify & Login
        </button>
      </form>
    </div>
  );
}

export function PlanModal({ plan, billing, onClose, onActivate }) {
  if (!plan) return null;
  const price = billing === 'annual' ? plan.annual : plan.monthly;

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif-brand text-2xl font-bold">
          {plan.name} Membership
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-xl btn-secondary flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="surface-subtle rounded-2xl p-4 flex justify-between items-center">
        <div>
          <div className="font-bold">
            {plan.name} ({billing})
          </div>
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {plan.subtitle}
          </div>
        </div>
        <div
          className="text-xl font-bold"
          style={{ color: 'var(--brand-primary)' }}
        >
          ₹{price}
          {price === 0 ? '' : '/mo'}
        </div>
      </div>
      <button
        type="button"
        onClick={() => onActivate(plan.id)}
        className="w-full py-3 rounded-xl btn-gold text-sm"
      >
        Activate {plan.name} (Demo)
      </button>
    </div>
  );
}

export function InfoModal({ title, body, onClose }) {
  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif-brand text-2xl font-bold">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          className="w-9 h-9 rounded-xl btn-secondary flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p
        className="text-sm leading-relaxed"
        style={{ color: 'var(--text-muted)' }}
      >
        {body}
      </p>
      <button
        type="button"
        onClick={onClose}
        className="px-5 py-2 rounded-xl btn-primary text-xs font-bold"
      >
        Okay
      </button>
    </div>
  );
}

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="surface-card rounded-3xl w-full max-w-md overflow-hidden animate-fade-up">
        {children}
      </div>
    </div>
  );
}
