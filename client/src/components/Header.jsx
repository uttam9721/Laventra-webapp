import { PanelLeft, Moon, Sun, Heart, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const PAGE_TITLES = {
  home: 'Laventra',
  detail: 'Profile Details',
  matches: 'Matches',
  liked: 'Liked Profiles',
  chat: 'Laventra Chat',
  profile: 'Meri Profile',
  loggedout: 'Logged Out',
};

export default function Header({
  currentPage,
  isAuthenticated,
  theme,
  onToggleTheme,
  onOpenSidebar,
  onJump,
  onNavigate,
  onOpenOtpModal,
}) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 surface-card border-x-0 border-t-0 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {isAuthenticated && (
            <button
              type="button"
              onClick={onOpenSidebar}
              className="lg:hidden w-9 h-9 rounded-xl btn-secondary flex items-center justify-center"
              aria-label="Open sidebar"
            >
              <PanelLeft className="w-5 h-5" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`flex items-center gap-2 text-left ${
              isAuthenticated ? 'lg:hidden' : ''
            }`}
          >
            <div className="w-8 h-8 rounded-xl brand-gradient flex items-center justify-center shadow-sm">
              <Heart className="w-4 h-4 text-amber-300" />
            </div>
            <span className="font-serif-brand text-lg font-bold">
              {PAGE_TITLES[currentPage] || 'Laventra'}
            </span>
          </button>

          {/* Desktop Member Quick Links (shown when logged in) */}
          {isAuthenticated && (
            <nav
              className="hidden lg:flex items-center gap-5 text-sm font-medium ml-2"
              aria-label="Member navigation"
            >
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className={`hover:text-pink-600 transition ${
                  currentPage === 'home' ? 'text-pink-600 font-semibold' : ''
                }`}
              >
                {t('home')}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('matches')}
                className={`hover:text-pink-600 transition ${
                  currentPage === 'matches' ? 'text-pink-600 font-semibold' : ''
                }`}
              >
                {t('matches')}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('liked')}
                className={`hover:text-pink-600 transition ${
                  currentPage === 'liked' ? 'text-pink-600 font-semibold' : ''
                }`}
              >
                {t('liked')}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('chat')}
                className={`hover:text-pink-600 transition ${
                  currentPage === 'chat' ? 'text-pink-600 font-semibold' : ''
                }`}
              >
                {t('chat')}
              </button>
              <button
                type="button"
                onClick={() => onJump('#membership')}
                className="hover:text-pink-600 transition"
              >
                {t('membership')}
              </button>
            </nav>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl btn-secondary text-xs font-semibold">
            <Languages className="w-3.5 h-3.5 opacity-75" />
            <select
              aria-label="Select Language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="en" className="text-black">EN</option>
              <option value="hi" className="text-black">हिन्दी</option>
              <option value="hg" className="text-black">Hinglish</option>
            </select>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            title="Toggle Dark/Light Mode"
            className="w-9 h-9 rounded-xl btn-secondary flex items-center justify-center"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={() => (isAuthenticated ? onNavigate('profile') : onOpenOtpModal())}
            className="px-4 py-2 rounded-xl btn-primary text-xs sm:text-sm font-semibold"
          >
            {isAuthenticated ? t('profile') : t('shuruKarein')}
          </button>
        </div>
      </div>
    </header>
  );
}
