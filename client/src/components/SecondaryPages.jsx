import { useState, useEffect, useRef } from 'react';
import {
  MessageCircle,
  Send,
  LogOut,
  Heart,
  Sparkles,
  BadgeCheck,
  Check,
  Search,
  Upload,
  ShieldCheck,
  X,
  User,
  Briefcase,
  Users,
  Lock,
  CheckCheck,
  RotateCcw,
  Info,
  Layers,
  LayoutGrid,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { normalizeProfile } from '../hooks/useLaventraData';

export function MatchesPage({
  profiles = [],
  interests = { mutual: [], received: [], sent: [] },
  isLoading,
  onOpenDetail,
  onOpenChat,
  onToggleLike,
  onSendInterest,
  onRespondInterest,
  onSkipProfile,
  onResetSkips,
  onNavigate,
}) {
  const [viewMode, setViewMode] = useState('swipe');
  const [deckIndex, setDeckIndex] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef(null);

  const mutualList = (interests.mutual || []).map((item) =>
    normalizeProfile(item.profile || item.targetProfile || item.fromProfile || item)
  );
  const receivedList = (interests.received || []).map((item) => ({
    interestId: item.id || item._id,
    profile: normalizeProfile(item.fromProfile || item.sender || item.profile || item),
  }));
  const displayList = mutualList.length ? mutualList : profiles;
  const activeSwipeProfile = displayList[deckIndex] || null;

  useEffect(() => {
    setPhotoIdx(0);
    setDragX(0);
  }, [deckIndex, activeSwipeProfile?.id]);

  const advanceDeck = () => {
    setDeckIndex((prev) => prev + 1);
  };

  const handlePass = (id) => {
    if (!id) return;
    onSkipProfile?.(id);
    advanceDeck();
  };

  const handleLikeInterest = (p) => {
    if (!p) return;
    if (p.status === 'accepted') {
      onOpenChat(p.id);
    } else {
      onSendInterest?.(p.id);
    }
    advanceDeck();
  };

  useEffect(() => {
    if (viewMode !== 'swipe' || !activeSwipeProfile) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') {
        handlePass(activeSwipeProfile.id);
      } else if (e.key === 'ArrowRight') {
        handleLikeInterest(activeSwipeProfile);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const activeGallery = activeSwipeProfile
    ? Array.isArray(activeSwipeProfile.photos) && activeSwipeProfile.photos.length > 0
      ? activeSwipeProfile.photos
          .map((item) => (typeof item === 'string' ? item : item?.url))
          .filter(Boolean)
      : [activeSwipeProfile.photo]
    : [];
  const activeCardPhoto =
    activeGallery[photoIdx] || activeSwipeProfile?.photo || '';

  return (
    <div className="space-y-6 animate-fade-up">
      {receivedList.length > 0 && (
        <div className="space-y-3">
          <div>
            <h2 className="font-serif-brand text-2xl font-bold">
              Received Interests ({receivedList.length})
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Families waiting for your response — accept to start chatting
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {receivedList.map(({ interestId, profile: p }) => (
              <div
                key={interestId || p.id}
                className="surface-card rounded-3xl p-4 flex items-center justify-between gap-4"
              >
                <div
                  className="flex items-center gap-3.5 min-w-0 cursor-pointer"
                  onClick={() => onOpenDetail(p.id)}
                >
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="w-16 h-16 rounded-2xl object-cover object-top shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-serif-brand font-bold text-base truncate">
                      {p.name}, {p.age}
                    </div>
                    <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                      {p.profession} · {p.city}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onRespondInterest?.(interestId, 'accept')}
                    className="px-3.5 py-2 rounded-xl btn-primary text-xs font-semibold flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => onRespondInterest?.(interestId, 'decline')}
                    className="px-3 py-2 rounded-xl btn-secondary text-xs font-semibold flex items-center gap-1"
                  >
                    <X className="w-3.5 h-3.5" />
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="font-serif-brand text-3xl font-bold">
            {mutualList.length ? 'Mutual Matches' : 'Discover Matches'}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            {isLoading
              ? 'Loading verified profiles...'
              : viewMode === 'swipe'
              ? 'Tap left/right on photos to browse · Swipe or use actions below'
              : `${displayList.length} verified profiles — click any card to view full details`}
          </p>
        </div>

        {displayList.length > 0 && (
          <div className="inline-flex p-1 rounded-2xl surface-subtle self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('swipe')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === 'swipe' ? 'btn-primary' : ''
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Swipe Deck
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition ${
                viewMode === 'grid' ? 'btn-primary' : ''
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid View
            </button>
          </div>
        )}
      </div>

      {isLoading && displayList.length === 0 ? (
        <div className="grid md:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="surface-card rounded-3xl p-5 h-44 animate-pulse flex items-center gap-4"
            >
              <div className="w-20 h-20 rounded-2xl bg-pink-500/15 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-28 rounded bg-pink-500/15" />
                <div className="h-5 w-44 rounded bg-pink-500/15" />
                <div className="h-3 w-36 rounded bg-pink-500/10" />
              </div>
            </div>
          ))}
        </div>
      ) : !isLoading && displayList.length === 0 ? (
        <div className="surface-card rounded-3xl p-10 text-center space-y-3">
          <Sparkles className="w-8 h-8 mx-auto text-pink-600" />
          <h2 className="font-serif-brand text-xl font-bold">
            No profiles available yet
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Complete your profile in Meri Profile to see curated matches.
          </p>
          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {onResetSkips && (
              <button
                type="button"
                onClick={onResetSkips}
                className="px-4 py-2.5 rounded-xl btn-secondary text-xs font-bold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Skips
              </button>
            )}
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="px-5 py-2.5 rounded-xl btn-primary text-xs font-bold"
              >
                Complete My Profile
              </button>
            )}
          </div>
        </div>
      ) : viewMode === 'swipe' ? (
        <div className="max-w-md mx-auto space-y-5">
          {!activeSwipeProfile ? (
            <div className="surface-card rounded-[32px] p-10 text-center space-y-4">
              <Sparkles className="w-10 h-10 mx-auto text-pink-600" />
              <h2 className="font-serif-brand text-2xl font-bold">
                You’re all caught up!
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                You’ve reviewed all {displayList.length} profiles in this deck.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setDeckIndex(0);
                    onResetSkips?.();
                  }}
                  className="px-5 py-2.5 rounded-xl btn-primary text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Review Again
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className="px-5 py-2.5 rounded-xl btn-secondary text-xs font-semibold"
                >
                  Switch to Grid
                </button>
              </div>
            </div>
          ) : (
            <>
              <div
                onPointerDown={(e) => {
                  dragStartRef.current = e.clientX;
                  setDragging(true);
                }}
                onPointerMove={(e) => {
                  if (!dragging || dragStartRef.current === null) return;
                  setDragX(e.clientX - dragStartRef.current);
                }}
                onPointerUp={() => {
                  if (!dragging) return;
                  setDragging(false);
                  if (dragX > 100) {
                    handleLikeInterest(activeSwipeProfile);
                  } else if (dragX < -100) {
                    handlePass(activeSwipeProfile.id);
                  } else {
                    setDragX(0);
                  }
                  dragStartRef.current = null;
                }}
                onPointerLeave={() => {
                  if (dragging) {
                    setDragging(false);
                    setDragX(0);
                    dragStartRef.current = null;
                  }
                }}
                style={{
                  transform: `translateX(${dragX}px) rotate(${dragX * 0.04}deg)`,
                  transition: dragging ? 'none' : 'transform 0.25s ease',
                }}
                className="surface-card rounded-[32px] overflow-hidden relative aspect-[3/4] select-none touch-pan-y shadow-xl"
              >
                <img
                  src={activeCardPhoto}
                  alt={activeSwipeProfile.name}
                  className="w-full h-full object-cover object-top pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/30 pointer-events-none" />

                {/* Swipe Stamps */}
                {dragX > 40 && (
                  <div className="absolute top-12 left-6 z-30 px-4 py-1.5 rounded-xl border-4 border-emerald-400 text-emerald-400 font-black text-xl tracking-widest -rotate-12 pointer-events-none">
                    INTEREST
                  </div>
                )}
                {dragX < -40 && (
                  <div className="absolute top-12 right-6 z-30 px-4 py-1.5 rounded-xl border-4 border-rose-400 text-rose-400 font-black text-xl tracking-widest rotate-12 pointer-events-none">
                    PASS
                  </div>
                )}

                {/* Tinder Top Story Bars */}
                {activeGallery.length > 0 && (
                  <div className="absolute top-3.5 left-4 right-4 z-20 flex gap-1.5">
                    {activeGallery.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPhotoIdx(idx);
                        }}
                        aria-label={`Photo ${idx + 1}`}
                        className="flex-1 h-1.5 rounded-full bg-white/30 overflow-hidden"
                      >
                        <div
                          className={`h-full rounded-full transition-all ${
                            idx === photoIdx ? 'bg-white w-full' : 'bg-transparent w-0'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                )}

                {/* Left/Right Photo Tap Zones */}
                {activeGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPhotoIdx(
                          (prev) => (prev - 1 + activeGallery.length) % activeGallery.length
                        );
                      }}
                      className="absolute inset-y-0 left-0 w-2/5 z-10 flex items-center justify-start pl-3 opacity-0 hover:opacity-100 transition-opacity"
                    >
                      <span className="w-8 h-8 rounded-full bg-black/45 text-white flex items-center justify-center">
                        <ChevronLeft className="w-4 h-4" />
                      </span>
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={(e) => {
                        e.stopPropagation();
                        setPhotoIdx((prev) => (prev + 1) % activeGallery.length);
                      }}
                      className="absolute inset-y-0 right-0 w-2/5 z-10 flex items-center justify-end pr-3 opacity-0 hover:opacity-100 transition-opacity"
                    >
                      <span className="w-8 h-8 rounded-full bg-black/45 text-white flex items-center justify-center">
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </button>
                  </>
                )}

                {/* Bottom Profile Info */}
                <div className="absolute bottom-0 inset-x-0 z-20 p-5 text-white space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold badge-match">
                        ✦ {activeSwipeProfile.match}% Match
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold badge-verified flex items-center gap-1">
                        <BadgeCheck className="w-3 h-3" /> Verified
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenDetail(activeSwipeProfile.id);
                      }}
                      aria-label="View full profile"
                      className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md flex items-center justify-center transition"
                    >
                      <Info className="w-4 h-4 text-white" />
                    </button>
                  </div>

                  <div>
                    <h2 className="font-serif-brand text-2xl sm:text-3xl font-bold leading-tight">
                      {activeSwipeProfile.name}, {activeSwipeProfile.age}
                    </h2>
                    <div className="text-xs text-pink-100/90 mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-amber-300" />
                        {activeSwipeProfile.profession}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-300" />
                        {activeSwipeProfile.city}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-xs">
                      {activeSwipeProfile.religion}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-xs">
                      {activeSwipeProfile.height}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-xs">
                      {activeSwipeProfile.education}
                    </span>
                  </div>
                </div>
              </div>

              {/* Tinder Action Bar */}
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  title="Reset Skips"
                  onClick={() => {
                    setDeckIndex(0);
                    onResetSkips?.();
                  }}
                  className="w-12 h-12 rounded-full surface-card flex items-center justify-center text-amber-500 hover:scale-105 transition"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  title="Pass"
                  onClick={() => handlePass(activeSwipeProfile.id)}
                  className="w-14 h-14 rounded-full surface-card flex items-center justify-center text-rose-500 hover:scale-105 transition"
                >
                  <X className="w-7 h-7" />
                </button>
                {onToggleLike && (
                  <button
                    type="button"
                    title="Shortlist"
                    onClick={() => onToggleLike(activeSwipeProfile.id)}
                    className="w-12 h-12 rounded-full surface-card flex items-center justify-center text-pink-600 hover:scale-105 transition"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        activeSwipeProfile.liked ? 'fill-pink-600' : ''
                      }`}
                    />
                  </button>
                )}
                <button
                  type="button"
                  title={
                    activeSwipeProfile.status === 'accepted'
                      ? 'Open Chat'
                      : 'Send Interest'
                  }
                  onClick={() => handleLikeInterest(activeSwipeProfile)}
                  className="w-14 h-14 rounded-full btn-primary flex items-center justify-center shadow-lg hover:scale-105 transition"
                >
                  {activeSwipeProfile.status === 'accepted' ? (
                    <MessageCircle className="w-6 h-6" />
                  ) : (
                    <Send className="w-6 h-6" />
                  )}
                </button>
              </div>
              <div
                className="text-center text-[11px]"
                style={{ color: 'var(--text-muted)' }}
              >
                Profile {deckIndex + 1} of {displayList.length} · Tip: Use ← / → arrow keys
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {displayList.map((p) => (
            <div
              key={p.id}
              className="surface-card rounded-3xl p-5 flex flex-col gap-4"
            >
              <div
                className="flex items-center gap-4 cursor-pointer"
                onClick={() => onOpenDetail(p.id)}
              >
                <img
                  src={p.photo}
                  alt={p.name}
                  className="w-20 h-20 rounded-2xl object-cover object-top shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap gap-1.5 mb-1">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold badge-match">
                      {p.match}% Match
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold badge-verified">
                      Verified
                    </span>
                  </div>
                  <h2 className="font-serif-brand text-xl font-bold truncate">
                    {p.name}, {p.age}
                  </h2>
                  <div
                    className="text-xs truncate"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {p.profession} · {p.city}
                  </div>
                  <div
                    className="text-xs truncate"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {p.religion} · {p.height} · {p.education}
                  </div>
                </div>
                {onToggleLike && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLike(p.id);
                    }}
                    className="w-9 h-9 rounded-xl surface-subtle flex items-center justify-center shrink-0"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        p.liked ? 'fill-pink-600 text-pink-600' : ''
                      }`}
                    />
                  </button>
                )}
              </div>
              <div
                className="grid grid-cols-2 gap-3 pt-3 border-t"
                style={{ borderColor: 'var(--border-soft)' }}
              >
                <button
                  type="button"
                  onClick={() => onOpenDetail(p.id)}
                  className="py-2.5 rounded-xl btn-secondary text-xs sm:text-sm font-semibold"
                >
                  View Detail Page
                </button>
                {p.status === 'mutual' || mutualList.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => onOpenChat(p.id)}
                    className="py-2.5 rounded-xl btn-primary text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" /> Chat Now
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onSendInterest && onSendInterest(p.id)}
                    className="py-2.5 rounded-xl btn-primary text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5"
                  >
                    <Send className="w-4 h-4" /> Send Interest
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function LikedPage({
  profiles = [],
  shortlist = [],
  onOpenDetail,
  onToggleLike,
  onSendInterest,
  onOpenChat,
  onNavigate,
}) {
  const [filterText, setFilterText] = useState('');
  const rawLiked = shortlist.length ? shortlist : profiles.filter((p) => p.liked);
  const q = filterText.trim().toLowerCase();
  const likedList = q
    ? rawLiked.filter((p) =>
        `${p.name} ${p.city} ${p.profession} ${p.religion} ${p.community}`
          .toLowerCase()
          .includes(q)
      )
    : rawLiked;

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="surface-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-bold badge-verified inline-flex items-center gap-1.5">
            <Heart className="w-3.5 h-3.5 fill-current" /> Shortlisted Profiles
          </span>
          <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold mt-2">
            Liked Profiles ({rawLiked.length})
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Profiles you saved for family review and next steps.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {rawLiked.length > 0 && (
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter liked..."
                className="pl-9 pr-3.5 py-2 rounded-xl input-surface text-sm w-44 sm:w-52"
              />
            </div>
          )}
          <button
            type="button"
            onClick={() => onNavigate('matches')}
            className="px-4 py-2 rounded-xl btn-primary text-xs font-bold"
          >
            Browse Matches
          </button>
        </div>
      </div>

      {likedList.length ? (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {likedList.map((p) => (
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleLike(p.id);
                  }}
                  title="Remove from Liked"
                  className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-white/90 hover:bg-white flex items-center justify-center shadow-md transition"
                >
                  <Heart className="w-4 h-4 fill-pink-600 text-pink-600" />
                </button>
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
                <div>
                  <h2 className="font-serif-brand text-xl font-bold group-hover:text-pink-600 transition truncate">
                    {p.name}, {p.age}
                  </h2>
                  <div
                    className="text-xs font-medium mt-0.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {p.religion} · {p.community}
                  </div>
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
                      onToggleLike(p.id);
                    }}
                    className="px-3.5 py-2.5 rounded-xl btn-secondary text-xs font-semibold"
                  >
                    Remove
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (p.status === 'mutual' && onOpenChat) onOpenChat(p.id);
                      else if (onSendInterest) onSendInterest(p.id);
                      else onOpenDetail(p.id);
                    }}
                    className={`flex-1 py-2.5 rounded-xl ${
                      p.status !== 'none'
                        ? 'surface-subtle opacity-85'
                        : 'btn-primary'
                    } text-xs font-semibold flex items-center justify-center gap-1.5`}
                  >
                    {p.status === 'mutual' ? (
                      <>
                        <MessageCircle className="w-3.5 h-3.5" /> Chat Now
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
          ))}
        </div>
      ) : (
        <div className="surface-card rounded-3xl p-12 text-center space-y-3">
          <div
            className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center"
            style={{
              background: 'var(--brand-soft)',
              color: 'var(--brand-primary)',
            }}
          >
            <Heart className="w-7 h-7" />
          </div>
          <h2 className="font-serif-brand text-xl font-bold">
            {rawLiked.length ? 'No matching liked profiles' : 'No liked profiles yet'}
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
            {rawLiked.length
              ? 'Try clearing your search filter to see all saved profiles.'
              : 'Tap the heart icon on any profile to shortlist it for family review.'}
          </p>
          <button
            type="button"
            onClick={() =>
              rawLiked.length ? setFilterText('') : onNavigate('matches')
            }
            className="px-5 py-2.5 rounded-xl btn-primary text-xs font-bold"
          >
            {rawLiked.length ? 'Clear Filter' : 'Browse Matches'}
          </button>
        </div>
      )}
    </div>
  );
}

export function ChatPage({
  profiles = [],
  conversations = [],
  activeChatId,
  onSelectChat,
  onSendMessage,
  onOpenDetail,
}) {
  const [text, setText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const scrollRef = useRef(null);

  // Support both array of threads (from /chats API) and object map
  const threads = Array.isArray(conversations)
    ? conversations.map((c) => {
        const rawP = c.profile || c.partner || c.participant || {};
        const p = normalizeProfile({
          ...rawP,
          id: rawP.id || rawP._id || c.profileId || c.id || c._id,
        });
        const msgs = Array.isArray(c.messages) ? c.messages : [];
        return {
          id: p.id,
          profile: p,
          messages: msgs,
          lastMessage: c.lastMessage,
          unreadCount: c.unreadCount || 0,
        };
      })
    : Object.entries(conversations).map(([cid, msgs]) => {
        const found = profiles.find((p) => p.id === cid) || normalizeProfile({ id: cid });
        return { id: cid, profile: found, messages: msgs || [], unreadCount: 0 };
      });

  const filteredThreads = threads.filter((t) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      t.profile.name.toLowerCase().includes(q) ||
      (t.profile.city || '').toLowerCase().includes(q) ||
      (t.profile.profession || '').toLowerCase().includes(q)
    );
  });

  const activeThread =
    threads.find((t) => t.id === activeChatId) || threads[0] || null;
  const activeProfile = activeThread?.profile || null;
  const msgs = activeThread?.messages || [];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [msgs.length, activeChatId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || !activeProfile) return;
    onSendMessage(activeProfile.id, trimmed);
    setText('');
  };

  const icebreakers = [
    'Namaste! Thank you for connecting. Would love to introduce our families.',
    'Hello! Your profile resonated with us. When is a good time to talk?',
    'Namaste! Happy to connect and learn more about your interests and family.',
  ];

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="font-serif-brand text-3xl font-bold">Laventra Chat</h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Private, respectful conversations with your mutual matches
          </p>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full surface-subtle text-xs font-medium self-start sm:self-auto">
          <Lock className="w-3.5 h-3.5 text-emerald-500" />
          <span>End-to-End Protected Family Chat</span>
        </div>
      </div>

      {!threads.length ? (
        <div className="surface-card rounded-3xl p-12 text-center space-y-3">
          <div
            className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center"
            style={{ background: 'var(--brand-soft)', color: 'var(--brand-primary)' }}
          >
            <MessageCircle className="w-7 h-7" />
          </div>
          <h2 className="font-serif-brand text-xl font-bold">
            No active conversations yet
          </h2>
          <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
            Once both families accept an interest, your private chat thread appears here.
          </p>
        </div>
      ) : (
        <div className="surface-card rounded-3xl overflow-hidden grid lg:grid-cols-12 min-h-[600px] lg:h-[620px]">
          {/* Left Threads Pane */}
          <div
            className="lg:col-span-4 border-b lg:border-b-0 lg:border-r flex flex-col max-h-[280px] lg:max-h-none"
            style={{ borderColor: 'var(--border-soft)' }}
          >
            <div className="p-4 border-b space-y-3" style={{ borderColor: 'var(--border-soft)' }}>
              <div className="flex items-center justify-between">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Matches ({threads.length})
                </span>
              </div>
              <div className="relative">
                <Search
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }}
                />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl input-surface text-xs"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
              {filteredThreads.map((t) => {
                const cp = t.profile;
                const last =
                  t.messages[t.messages.length - 1] || t.lastMessage || null;
                const selected = activeProfile && activeProfile.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onSelectChat(t.id)}
                    className={`w-full text-left p-3 rounded-2xl flex items-center gap-3 transition border ${
                      selected
                        ? 'border-pink-500/50 shadow-xs'
                        : 'border-transparent hover:border-pink-500/20'
                    }`}
                    style={{
                      background: selected ? 'var(--brand-soft)' : 'transparent',
                    }}
                  >
                    <div className="relative shrink-0">
                      <img
                        src={cp.photo}
                        alt={cp.name}
                        className="w-12 h-12 rounded-full object-cover object-top"
                      />
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-sm truncate flex items-center gap-1">
                          {cp.name}
                          {cp.verified && (
                            <BadgeCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          )}
                        </span>
                        <span
                          className="text-[10px] shrink-0"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {last?.time || ''}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-0.5">
                        <span
                          className="text-xs truncate"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {last?.text || `${cp.profession || 'Match'} · ${cp.city || 'India'}`}
                        </span>
                        {t.unreadCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-pink-600 text-white text-[10px] font-bold shrink-0">
                            {t.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Active Chat Pane */}
          <div className="lg:col-span-8 flex flex-col min-h-[420px] lg:h-full">
            {activeProfile && (
              <>
                <div
                  className="px-5 py-3.5 border-b flex items-center justify-between gap-3"
                  style={{ borderColor: 'var(--border-soft)' }}
                >
                  <button
                    type="button"
                    onClick={() => onOpenDetail(activeProfile.id)}
                    className="flex items-center gap-3 text-left min-w-0"
                  >
                    <div className="relative shrink-0">
                      <img
                        src={activeProfile.photo}
                        alt={activeProfile.name}
                        className="w-11 h-11 rounded-full object-cover object-top"
                      />
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-sm sm:text-base truncate flex items-center gap-1.5">
                        <span>
                          {activeProfile.name}
                          {activeProfile.age ? `, ${activeProfile.age}` : ''}
                        </span>
                        {activeProfile.verified && (
                          <BadgeCheck className="w-4 h-4 text-amber-500 shrink-0" />
                        )}
                      </div>
                      <div
                        className="text-xs truncate"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {activeProfile.profession || 'Verified Member'} ·{' '}
                        {activeProfile.city || 'India'}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenDetail(activeProfile.id)}
                    className="px-3.5 py-2 rounded-xl btn-secondary text-xs font-semibold shrink-0"
                  >
                    View Full Profile
                  </button>
                </div>

                <div
                  ref={scrollRef}
                  className="flex-1 overflow-y-auto p-5 space-y-3"
                  style={{ background: 'var(--bg-page)' }}
                >
                  <div className="flex justify-center pb-2">
                    <span
                      className="px-3 py-1 rounded-full surface-subtle text-[11px] font-medium"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Mutual Match · Family-First Respectful Chat
                    </span>
                  </div>

                  {msgs.length === 0 ? (
                    <div className="py-10 text-center space-y-4 max-w-md mx-auto">
                      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                        Start the conversation warmly with {activeProfile.name}. Tap a quick
                        greeting below or write your own message:
                      </p>
                      <div className="flex flex-col gap-2">
                        {icebreakers.map((line, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => onSendMessage(activeProfile.id, line)}
                            className="p-3 rounded-2xl surface-card text-xs text-left hover:border-pink-500/50 transition"
                          >
                            “{line}”
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    msgs.map((m, idx) => {
                      const isMe = m.from === 'me' || m.isMine;
                      return (
                        <div
                          key={m.id || m._id || idx}
                          className={`flex ${
                            isMe ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <div
                            className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm shadow-xs ${
                              isMe
                                ? 'btn-primary rounded-br-sm'
                                : 'surface-card rounded-bl-sm'
                            }`}
                          >
                            <div className="leading-relaxed">{m.text}</div>
                            <div className="text-[10px] mt-1 flex items-center justify-end gap-1 opacity-75">
                              <span>{m.time || ''}</span>
                              {isMe && <CheckCheck className="w-3 h-3" />}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="p-3.5 border-t flex items-center gap-2.5"
                  style={{ borderColor: 'var(--border-soft)' }}
                >
                  <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={`Write a respectful message to ${activeProfile.name}...`}
                    autoComplete="off"
                    className="flex-1 px-4 py-3 rounded-2xl input-surface text-sm"
                  />
                  <button
                    type="submit"
                    disabled={!text.trim()}
                    className="px-5 h-11 rounded-2xl btn-primary flex items-center justify-center gap-2 text-xs font-bold shrink-0 disabled:opacity-50"
                  >
                    <span>Send</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const EMPTY_FORM = {
  name: '',
  age: '',
  city: '',
  height: '',
  religion: '',
  community: '',
  phone: '',
  profession: '',
  education: '',
  income: '',
  familyType: '',
  diet: '',
  hobbies: '',
  about: '',
};

export function ProfilePage({
  user,
  isAuthenticated,
  onSaveUser,
  onUploadPhoto,
  onVerifyProfile,
  isUploadingPhoto,
  isVerifying,
}) {
  const [form, setForm] = useState({ ...EMPTY_FORM, ...(user || {}) });

  useEffect(() => {
    if (user) {
      setForm((prev) => ({ ...prev, ...user }));
    }
  }, [user]);

  if (!isAuthenticated) {
    return (
      <div className="max-w-lg mx-auto my-12 surface-card rounded-3xl p-8 text-center space-y-4 animate-fade-up">
        <h1 className="font-serif-brand text-2xl font-bold">
          Login Required
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Please sign in via OTP to view and edit your matrimonial profile.
        </p>
      </div>
    );
  }

  const displayName = user?.name || form.name || 'New Member';
  const displayAge = user?.age || form.age || '';
  const photoUrl =
    user?.photo ||
    (Array.isArray(user?.photos) && user.photos[0]
      ? typeof user.photos[0] === 'string'
        ? user.photos[0]
        : user.photos[0]?.url
      : null) ||
    user?.avatar ||
    null;

  const initials =
    displayName
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'UM';

  const completionFields = [
    'name',
    'age',
    'city',
    'height',
    'religion',
    'community',
    'phone',
    'profession',
    'education',
    'income',
    'familyType',
    'diet',
    'hobbies',
    'about',
  ];
  const filledCount = completionFields.filter((k) =>
    String(form[k] ?? '').trim()
  ).length;
  const completionPct = Math.round((filledCount / completionFields.length) * 100);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'age' ? (value === '' ? '' : Number(value)) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveUser(form);
  };

  return (
    <div className="space-y-6 animate-fade-up max-w-5xl mx-auto">
      {/* Full Profile Header Card */}
      <div className="surface-card rounded-3xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-center gap-4 sm:gap-5">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={displayName}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top shrink-0 border"
                style={{ borderColor: 'var(--border-soft)' }}
              />
            ) : (
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl brand-gradient text-white font-serif-brand text-2xl sm:text-3xl font-bold flex items-center justify-center shrink-0">
                {initials}
              </div>
            )}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold">
                  {displayName}
                  {displayAge ? `, ${displayAge}` : ''}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full badge-verified text-[11px] font-semibold">
                  {user?.verified ? 'ID Verified' : 'Verified Member'}
                </span>
              </div>
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {form.profession || 'Add your profession'} ·{' '}
                {form.city || 'India'}
                {form.height ? ` · ${form.height}` : ''}
              </div>
              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                {form.religion && (
                  <span className="px-2.5 py-1 rounded-full surface-subtle font-medium">
                    {form.religion}
                    {form.community ? ` · ${form.community}` : ''}
                  </span>
                )}
                {form.education && (
                  <span className="px-2.5 py-1 rounded-full surface-subtle font-medium">
                    {form.education}
                  </span>
                )}
                {form.income && (
                  <span className="px-2.5 py-1 rounded-full surface-subtle font-medium">
                    {form.income}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
            <div className="text-left md:text-right">
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Active Membership
              </div>
              <div
                className="font-serif-brand text-xl font-bold"
                style={{ color: 'var(--brand-primary)' }}
              >
                {user?.plan || 'Free'} Plan
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {onUploadPhoto && (
                <label className="px-3.5 py-2 rounded-xl btn-secondary text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isUploadingPhoto ? 'Uploading...' : 'Upload Photo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={isUploadingPhoto}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) onUploadPhoto(file);
                      e.target.value = '';
                    }}
                  />
                </label>
              )}
              {onVerifyProfile && (
                <button
                  type="button"
                  disabled={isVerifying}
                  onClick={onVerifyProfile}
                  className="px-3.5 py-2 rounded-xl btn-secondary text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{isVerifying ? 'Submitting...' : 'Verify Profile'}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Profile Completion Bar */}
        <div className="pt-2 border-t space-y-1.5" style={{ borderColor: 'var(--border-soft)' }}>
          <div className="flex items-center justify-between text-xs font-semibold">
            <span style={{ color: 'var(--text-muted)' }}>
              Profile Completeness
            </span>
            <span style={{ color: 'var(--brand-primary)' }}>
              {completionPct}% Complete
            </span>
          </div>
          <div
            className="h-2 rounded-full overflow-hidden"
            style={{ background: 'var(--bg-subtle)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${completionPct}%`,
                background: 'var(--brand-primary)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Full Single-Page Matrimonial Bio-Data Form (All Details Visible) */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Section 1: Basic Details */}
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--brand-soft)', color: 'var(--brand-primary)' }}
              >
                <User className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif-brand text-lg font-bold">
                  Basic Details
                </h2>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Personal &amp; location information
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold block mb-1">
                  Full Name
                </label>
                <input
                  name="name"
                  value={form.name || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Age</label>
                <input
                  name="age"
                  type="number"
                  value={form.age || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Height</label>
                <input
                  name="height"
                  value={form.height || ''}
                  onChange={handleChange}
                  placeholder="e.g. 5'8&quot;"
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold block mb-1">City</label>
                <input
                  name="city"
                  value={form.city || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Cultural & Contact */}
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--brand-soft)', color: 'var(--brand-primary)' }}
              >
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif-brand text-lg font-bold">
                  Cultural &amp; Contact
                </h2>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Community background &amp; phone
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold block mb-1">
                  Religion
                </label>
                <input
                  name="religion"
                  value={form.religion || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">
                  Community
                </label>
                <input
                  name="community"
                  value={form.community || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold block mb-1">
                  Verified Mobile Number
                </label>
                <input
                  name="phone"
                  value={form.phone || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Education & Career */}
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--brand-soft)', color: 'var(--brand-primary)' }}
              >
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif-brand text-lg font-bold">
                  Education &amp; Career
                </h2>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Qualifications &amp; work details
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold block mb-1">
                  Profession
                </label>
                <input
                  name="profession"
                  value={form.profession || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">
                  Annual Income
                </label>
                <input
                  name="income"
                  value={form.income || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold block mb-1">
                  Education
                </label>
                <input
                  name="education"
                  value={form.education || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Family & Lifestyle */}
          <div className="surface-card rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'var(--brand-soft)', color: 'var(--brand-primary)' }}
              >
                <Users className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-serif-brand text-lg font-bold">
                  Family &amp; Lifestyle
                </h2>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Family values, diet &amp; interests
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold block mb-1">
                  Family Type &amp; Status
                </label>
                <input
                  name="familyType"
                  value={form.familyType || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Diet</label>
                <input
                  name="diet"
                  value={form.diet || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold block mb-1">
                  Hobbies
                </label>
                <input
                  name="hobbies"
                  value={form.hobbies || ''}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* About Me Full-Width Section + Save Button */}
        <div className="surface-card rounded-3xl p-6 space-y-4">
          <div>
            <label className="text-xs font-semibold block mb-1.5">
              About Me &amp; Partner Expectations
            </label>
            <textarea
              name="about"
              rows={4}
              value={form.about || ''}
              onChange={handleChange}
              placeholder="Share about yourself, your family values, and what you look for in a life partner..."
              className="w-full px-4 py-3 rounded-xl input-surface text-sm"
            />
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-7 py-3 rounded-2xl btn-primary text-sm font-bold"
            >
              Save Profile Changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export function LoggedOutPage({ onOpenOtpModal, onBackHome }) {
  return (
    <div className="max-w-lg mx-auto my-12 surface-card rounded-3xl p-8 text-center space-y-5 animate-fade-up">
      <div className="w-16 h-16 rounded-2xl brand-gradient text-amber-300 flex items-center justify-center mx-auto">
        <LogOut className="w-7 h-7" />
      </div>
      <h1 className="font-serif-brand text-3xl font-bold">
        You have been logged out
      </h1>
      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
        Thank you for using Laventra. Sign back in anytime with your mobile OTP
        to continue your matchmaking journey.
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={onOpenOtpModal}
          className="px-6 py-3 rounded-2xl btn-primary text-sm font-bold"
        >
          Login Again via OTP
        </button>
        <button
          type="button"
          onClick={onBackHome}
          className="px-6 py-3 rounded-2xl btn-secondary text-sm font-semibold"
        >
          Back to Website
        </button>
      </div>
    </div>
  );
}
