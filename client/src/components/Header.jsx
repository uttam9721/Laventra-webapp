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
  theme,
  onToggleTheme,
  onOpenSidebar,
  onJump,
  onNavigate,
  likedCount,
  onOpenOtpModal,
}) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <header className="sticky top-0 z-30 surface-card border-x-0 border-t-0 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="lg:hidden w-9 h-9 rounded-xl btn-secondary flex items-center justify-center"
            aria-label="Open sidebar"
          >
            <PanelLeft className="w-5 h-5" />
          </button>

          {/* Desktop Website Anchor Links */}
          <nav
            className="hidden xl:flex items-center gap-5 text-sm font-medium"
            aria-label="Website sections"
          >
            <button
              type="button"
              onClick={() => onJump('#features')}
              className="hover:text-pink-600 transition"
            >
              Why Laventra
            </button>
            <button
              type="button"
              onClick={() => onJump('#how-it-works')}
              className="hover:text-pink-600 transition"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => onJump('#app-preview')}
              className="hover:text-pink-600 transition"
            >
              App Tour
            </button>
            <button
              type="button"
              onClick={() => onJump('#matches')}
              className="hover:text-pink-600 transition"
            >
              Browse Profiles
            </button>
            <button
              type="button"
              onClick={() => onJump('#membership')}
              className="hover:text-pink-600 transition"
            >
              Membership
            </button>
            <button
              type="button"
              onClick={() => onJump('#stories')}
              className="hover:text-pink-600 transition"
            >
              Stories
            </button>
            <button
              type="button"
              onClick={() => onJump('#faq')}
              className="hover:text-pink-600 transition"
            >
              FAQ
            </button>
          </nav>

          <span className="xl:hidden font-serif-brand text-lg font-bold">
            {PAGE_TITLES[currentPage] || 'Laventra'}
          </span>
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
            onClick={() => onNavigate('liked')}
            title="Liked Profiles"
            className="relative w-9 h-9 rounded-xl btn-secondary flex items-center justify-center"
          >
            <Heart className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-pink-600 text-white text-[10px] font-bold flex items-center justify-center">
              {likedCount}
            </span>
          </button>
          <button
            type="button"
            onClick={onOpenOtpModal}
            className="hidden sm:inline-flex px-3.5 py-2 rounded-xl btn-secondary text-xs font-semibold"
          >
            {t('otpLogin')}
          </button>
          <button
            type="button"
            onClick={onOpenOtpModal}
            className="px-4 py-2 rounded-xl btn-primary text-xs sm:text-sm font-semibold"
          >
            {t('shuruKarein')}
          </button>
        </div>
      </div>
    </header>
  );
}
