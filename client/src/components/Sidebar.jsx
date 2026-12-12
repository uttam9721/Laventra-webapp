import {
  X,
  Home,
  Sparkles,
  Heart,
  MessageCircle,
  User,
  Search,
  Crown,
  LogOut,
  ChevronRight,
  BadgeCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Sidebar({
  open,
  onClose,
  currentPage,
  onNavigate,
  onJump,
  loggedIn,
  user,
  matchCount,
  likedCount,
  chatCount,
  onOpenOtpModal,
  onLogoutClick,
}) {
  const { t } = useLanguage();
  const displayName = String(
    user?.name || user?.fullName || user?.phone || 'Member'
  );
  const initials =
    displayName
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'LM';

  const planName = user?.plan || 'Free';
  const isFreePlan = String(planName).toLowerCase() === 'free';

  const navItems = [
    { key: 'home', label: t('home'), icon: Home },
    { key: 'matches', label: t('matches'), icon: Sparkles, badge: matchCount },
    { key: 'liked', label: t('liked'), icon: Heart, badge: likedCount },
    { key: 'chat', label: t('chat'), icon: MessageCircle, badge: chatCount },
    { key: 'profile', label: t('profile'), icon: User },
  ];

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-68 shrink-0 surface-card border-y-0 border-l-0 flex flex-col transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar Brand */}
        <div
          className="h-16 px-5 flex items-center justify-between border-b"
          style={{ borderColor: 'var(--border-soft)' }}
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-9 h-9 rounded-xl brand-gradient flex items-center justify-center shadow-md group-hover:scale-105 transition">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F8D57E"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
            </div>
            <div>
              <div className="font-serif-brand text-xl font-bold leading-none">
                Laventra
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-widest opacity-60 mt-0.5">
                Family-First
              </div>
            </div>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden w-8 h-8 rounded-lg btn-secondary flex items-center justify-center"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Summary Card */}
        <div
          className="p-4 border-b"
          style={{ borderColor: 'var(--border-soft)' }}
        >
          {loggedIn ? (
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="w-full flex items-center gap-3 text-left p-2.5 rounded-2xl surface-subtle hover:border-pink-500/60 transition group"
            >
              <div className="relative shrink-0">
                <div className="w-11 h-11 rounded-full brand-gradient text-white font-bold text-xs flex items-center justify-center shadow-sm ring-2 ring-white/40">
                  {initials}
                </div>
                <span
                  title="Online"
                  className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold text-sm truncate flex items-center gap-1 group-hover:text-pink-600 transition">
                  <span className="truncate">{displayName}</span>
                  <BadgeCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                </div>
                <div
                  className="text-[11px] truncate mt-0.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {user?.city || planName + ' Plan'} · Verified
                </div>
              </div>
              <ChevronRight className="w-4 h-4 opacity-40 group-hover:opacity-80 group-hover:translate-x-0.5 transition shrink-0" />
            </button>
          ) : (
            <div className="p-3 rounded-2xl surface-subtle space-y-2 text-center">
              <div className="text-xs font-semibold">Guest Mode</div>
              <button
                type="button"
                onClick={onOpenOtpModal}
                className="w-full py-2 rounded-xl btn-primary text-xs font-bold"
              >
                Login via OTP
              </button>
            </div>
          )}
        </div>

        {/* Sidebar Menu */}
        <nav
          className="flex-1 p-3.5 space-y-5 overflow-y-auto"
          aria-label="Sidebar navigation"
        >
          <div className="space-y-1">
            <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest opacity-50">
              Menu
            </div>
            {navItems.map(({ key, label, icon: Icon, badge }) => {
              const active = currentPage === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onNavigate(key)}
                  className={`sidebar-item ${
                    active ? 'active shadow-xs' : ''
                  } w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-sm relative`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition ${
                        active
                          ? 'bg-pink-600 text-white shadow-xs'
                          : 'bg-black/5 text-current'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span>{label}</span>
                  </span>
                  {badge !== undefined && (
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-bold ${
                        active
                          ? 'bg-pink-600 text-white'
                          : 'surface-subtle'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="space-y-1">
            <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest opacity-50">
              Quick Access
            </div>
            <button
              type="button"
              onClick={() => onJump('#matches')}
              className="sidebar-item w-full px-3 py-2 rounded-xl flex items-center gap-3 text-xs font-medium"
            >
              <span className="w-7 h-7 rounded-lg bg-black/5 flex items-center justify-center">
                <Search className="w-3.5 h-3.5" />
              </span>
              <span>{t('browseProfiles')}</span>
            </button>
          </div>
        </nav>

        {/* Membership Upgrade Promo + Logout */}
        <div
          className="p-3.5 border-t space-y-2.5"
          style={{ borderColor: 'var(--border-soft)' }}
        >
          <button
            type="button"
            onClick={() => onJump('#membership')}
            className="w-full p-3 rounded-2xl brand-gradient text-white text-left shadow-md hover:brightness-105 transition group"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Crown className="w-3.5 h-3.5" />
                {isFreePlan ? 'Upgrade Membership' : `${planName} Plan`}
              </span>
              <ChevronRight className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 transition" />
            </div>
            <p className="text-[11px] text-pink-100/85 mt-1 leading-snug">
              {isFreePlan
                ? 'Unlock verified contacts & priority matches from ₹49/mo.'
                : 'View or manage your active Laventra membership.'}
            </p>
          </button>

          <button
            type="button"
            onClick={onLogoutClick}
            className="w-full px-3.5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs font-bold text-rose-600 bg-rose-500/8 hover:bg-rose-500/15 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>{loggedIn ? t('logout') : t('signIn')}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
