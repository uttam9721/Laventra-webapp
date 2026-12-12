import { useState } from 'react';
import {
  Sparkles,
  ArrowRight,
  Search,
  ShieldCheck,
  Users,
  Lock,
  BadgeCheck,
  Heart,
  Send,
  Check,
  MessageCircle,
  ChevronDown,
  Smartphone,
} from 'lucide-react';
import {
  IMG_GREEN,
  IMG_PINK,
  IMG_HERO_COUPLE,
  FAQS,
} from '../data/laventraData';
import { useLanguage } from '../context/LanguageContext';

const COMMUNITIES = ['All', 'Hindu', 'Sikh', 'Muslim'];

export default function HomePage({
  profiles,
  plans = [],
  plansLoading = false,
  plansError = false,
  onRetryPlans,
  isAuthenticated,
  userPlan,
  theme,
  onSetTheme,
  onOpenOtpModal,
  onOpenDetail,
  onToggleLike,
  onSendInterest,
  onOpenChat,
  onNavigate,
  onJump,
  onOpenPlanModal,
  onOpenInfoModal,
  onShowToast,
}) {
  const { t } = useLanguage();
  const [heroReligion, setHeroReligion] = useState('All');
  const [heroCity, setHeroCity] = useState('');
  const [community, setCommunity] = useState('All');
  const [search, setSearch] = useState('');
  const [activeShowcase, setActiveShowcase] = useState('discover');
  const [billing, setBilling] = useState('monthly');
  const [showCompare, setShowCompare] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [appLinkPhone, setAppLinkPhone] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      onOpenOtpModal();
      return;
    }
    setCommunity(heroReligion);
    setSearch(heroCity);
    onJump('#matches');
  };

  const q = search.trim().toLowerCase();
  const filteredProfiles = profiles.filter((p) => {
    if (community !== 'All' && p.religion !== community) return false;
    if (
      q &&
      !`${p.name} ${p.city} ${p.profession} ${p.community} ${p.religion}`
        .toLowerCase()
        .includes(q)
    ) {
      return false;
    }
    return true;
  });

  const handleAppLinkSubmit = (e) => {
    e.preventDefault();
    const phone = appLinkPhone.trim();
    if (!phone) return;
    setAppLinkPhone('');
    onShowToast(`Demo app link sent to ${phone}`, 'smartphone');
  };

  if (isAuthenticated) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-up">
          {/* MEMBER DASHBOARD HEADER */}
          <section className="brand-gradient rounded-[28px] p-6 sm:p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{userPlan || 'Free'} Plan · Verified Member</span>
              </div>
              <h1 className="font-serif-brand text-3xl sm:text-4xl font-bold leading-tight">
                {t('heroTitle1')}{' '}
                <span className="text-amber-300 italic">{t('heroTitle2')}</span>
              </h1>
              <p className="text-xs sm:text-sm text-pink-100/90">
                Explore handpicked verified matches, review detailed family bio-data, and connect respectfully.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('matches')}
                className="rounded-2xl bg-white/12 hover:bg-white/20 border border-white/15 px-4 py-3 text-left transition"
              >
                <div className="font-serif-brand text-2xl font-bold text-amber-300">
                  {profiles.length}
                </div>
                <div className="text-[11px] text-pink-100/85 mt-0.5">
                  {t('matches')}
                </div>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('liked')}
                className="rounded-2xl bg-white/12 hover:bg-white/20 border border-white/15 px-4 py-3 text-left transition"
              >
                <div className="font-serif-brand text-2xl font-bold text-amber-300">
                  {profiles.filter((p) => p.liked).length}
                </div>
                <div className="text-[11px] text-pink-100/85 mt-0.5">
                  {t('liked')}
                </div>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="rounded-2xl bg-white text-[#9D174D] hover:bg-pink-50 px-4 py-3 text-left transition shadow-md"
              >
                <div className="font-bold text-xs uppercase tracking-wider">
                  {t('profile')}
                </div>
                <div className="text-[11px] font-semibold mt-1 flex items-center gap-1">
                  <span>Edit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            </div>
          </section>

          {/* BROWSE PROFILES */}
          <section id="matches" className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold badge-verified">
                  Verified Profiles
                </span>
                <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold mt-2">
                  Browse Handpicked Matches
                </h2>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                  Click any profile card to view their complete bio-data and family details.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, city..."
                    className="pl-9 pr-3.5 py-2 rounded-xl input-surface text-sm w-48 sm:w-56"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {COMMUNITIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCommunity(c)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${
                        community === c ? 'btn-primary' : 'btn-secondary'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {!filteredProfiles.length ? (
                <div className="sm:col-span-2 xl:col-span-3 surface-card rounded-3xl p-10 text-center space-y-3">
                  <div className="font-serif-brand text-xl font-bold">
                    No matching profiles found
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCommunity('All');
                      setSearch('');
                    }}
                    className="px-5 py-2 rounded-xl btn-primary text-xs font-bold"
                  >
                    Show All Profiles
                  </button>
                </div>
              ) : (
                filteredProfiles.map((p) => (
                  <article
                    key={p.id}
                    onClick={() => onOpenDetail(p.id)}
                    className="surface-card rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-1 transition cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={p.photo}
                        alt={p.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold badge-verified flex items-center gap-1">
                        <BadgeCheck className="w-3.5 h-3.5" /> Verified
                      </span>
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold badge-match">
                        ✦ {p.match}% Match
                      </span>
                      {p.online && (
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] bg-black/65 text-emerald-300 font-medium">
                          ● Online
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif-brand text-xl font-bold group-hover:text-pink-600 transition">
                            {p.name}, {p.age}
                          </h3>
                          <div
                            className="text-xs font-medium mt-0.5"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {p.religion} · {p.community}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleLike(p.id);
                          }}
                          title="Like Profile"
                          className="w-9 h-9 rounded-xl surface-subtle flex items-center justify-center shrink-0"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              p.liked ? 'fill-pink-600 text-pink-600' : ''
                            }`}
                          />
                        </button>
                      </div>
                      <div
                        className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span>📍 {p.city}</span>
                        <span>📏 {p.height}</span>
                        <span>💼 {p.profession}</span>
                      </div>
                      <p
                        className="mt-3 text-xs sm:text-sm leading-relaxed line-clamp-2 flex-1"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {p.bio}
                      </p>
                      <div
                        className="mt-4 pt-3 border-t flex gap-2"
                        style={{ borderColor: 'var(--border-soft)' }}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenDetail(p.id);
                          }}
                          className="px-3.5 py-2.5 rounded-xl btn-secondary text-xs font-semibold"
                        >
                          View Page
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (p.status === 'mutual') onOpenChat(p.id);
                            else onSendInterest(p.id);
                          }}
                          className={`flex-1 py-2.5 rounded-xl ${
                            p.status !== 'none'
                              ? 'surface-subtle opacity-80'
                              : 'btn-primary'
                          } text-xs font-semibold flex items-center justify-center gap-1.5`}
                        >
                          {p.status === 'mutual' ? (
                            <>
                              <MessageCircle className="w-3.5 h-3.5" /> Mutual Match
                            </>
                          ) : p.status === 'sent' ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Interest Sent
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" /> Send Interest
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </section>

          {/* MEMBERSHIP PLANS */}
          <section
            id="membership"
            className="pt-8 border-t space-y-6"
            style={{ borderColor: 'var(--border-soft)' }}
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold badge-verified">
                  {t('transparentPricing')}
                </span>
                <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold mt-2">
                  {t('choosePlan')}
                </h2>
              </div>
              <div className="inline-flex items-center p-1 rounded-2xl surface-subtle self-start">
                <button
                  type="button"
                  onClick={() => setBilling('monthly')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold ${
                    billing === 'monthly' ? 'btn-primary' : ''
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBilling('annual')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold ${
                    billing === 'annual' ? 'btn-primary' : ''
                  }`}
                >
                  Annual (Save 20%)
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {plans.map((plan) => {
                const price = billing === 'annual' ? plan.annual : plan.monthly;
                const isActive =
                  String(userPlan || 'Free').toLowerCase() ===
                  String(plan.id || '').toLowerCase();
                return (
                  <div
                    key={plan.id}
                    className={`surface-card rounded-3xl p-5 flex flex-col relative ${
                      plan.highlight ? 'ring-2 ring-amber-500' : ''
                    }`}
                  >
                    {plan.badge ? (
                      <span
                        className={`self-start mb-3 px-3 py-1 rounded-full text-[11px] font-bold ${
                          plan.highlight ? 'btn-gold' : 'badge-verified'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    ) : (
                      <div className="h-6 mb-3" />
                    )}
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <h3 className="font-serif-brand text-xl font-bold">
                          {plan.name}
                        </h3>
                        <p
                          className="text-[11px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {plan.subtitle}
                        </p>
                      </div>
                      <div className="text-right">
                        <div
                          className="text-2xl font-bold"
                          style={{ color: 'var(--brand-primary)' }}
                        >
                          ₹{price}
                        </div>
                        <div
                          className="text-[10px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {price === 0 ? 'Forever' : '/mo'}
                        </div>
                      </div>
                    </div>
                    <ul className="mt-4 space-y-2 text-xs flex-1">
                      {(plan.features || []).map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => onOpenPlanModal(plan.id)}
                      className={`mt-5 w-full py-2.5 rounded-xl ${
                        isActive
                          ? 'surface-subtle opacity-80'
                          : plan.highlight
                          ? 'btn-gold'
                          : 'btn-primary'
                      } text-xs font-bold`}
                    >
                      {isActive ? '✓ Active Plan' : `Choose ${plan.name}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      {/* HERO SECTION (Public Pre-Login Landing Page) */}
      <section id="top" className="relative">
        <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center text-white overflow-hidden">
          <img
            src={IMG_HERO_COUPLE}
            alt="Happy Indian couple in traditional wear"
            className="absolute inset-0 w-full h-full object-cover object-[50%_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1F0413]/92 via-[#4A0E2E]/60 to-[#2B071A]/20" />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 pt-12 pb-24 lg:pt-16 lg:pb-28">
            <div className="max-w-2xl space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-xs font-semibold tracking-wide border border-white/15">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {t('heroBadge')}
              </div>

              <h1 className="font-serif-brand text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
                {t('heroTitle1')}{' '}
                <span className="text-amber-300 italic">{t('heroTitle2')}</span>
              </h1>

              <p className="text-sm sm:text-base text-pink-100/90 max-w-xl leading-relaxed">
                {t('heroSubtitle')}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    isAuthenticated ? onNavigate('profile') : onOpenOtpModal()
                  }
                  className="px-6 py-3 rounded-2xl bg-white text-[#9D174D] font-bold text-sm shadow-xl hover:bg-pink-50 transition flex items-center gap-2"
                >
                  <span>
                    {isAuthenticated ? t('profile') : t('registerFree')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    isAuthenticated ? onJump('#matches') : onOpenOtpModal()
                  }
                  className="px-5 py-3 rounded-2xl bg-white/12 hover:bg-white/20 text-white font-semibold text-sm border border-white/25 transition flex items-center gap-2"
                >
                  <Search className="w-4 h-4 text-amber-300" />
                  <span>{t('browseProfiles')}</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15 max-w-md">
                <div>
                  <div className="font-serif-brand text-2xl sm:text-3xl font-bold text-amber-300">
                    100%
                  </div>
                  <div className="text-xs text-pink-100/80 mt-0.5">
                    {t('idVerified')}
                  </div>
                </div>
                <div>
                  <div className="font-serif-brand text-2xl sm:text-3xl font-bold text-amber-300">
                    50K+
                  </div>
                  <div className="text-xs text-pink-100/80 mt-0.5">
                    {t('families')}
                  </div>
                </div>
                <div>
                  <div className="font-serif-brand text-2xl sm:text-3xl font-bold text-amber-300">
                    ₹49
                  </div>
                  <div className="text-xs text-pink-100/80 mt-0.5">
                    {t('plansFrom')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FLOATING QUICK SEARCH BAR */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-12 relative z-10">
          <form
            onSubmit={handleHeroSearch}
            className="surface-card rounded-3xl p-4 sm:p-5 grid sm:grid-cols-12 gap-3 items-end"
          >
            <div className="sm:col-span-4">
              <label className="text-[11px] font-semibold uppercase tracking-wider opacity-70 block mb-1">
                {t('communityLabel')}
              </label>
              <select
                value={heroReligion}
                onChange={(e) => setHeroReligion(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              >
                <option value="All">{t('allCommunities')}</option>
                <option value="Hindu">Hindu</option>
                <option value="Sikh">Sikh</option>
                <option value="Muslim">Muslim</option>
              </select>
            </div>
            <div className="sm:col-span-5">
              <label className="text-[11px] font-semibold uppercase tracking-wider opacity-70 block mb-1">
                {t('cityOrProf')}
              </label>
              <input
                type="text"
                value={heroCity}
                onChange={(e) => setHeroCity(e.target.value)}
                placeholder={t('cityPlaceholder')}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl btn-primary text-sm font-bold flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" /> {t('findMatches')}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="px-3 py-1 rounded-full text-xs font-bold badge-verified">
              {t('whyTrust')}
            </span>
            <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold mt-3">
              {t('designedFor')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="surface-card rounded-3xl p-6 space-y-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'var(--brand-soft)',
                  color: 'var(--brand-primary)',
                }}
              >
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif-brand text-xl font-bold">
                100% OTP & ID Verified
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                Every profile is phone-verified with authentic education,
                career, and family details.
              </p>
            </div>

            <div className="surface-card rounded-3xl p-6 space-y-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'var(--brand-soft)',
                  color: 'var(--brand-primary)',
                }}
              >
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-serif-brand text-xl font-bold">
                Family-First Bio-Data
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                Clear family background, siblings, mother tongue, and lifestyle
                details on every profile page.
              </p>
            </div>

            <div className="surface-card rounded-3xl p-6 space-y-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'var(--brand-soft)',
                  color: 'var(--brand-primary)',
                }}
              >
                <Lock className="w-5 h-5" />
              </div>
              <h3 className="font-serif-brand text-xl font-bold">
                Zero-Spam Privacy
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                Phone numbers stay hidden until mutual interest. Only mutual
                matches can chat.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="py-16 border-y"
        style={{
          background: 'var(--bg-subtle)',
          borderColor: 'var(--border-soft)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold">
              {t('stepsTitle')}
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                step: '1',
                title: 'Create Verified Profile',
                desc: 'Sign up with mobile OTP and add your career, family, and partner preferences.',
              },
              {
                step: '2',
                title: 'Explore & Like Profiles',
                desc: 'Open any profile card to view their complete bio-data page and compatibility score.',
              },
              {
                step: '3',
                title: 'Connect & Chat Safely',
                desc: 'When both families accept interest, start a private conversation in Laventra Chat.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="surface-card rounded-3xl p-6 space-y-2"
              >
                <span className="w-9 h-9 rounded-xl brand-gradient text-white font-bold flex items-center justify-center text-sm">
                  {item.step}
                </span>
                <h3 className="font-serif-brand text-xl font-bold">
                  {item.title}
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APP PREVIEW / TOUR */}
      <section id="app-preview" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="px-3 py-1 rounded-full text-xs font-bold badge-verified">
              {t('appTourBadge')}
            </span>
            <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold">
              {t('appTourTitle')}
            </h2>
            <p className="text-sm sm:text-base" style={{ color: 'var(--text-muted)' }}>
              {t('appTourDesc')}
            </p>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'discover', label: '1. Discover' },
                { key: 'biodata', label: '2. Bio-Data' },
                { key: 'chat', label: '3. Chat' },
                { key: 'privacy', label: '4. Theme & Privacy' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveShowcase(tab.key)}
                  className={`showcase-tab ${activeShowcase === tab.key ? 'active' : ''
                    } px-4 py-2 rounded-xl btn-secondary text-xs font-semibold`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[320px] rounded-[36px] p-3 surface-card border-2">
              <div
                className="rounded-[28px] overflow-hidden min-h-[420px] flex flex-col justify-between"
                style={{ background: 'var(--bg-page)' }}
              >
                {activeShowcase === 'discover' && (
                  <>
                    <div className="p-4 space-y-3 animate-fade-up">
                      <div className="flex items-center justify-between">
                        <div className="font-serif-brand font-bold text-base">
                          Laventra
                        </div>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold badge-verified">
                          Verified
                        </span>
                      </div>
                      <div className="surface-card rounded-2xl overflow-hidden">
                        <div className="relative aspect-[4/3]">
                          <img
                            src={IMG_GREEN}
                            alt="Meera Iyer"
                            className="w-full h-full object-cover object-top"
                          />
                          <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold badge-match">
                            88% Match
                          </span>
                        </div>
                        <div className="p-3.5 space-y-1.5">
                          <div className="font-serif-brand font-bold text-base">
                            Meera Iyer, 26
                          </div>
                          <div
                            className="text-[11px]"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            Bengaluru · Product Manager · MBA (IIM)
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (!isAuthenticated) onOpenOtpModal();
                              else if (profiles[0]?.id) onOpenDetail(profiles[0].id);
                              else onNavigate('matches');
                            }}
                            className="w-full mt-2 py-2 rounded-xl btn-primary text-[11px] font-semibold"
                          >
                            Open Detail Page
                          </button>
                        </div>
                      </div>
                    </div>
                    <div
                      className="px-5 py-3 border-t flex justify-between text-[10px] opacity-70"
                      style={{ borderColor: 'var(--border-soft)' }}
                    >
                      <span className="text-pink-600 font-bold">Home</span>
                      <span>Matches</span>
                      <span>Liked</span>
                      <span>Chat</span>
                      <span>Profile</span>
                    </div>
                  </>
                )}

                {activeShowcase === 'biodata' && (
                  <>
                    <div className="p-4 space-y-3 animate-fade-up">
                      <div className="relative h-32 rounded-2xl overflow-hidden">
                        <img
                          src={IMG_PINK}
                          alt="Ananya"
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute bottom-2 left-3 text-white font-serif-brand font-bold text-base drop-shadow">
                          Ananya Sharma, 24
                        </div>
                      </div>
                      <div className="surface-card rounded-2xl p-3 text-[11px] space-y-1.5">
                        <div className="flex justify-between">
                          <span style={{ color: 'var(--text-muted)' }}>
                            Profession
                          </span>
                          <span className="font-semibold">
                            Doctor (Resident)
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span style={{ color: 'var(--text-muted)' }}>
                            Education
                          </span>
                          <span className="font-semibold">MBBS · AIIMS</span>
                        </div>
                        <div className="flex justify-between">
                          <span style={{ color: 'var(--text-muted)' }}>
                            Family
                          </span>
                          <span className="font-semibold">
                            Nuclear · Upper Middle
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          if (!isAuthenticated) onOpenOtpModal();
                          else if (profiles[0]?.id) onOpenDetail(profiles[0].id);
                          else onNavigate('matches');
                        }}
                        className="w-full py-2.5 rounded-xl btn-primary text-xs font-bold"
                      >
                        View Full Detail Page
                      </button>
                    </div>
                    <div
                      className="px-5 py-3 border-t text-center text-[10px] opacity-70"
                      style={{ borderColor: 'var(--border-soft)' }}
                    >
                      Full Matrimonial Bio-Data
                    </div>
                  </>
                )}

                {activeShowcase === 'chat' && (
                  <div className="p-4 flex-1 flex flex-col gap-2.5 animate-fade-up text-[11px]">
                    <div
                      className="font-bold text-xs pb-2 border-b"
                      style={{ borderColor: 'var(--border-soft)' }}
                    >
                      Ananya Sharma · Online
                    </div>
                    <div className="surface-subtle rounded-2xl p-3 max-w-[85%]">
                      Namaste! Would love to connect with you and your family.
                    </div>
                    <div className="btn-primary rounded-2xl p-3 max-w-[80%] ml-auto">
                      Namaste Ananya ji! Happy to connect.
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        isAuthenticated ? onNavigate('chat') : onOpenOtpModal()
                      }
                      className="mt-auto w-full py-2.5 rounded-xl btn-primary text-xs font-bold"
                    >
                      Open Live Chat Page
                    </button>
                  </div>
                )}

                {activeShowcase === 'privacy' && (
                  <>
                    <div className="p-4 space-y-3 animate-fade-up">
                      <div className="font-serif-brand font-bold text-base">
                        Theme &amp; Privacy
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => onSetTheme('light')}
                          className={`flex-1 py-1.5 rounded-full text-xs font-semibold ${theme === 'light' ? 'btn-primary' : 'btn-secondary'
                            }`}
                        >
                          Light
                        </button>
                        <button
                          type="button"
                          onClick={() => onSetTheme('dark')}
                          className={`flex-1 py-1.5 rounded-full text-xs font-semibold ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'
                            }`}
                        >
                          Dark
                        </button>
                      </div>
                      <div className="surface-card rounded-2xl p-3 text-xs space-y-2">
                        <div className="flex justify-between">
                          <span>Hide Phone Number</span>
                          <span className="text-emerald-500 font-bold">ON</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Photo Privacy</span>
                          <span className="font-semibold">Matches Only</span>
                        </div>
                      </div>
                    </div>
                    <div
                      className="px-5 py-3 border-t text-center text-[10px] opacity-70"
                      style={{ borderColor: 'var(--border-soft)' }}
                    >
                      Live theme preview
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BROWSE PROFILES (Authenticated Only) */}
      {isAuthenticated && (
        <section
          id="matches"
          className="py-16 sm:py-20 border-t"
          style={{
            background: 'var(--bg-subtle)',
            borderColor: 'var(--border-soft)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold badge-verified">
                  Verified Profiles
                </span>
                <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold mt-2">
                  Browse Handpicked Matches
                </h2>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                  Click any profile card to open its dedicated detail page.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search name, city..."
                    className="pl-9 pr-3.5 py-2 rounded-xl input-surface text-sm w-48 sm:w-56"
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {COMMUNITIES.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCommunity(c)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-semibold ${community === c ? 'btn-primary' : 'btn-secondary'
                        }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {!filteredProfiles.length ? (
                <div className="sm:col-span-2 xl:col-span-3 surface-card rounded-3xl p-10 text-center space-y-3">
                  <div className="font-serif-brand text-xl font-bold">
                    No matching profiles found
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCommunity('All');
                      setSearch('');
                    }}
                    className="px-5 py-2 rounded-xl btn-primary text-xs font-bold"
                  >
                    Show All Profiles
                  </button>
                </div>
              ) : (
                filteredProfiles.map((p) => (
                  <article
                    key={p.id}
                    onClick={() => onOpenDetail(p.id)}
                    className="surface-card rounded-3xl overflow-hidden flex flex-col group hover:-translate-y-1 transition cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={p.photo}
                        alt={p.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold badge-verified flex items-center gap-1">
                        <BadgeCheck className="w-3.5 h-3.5" /> Verified
                      </span>
                      <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold badge-match">
                        ✦ {p.match}% Match
                      </span>
                      {p.online && (
                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] bg-black/65 text-emerald-300 font-medium">
                          ● Online
                        </span>
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif-brand text-xl font-bold group-hover:text-pink-600 transition">
                            {p.name}, {p.age}
                          </h3>
                          <div
                            className="text-xs font-medium mt-0.5"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {p.religion} · {p.community}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleLike(p.id);
                          }}
                          title="Like Profile"
                          className="w-9 h-9 rounded-xl surface-subtle flex items-center justify-center shrink-0"
                        >
                          <Heart
                            className={`w-4 h-4 ${p.liked ? 'fill-pink-600 text-pink-600' : ''
                              }`}
                          />
                        </button>
                      </div>
                      <div
                        className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-xs"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span>📍 {p.city}</span>
                        <span>📏 {p.height}</span>
                        <span>💼 {p.profession}</span>
                      </div>
                      <p
                        className="mt-3 text-xs sm:text-sm leading-relaxed line-clamp-2 flex-1"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {p.bio}
                      </p>
                      <div
                        className="mt-4 pt-3 border-t flex gap-2"
                        style={{ borderColor: 'var(--border-soft)' }}
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenDetail(p.id);
                          }}
                          className="px-3.5 py-2.5 rounded-xl btn-secondary text-xs font-semibold"
                        >
                          View Page
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (p.status === 'mutual') onOpenChat(p.id);
                            else onSendInterest(p.id);
                          }}
                          className={`flex-1 py-2.5 rounded-xl ${p.status !== 'none'
                            ? 'surface-subtle opacity-80'
                            : 'btn-primary'
                            } text-xs font-semibold flex items-center justify-center gap-1.5`}
                        >
                          {p.status === 'mutual' ? (
                            <>
                              <MessageCircle className="w-3.5 h-3.5" /> Mutual Match
                            </>
                          ) : p.status === 'sent' ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Interest Sent
                            </>
                          ) : (
                            <>
                              <Send className="w-3.5 h-3.5" /> Send Interest
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        </section>
      )}

      {/* MEMBERSHIP PLANS */}
      <section id="membership" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold badge-verified">
              {t('transparentPricing')}
            </span>
            <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold">
              {t('choosePlan')}
            </h2>
            <div className="inline-flex items-center p-1 rounded-2xl surface-subtle mt-2">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${billing === 'monthly' ? 'btn-primary' : ''
                  }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`px-4 py-2 rounded-xl text-xs font-bold ${billing === 'annual' ? 'btn-primary' : ''
                  }`}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {plansLoading && plans.length === 0 ? (
              Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="surface-card rounded-3xl p-5 h-72 animate-pulse space-y-4"
                >
                  <div className="h-5 w-24 rounded-full bg-pink-500/15" />
                  <div className="h-7 w-32 rounded-xl bg-pink-500/15" />
                  <div className="space-y-2 pt-2">
                    <div className="h-3 w-full rounded bg-pink-500/10" />
                    <div className="h-3 w-5/6 rounded bg-pink-500/10" />
                    <div className="h-3 w-4/6 rounded bg-pink-500/10" />
                  </div>
                </div>
              ))
            ) : plansError && plans.length === 0 ? (
              <div className="sm:col-span-2 lg:col-span-4 surface-card rounded-3xl p-8 text-center space-y-3">
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  Membership plans are waking up from the server.
                </p>
                {onRetryPlans && (
                  <button
                    type="button"
                    onClick={onRetryPlans}
                    className="px-5 py-2.5 rounded-xl btn-primary text-xs font-bold"
                  >
                    Reload Plans
                  </button>
                )}
              </div>
            ) : (
              plans.map((plan) => {
              const price = billing === 'annual' ? plan.annual : plan.monthly;
              const isActive =
                String(userPlan || 'Free').toLowerCase() ===
                String(plan.id || '').toLowerCase();
              return (
                <div
                  key={plan.id}
                  className={`surface-card rounded-3xl p-5 flex flex-col relative ${plan.highlight ? 'ring-2 ring-amber-500' : ''
                    }`}
                >
                  {plan.badge ? (
                    <span
                      className={`self-start mb-3 px-3 py-1 rounded-full text-[11px] font-bold ${plan.highlight ? 'btn-gold' : 'badge-verified'
                        }`}
                    >
                      {plan.badge}
                    </span>
                  ) : (
                    <div className="h-6 mb-3" />
                  )}
                  <div className="flex items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-serif-brand text-xl font-bold">
                        {plan.name}
                      </h3>
                      <p
                        className="text-[11px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {plan.subtitle}
                      </p>
                    </div>
                    <div className="text-right">
                      <div
                        className="text-2xl font-bold"
                        style={{ color: 'var(--brand-primary)' }}
                      >
                        ₹{price}
                      </div>
                      <div
                        className="text-[10px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {price === 0 ? 'Forever' : '/mo'}
                      </div>
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2 text-xs flex-1">
                    {(plan.features || []).map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => onOpenPlanModal(plan.id)}
                    className={`mt-5 w-full py-2.5 rounded-xl ${isActive
                      ? 'surface-subtle opacity-80'
                      : plan.highlight
                        ? 'btn-gold'
                        : 'btn-primary'
                      } text-xs font-bold`}
                  >
                    {isActive ? '✓ Active Plan' : `Choose ${plan.name}`}
                  </button>
                </div>
              );
            })
            )}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowCompare((s) => !s)}
              className="px-5 py-2.5 rounded-xl btn-secondary text-xs font-semibold inline-flex items-center gap-2"
            >
              <span>Compare All Plan Features</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showCompare ? 'rotate-180' : ''
                  }`}
              />
            </button>
          </div>

          {showCompare && (
            <div className="mt-6 surface-card rounded-3xl overflow-x-auto p-5 animate-fade-up">
              <table className="w-full text-xs sm:text-sm text-left">
                <thead>
                  <tr
                    className="border-b"
                    style={{ borderColor: 'var(--border-soft)' }}
                  >
                    <th className="py-2.5">Feature</th>
                    <th className="py-2.5">Free</th>
                    <th className="py-2.5">Silver</th>
                    <th className="py-2.5 text-amber-500">Gold</th>
                    <th className="py-2.5">Premium</th>
                  </tr>
                </thead>
                <tbody
                  className="divide-y"
                  style={{ borderColor: 'var(--border-soft)' }}
                >
                  <tr>
                    <td className="py-2.5 font-medium">Daily Interests</td>
                    <td>5/day</td>
                    <td>30/day</td>
                    <td>Unlimited</td>
                    <td>Unlimited</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-medium">Verified Contacts</td>
                    <td>—</td>
                    <td>15</td>
                    <td>Unlimited</td>
                    <td>Unlimited</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-medium">Relationship Manager</td>
                    <td>—</td>
                    <td>—</td>
                    <td>—</td>
                    <td>Dedicated</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* STORIES */}
      <section
        id="stories"
        className="py-16 border-t"
        style={{
          background: 'var(--bg-subtle)',
          borderColor: 'var(--border-soft)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif-brand text-3xl sm:text-4xl font-bold">
              {t('storiesTitle')}
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="surface-card rounded-3xl p-6 space-y-3">
              <div className="text-amber-500 text-sm font-bold">★★★★★</div>
              <p className="text-sm leading-relaxed">
                &ldquo;Both our parents loved how transparent the family bio-data
                was. We connected in October and got married in Udaipur!&rdquo;
              </p>
              <div className="font-serif-brand font-bold">
                Rohan &amp; Aditi · Bengaluru &amp; Pune
              </div>
            </div>
            <div className="surface-card rounded-3xl p-6 space-y-3">
              <div className="text-amber-500 text-sm font-bold">★★★★★</div>
              <p className="text-sm leading-relaxed">
                &ldquo;Zero spam calls, genuine verified profiles, and very
                respectful conversations from day one.&rdquo;
              </p>
              <div className="font-serif-brand font-bold">
                Kabir &amp; Niharika · Delhi NCR
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="font-serif-brand text-3xl font-bold text-center mb-8">
            {t('faqTitle')}
          </h2>
          <div className="space-y-3">
            {FAQS.map((item, idx) => (
              <div
                key={item.q}
                className="surface-card rounded-2xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform ${openFaq === idx ? 'rotate-180 text-pink-600' : ''
                      }`}
                  />
                </button>
                {openFaq === idx && (
                  <div
                    className="px-5 pb-4 text-xs sm:text-sm leading-relaxed border-t pt-3"
                    style={{
                      color: 'var(--text-muted)',
                      borderColor: 'var(--border-soft)',
                    }}
                  >
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APP DOWNLOAD CTA */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto brand-gradient rounded-[32px] p-7 sm:p-10 text-white flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif-brand text-3xl font-bold">
              {t('ctaTitle')}
            </h2>
            <p className="text-sm text-pink-100/90">
              {t('ctaDesc')}
            </p>
            <form
              onSubmit={handleAppLinkSubmit}
              className="flex gap-2 pt-2 max-w-md"
            >
              <input
                type="tel"
                maxLength={10}
                value={appLinkPhone}
                onChange={(e) => setAppLinkPhone(e.target.value)}
                placeholder="Enter 10-digit mobile"
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-white placeholder:text-pink-100/60 text-sm focus:outline-none"
                required
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl btn-gold text-xs sm:text-sm"
              >
                {t('sendLink')}
              </button>
            </form>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenInfoModal(
                  'Laventra on App Store',
                  'Enter your mobile number in the SMS box to receive the official Laventra App Store link.'
                )
              }
              className="px-5 py-3 rounded-2xl bg-black/40 border border-white/25 text-xs font-bold flex items-center gap-2"
            >
              <Smartphone className="w-4 h-4" /> App Store
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenInfoModal(
                  'Laventra on Google Play',
                  'Enter your mobile number in the SMS box to receive the official Laventra Google Play link.'
                )
              }
              className="px-5 py-3 rounded-2xl bg-black/40 border border-white/25 text-xs font-bold flex items-center gap-2"
            >
              <Smartphone className="w-4 h-4" /> Google Play
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="border-t pt-12 pb-8 mt-auto"
        style={{
          borderColor: 'var(--border-soft)',
          background: 'var(--bg-card)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b" style={{ borderColor: 'var(--border-soft)' }}>
            <div className="space-y-3">
              <div className="font-serif-brand font-bold text-2xl text-[var(--text-main)]">
                Laventra
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Rishta wahi, jo dil se jude. India&apos;s family-first matrimony platform with 100% OTP &amp; ID-verified profiles and zero-spam privacy.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Laventra on LinkedIn"
                  className="w-9 h-9 rounded-xl btn-secondary flex items-center justify-center hover:text-pink-600 transition"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Laventra on Instagram"
                  className="w-9 h-9 rounded-xl btn-secondary flex items-center justify-center hover:text-pink-600 transition"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
                </a>
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Laventra on Facebook"
                  className="w-9 h-9 rounded-xl btn-secondary flex items-center justify-center hover:text-pink-600 transition"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
                </a>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider">Explore</h3>
              <ul className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <li><button type="button" onClick={() => onJump('#features')} className="hover:text-pink-600">Why Laventra</button></li>
                <li><button type="button" onClick={() => onJump('#how-it-works')} className="hover:text-pink-600">How It Works</button></li>
                <li><button type="button" onClick={() => onJump('#membership')} className="hover:text-pink-600">Membership Plans</button></li>
                <li><button type="button" onClick={() => onJump('#stories')} className="hover:text-pink-600">Success Stories</button></li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider">Communities</h3>
              <ul className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <li>Hindu Matrimony</li>
                <li>Sikh Matrimony</li>
                <li>Muslim Matrimony</li>
                <li>NRI &amp; Metro Cities</li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider">Trust &amp; Support</h3>
              <ul className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
                <li>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenInfoModal(
                        'Privacy & Safety',
                        'Laventra hides your mobile number until mutual interest and lets you control photo visibility anytime.'
                      )
                    }
                    className="hover:text-pink-600"
                  >
                    Privacy &amp; Safety
                  </button>
                </li>
                <li><button type="button" onClick={() => onJump('#faq')} className="hover:text-pink-600">FAQ</button></li>
                <li>support@laventra.com</li>
              </ul>
            </div>
          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            <div>© {new Date().getFullYear()} Laventra Matrimony. All rights reserved.</div>
            <div>Made with care for Indian families</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
