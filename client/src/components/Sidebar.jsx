import {
  X,
  Home,
  Sparkles,
  Heart,
  MessageCircle,
  User,
  ShieldCheck,
  Search,
  Crown,
  LogOut,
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
  const initials =
    user.name
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'UM';

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 surface-card border-y-0 border-l-0 flex flex-col transition-transform duration-200 ${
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
            className="flex items-center gap-2.5 text-left"
          >
            <div className="w-9 h-9 rounded-xl brand-gradient flex items-center justify-center shadow-sm">
              <svg
                width="19"
                height="19"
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
              <div className="text-[10px] font-semibold uppercase tracking-wider opacity-65">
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
              className="w-full flex items-center gap-3 text-left p-2 rounded-2xl surface-subtle hover:border-pink-500 transition"
            >
              <div className="w-10 h-10 rounded-full brand-gradient text-white font-bold text-xs flex items-center justify-center shrink-0">
                {initials}
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-bold text-sm truncate">{user.name}</div>
                <div
                  className="text-[11px] truncate flex items-center gap-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {user.plan} Plan · Verified
                </div>
              </div>
            </button>
          ) : (
            <div className="p-2.5 rounded-2xl surface-subtle space-y-2 text-center">
              <div className="text-xs font-semibold">Guest Mode</div>
              <button
                type="button"
                onClick={onOpenOtpModal}
                className="w-full py-1.5 rounded-xl btn-primary text-xs font-bold"
              >
                Login via OTP
              </button>
            </div>
          )}
        </div>

        {/* Sidebar Menu */}
        <nav
          className="flex-1 p-3 space-y-1 overflow-y-auto"
          aria-label="Sidebar navigation"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`sidebar-item ${
              currentPage === 'home' ? 'active' : ''
            } w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-sm`}
          >
            <span className="flex items-center gap-3">
              <Home className="w-4 h-4" /> {t('home')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('matches')}
            className={`sidebar-item ${
              currentPage === 'matches' ? 'active' : ''
            } w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-sm`}
          >
            <span className="flex items-center gap-3">
              <Sparkles className="w-4 h-4" /> {t('matches')}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-pink-600 text-white font-bold">
              {matchCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('liked')}
            className={`sidebar-item ${
              currentPage === 'liked' ? 'active' : ''
            } w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-sm`}
          >
            <span className="flex items-center gap-3">
              <Heart className="w-4 h-4" /> {t('liked')}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-pink-600 text-white font-bold">
              {likedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('chat')}
            className={`sidebar-item ${
              currentPage === 'chat' ? 'active' : ''
            } w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-sm`}
          >
            <span className="flex items-center gap-3">
              <MessageCircle className="w-4 h-4" /> {t('chat')}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-pink-600 text-white font-bold">
              {chatCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className={`sidebar-item ${
              currentPage === 'profile' ? 'active' : ''
            } w-full px-3.5 py-2.5 rounded-xl flex items-center justify-between text-sm`}
          >
            <span className="flex items-center gap-3">
              <User className="w-4 h-4" /> {t('profile')}
            </span>
          </button>

          <div
            className="pt-3 mt-3 border-t space-y-1"
            style={{ borderColor: 'var(--border-soft)' }}
          >
            <div className="px-3 text-[10px] font-bold uppercase tracking-wider opacity-55 mb-1">
              Website Sections
            </div>
            <button
              type="button"
              onClick={() => onJump('#features')}
              className="sidebar-item w-full px-3.5 py-2 rounded-xl flex items-center gap-3 text-xs"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Why Laventra
            </button>
            <button
              type="button"
              onClick={() => onJump('#matches')}
              className="sidebar-item w-full px-3.5 py-2 rounded-xl flex items-center gap-3 text-xs"
            >
              <Search className="w-3.5 h-3.5" /> Browse Profiles
            </button>
            <button
              type="button"
              onClick={() => onJump('#membership')}
              className="sidebar-item w-full px-3.5 py-2 rounded-xl flex items-center gap-3 text-xs"
            >
              <Crown className="w-3.5 h-3.5 text-amber-500" /> Membership Plans
            </button>
          </div>
        </nav>

        {/* Bottom Logout Button */}
        <div
          className="p-3 border-t"
          style={{ borderColor: 'var(--border-soft)' }}
        >
          <button
            type="button"
            onClick={onLogoutClick}
            className="w-full px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-semibold text-rose-600 hover:bg-rose-500/10 transition"
          >
            <LogOut className="w-4 h-4" />
            <span>{loggedIn ? t('logout') : t('signIn')}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
