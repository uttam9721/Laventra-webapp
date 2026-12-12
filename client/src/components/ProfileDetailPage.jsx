import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useProfileDetailQuery } from '../hooks/useLaventraData';
import {
  ArrowLeft,
  BadgeCheck,
  MapPin,
  Briefcase,
  GraduationCap,
  Heart,
  MessageCircle,
  Check,
  Send,
  UserCheck,
  Users,
  Coffee,
  Ruler,
  Languages,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export default function ProfileDetailPage({
  allProfiles = [],
  previousPage,
  onBack,
  onToggleLike,
  onSendInterest,
  onOpenChat,
  onOpenDetail,
}) {
  const { id } = useParams();
  const { data: fetchedProfile, isLoading } = useProfileDetailQuery(id);
  const [photoIdx, setPhotoIdx] = useState(0);

  const p =
    fetchedProfile ||
    allProfiles.find((x) => x.id === id) ||
    allProfiles[0];

  if (!p) {
    return (
      <div className="space-y-6 animate-fade-up">
        {isLoading ? (
          <div className="surface-card rounded-[32px] overflow-hidden grid lg:grid-cols-12 animate-pulse">
            <div className="lg:col-span-5 h-80 lg:h-[440px] bg-pink-500/15" />
            <div className="lg:col-span-7 p-8 space-y-4">
              <div className="h-4 w-32 rounded bg-pink-500/15" />
              <div className="h-9 w-64 rounded-xl bg-pink-500/15" />
              <div className="h-20 w-full rounded-2xl bg-pink-500/10" />
              <div className="h-12 w-full rounded-2xl bg-pink-500/15" />
            </div>
          </div>
        ) : (
          <div className="surface-card rounded-3xl p-10 text-center space-y-3">
            <h2 className="font-serif-brand text-xl font-bold">
              Profile not found
            </h2>
            <button
              type="button"
              onClick={onBack}
              className="px-5 py-2 rounded-xl btn-secondary text-xs font-semibold"
            >
              Go Back
            </button>
          </div>
        )}
      </div>
    );
  }

  const gallery =
    Array.isArray(p.photos) && p.photos.length > 0
      ? p.photos
          .map((item) => (typeof item === 'string' ? item : item?.url))
          .filter(Boolean)
      : [p.photo];
  const activePhoto = gallery[photoIdx] || p.photo;

  const similar = allProfiles.filter((x) => x.id !== p.id).slice(0, 3);
  const backLabel =
    previousPage === 'home'
      ? 'Home'
      : (previousPage || 'matches').charAt(0).toUpperCase() +
        (previousPage || 'matches').slice(1);
  const firstName = (p.name || 'Member').split(' ')[0];
  const hobbyList = String(p.hobbies || '')
    .split(',')
    .map((h) => h.trim())
    .filter(Boolean);

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Back Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl btn-secondary text-xs sm:text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Back to {backLabel}
        </button>
        <div
          className="flex items-center gap-2 text-xs"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="px-3 py-1 rounded-full badge-verified font-semibold flex items-center gap-1">
            <BadgeCheck className="w-3.5 h-3.5" /> ID Verified
          </span>
          <span className="px-3 py-1 rounded-full surface-subtle font-medium text-emerald-500">
            {p.online ? '● Online now' : p.lastActive}
          </span>
        </div>
      </div>

      {/* Top Split Hero Card */}
      <div className="surface-card rounded-[32px] overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-5 relative aspect-[4/5] lg:aspect-auto lg:min-h-[460px] max-h-[540px] bg-black/5 group select-none">
          <img
            src={activePhoto}
            alt={p.name}
            className="w-full h-full object-cover object-top transition-opacity duration-200"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25 pointer-events-none" />

          {/* Tinder-style top segmented story bars */}
          {gallery.length > 1 && (
            <div className="absolute top-3 left-3 right-3 z-20 flex gap-1.5">
              {gallery.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPhotoIdx(idx)}
                  aria-label={`Photo ${idx + 1}`}
                  className="flex-1 h-1.5 rounded-full overflow-hidden bg-white/30"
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

          {/* Left / Right tap zones */}
          {gallery.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  setPhotoIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                }
                className="absolute inset-y-0 left-0 w-1/3 z-10 flex items-center justify-start pl-3 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-xs">
                  <ChevronLeft className="w-5 h-5" />
                </span>
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => setPhotoIdx((prev) => (prev + 1) % gallery.length)}
                className="absolute inset-y-0 right-0 w-1/3 z-10 flex items-center justify-end pr-3 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <span className="w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-xs">
                  <ChevronRight className="w-5 h-5" />
                </span>
              </button>
            </>
          )}

          <span className="absolute bottom-4 left-4 z-20 px-3.5 py-1.5 rounded-full text-xs font-bold badge-match">
            ✦ {p.match}% Compatibility Match
          </span>

          {gallery.length > 1 && (
            <div className="absolute bottom-4 right-4 z-20 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-[11px] font-semibold">
              {photoIdx + 1} / {gallery.length}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <div
                className="text-xs font-bold uppercase tracking-wider mb-1.5"
                style={{ color: 'var(--brand-primary)' }}
              >
                {p.profileFor} · {p.religion} ({p.community})
              </div>
              <h1 className="font-serif-brand text-3xl sm:text-4xl font-bold">
                {p.name}, {p.age}
              </h1>
              <div
                className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-sm"
                style={{ color: 'var(--text-muted)' }}
              >
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-pink-600" /> {p.city}
                  {p.state ? `, ${p.state}` : ''}
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-pink-600" /> {p.profession}
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-pink-600" />{' '}
                  {p.education}
                </span>
              </div>
            </div>

            {/* Quick Matrimonial Highlights */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="surface-subtle rounded-2xl p-3">
                <div
                  className="text-[11px] flex items-center gap-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Ruler className="w-3.5 h-3.5 text-pink-600" /> Height
                </div>
                <div className="font-bold text-sm mt-0.5">{p.height}</div>
              </div>
              <div className="surface-subtle rounded-2xl p-3">
                <div
                  className="text-[11px] flex items-center gap-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Languages className="w-3.5 h-3.5 text-pink-600" /> Tongue
                </div>
                <div className="font-bold text-sm mt-0.5 truncate">
                  {p.motherTongue}
                </div>
              </div>
              <div className="surface-subtle rounded-2xl p-3">
                <div
                  className="text-[11px] flex items-center gap-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <IndianRupee className="w-3.5 h-3.5 text-pink-600" /> Income
                </div>
                <div className="font-bold text-sm mt-0.5 truncate">
                  {p.income}
                </div>
              </div>
            </div>

            {/* Compatibility Meter */}
            <div className="surface-subtle rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>Family &amp; Lifestyle Compatibility</span>
                <span style={{ color: 'var(--brand-primary)' }}>
                  {p.match}% Match
                </span>
              </div>
              <div className="h-2 rounded-full bg-black/10 overflow-hidden">
                <div
                  className="h-full rounded-full brand-gradient"
                  style={{ width: `${p.match}%` }}
                />
              </div>
            </div>

            <div>
              <h2
                className="text-xs font-bold uppercase tracking-wider mb-1.5"
                style={{ color: 'var(--text-muted)' }}
              >
                About {firstName}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed">{p.bio}</p>
            </div>
          </div>

          {/* Action Row */}
          <div
            className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-4 border-t"
            style={{ borderColor: 'var(--border-soft)' }}
          >
            <button
              type="button"
              onClick={() => onToggleLike(p.id)}
              className="py-3.5 px-6 rounded-2xl btn-secondary text-sm font-bold flex items-center justify-center gap-2"
            >
              <Heart
                className={`w-4 h-4 ${
                  p.liked ? 'fill-pink-600 text-pink-600' : ''
                }`}
              />
              {p.liked ? 'Liked' : 'Like Profile'}
            </button>
            {p.status === 'mutual' ? (
              <button
                type="button"
                onClick={() => onOpenChat(p.id)}
                className="flex-1 py-3.5 px-5 rounded-2xl btn-primary text-sm font-bold flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Message in Chat
              </button>
            ) : p.status === 'sent' ? (
              <button
                type="button"
                disabled
                className="flex-1 py-3.5 px-5 rounded-2xl surface-subtle text-sm font-bold opacity-75 cursor-default flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" /> Interest Sent
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSendInterest(p.id)}
                className="flex-1 py-3.5 px-5 rounded-2xl btn-primary text-sm font-bold flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Send Interest
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 4 Matrimonial Bio-Data Sections */}
      <div className="grid md:grid-cols-2 gap-5">
        <div className="surface-card rounded-3xl p-6 space-y-4">
          <h3 className="font-serif-brand text-xl font-bold flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: 'var(--brand-soft)',
                color: 'var(--brand-primary)',
              }}
            >
              <UserCheck className="w-4 h-4" />
            </span>
            Basic &amp; Cultural Details
          </h3>
          <dl className="space-y-2.5 text-sm">
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Height</dt>
              <dd className="font-semibold">{p.height}</dd>
            </div>
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Marital Status</dt>
              <dd className="font-semibold">{p.maritalStatus}</dd>
            </div>
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>
                Religion &amp; Community
              </dt>
              <dd className="font-semibold">
                {p.religion} · {p.community}
              </dd>
            </div>
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Mother Tongue</dt>
              <dd className="font-semibold">{p.motherTongue}</dd>
            </div>
            <div className="flex justify-between py-1.5">
              <dt style={{ color: 'var(--text-muted)' }}>Manglik</dt>
              <dd className="font-semibold">{p.manglik}</dd>
            </div>
          </dl>
        </div>

        <div className="surface-card rounded-3xl p-6 space-y-4">
          <h3 className="font-serif-brand text-xl font-bold flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: 'var(--brand-soft)',
                color: 'var(--brand-primary)',
              }}
            >
              <Briefcase className="w-4 h-4" />
            </span>
            Education &amp; Career
          </h3>
          <dl className="space-y-2.5 text-sm">
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Profession</dt>
              <dd className="font-semibold">{p.profession}</dd>
            </div>
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Organization</dt>
              <dd className="font-semibold">{p.org}</dd>
            </div>
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>
                Highest Qualification
              </dt>
              <dd className="font-semibold">{p.education}</dd>
            </div>
            <div className="flex justify-between py-1.5">
              <dt style={{ color: 'var(--text-muted)' }}>Annual Income</dt>
              <dd className="font-semibold">{p.income}</dd>
            </div>
          </dl>
        </div>

        <div className="surface-card rounded-3xl p-6 space-y-4">
          <h3 className="font-serif-brand text-xl font-bold flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: 'var(--brand-soft)',
                color: 'var(--brand-primary)',
              }}
            >
              <Users className="w-4 h-4" />
            </span>
            Family Background
          </h3>
          <dl className="space-y-2.5 text-sm">
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Family Type</dt>
              <dd className="font-semibold">{p.familyType}</dd>
            </div>
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Family Status</dt>
              <dd className="font-semibold">{p.familyStatus}</dd>
            </div>
            <div className="flex justify-between py-1.5">
              <dt style={{ color: 'var(--text-muted)' }}>Siblings</dt>
              <dd className="font-semibold">{p.siblings}</dd>
            </div>
          </dl>
        </div>

        <div className="surface-card rounded-3xl p-6 space-y-4">
          <h3 className="font-serif-brand text-xl font-bold flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: 'var(--brand-soft)',
                color: 'var(--brand-primary)',
              }}
            >
              <Coffee className="w-4 h-4" />
            </span>
            Lifestyle &amp; Hobbies
          </h3>
          <dl className="space-y-2.5 text-sm">
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Diet</dt>
              <dd className="font-semibold">{p.diet}</dd>
            </div>
            <div
              className="flex justify-between py-1.5 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>
                Smoking / Drinking
              </dt>
              <dd className="font-semibold">
                {p.smoking} / {p.drinking}
              </dd>
            </div>
            <div className="pt-1.5 space-y-2">
              <dt style={{ color: 'var(--text-muted)' }}>Hobbies</dt>
              <dd className="flex flex-wrap gap-1.5">
                {hobbyList.map((hobby) => (
                  <span
                    key={hobby}
                    className="px-2.5 py-1 rounded-full surface-subtle text-xs font-semibold"
                  >
                    {hobby}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Similar Profiles */}
      {similar.length > 0 && (
        <div className="space-y-4 pt-2">
          <h3 className="font-serif-brand text-2xl font-bold">
            More Verified Profiles You May Like
          </h3>
          <div className="grid sm:grid-cols-3 gap-5">
            {similar.map((sp) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => {
                  setPhotoIdx(0);
                  onOpenDetail(sp.id);
                }}
                className="surface-card rounded-3xl overflow-hidden text-left group hover:-translate-y-1 transition"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={sp.photo}
                    alt={sp.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-semibold badge-verified flex items-center gap-1">
                    <BadgeCheck className="w-3 h-3" /> Verified
                  </span>
                  <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold badge-match">
                    ✦ {sp.match}% Match
                  </span>
                </div>
                <div className="p-4">
                  <div className="font-serif-brand font-bold text-lg group-hover:text-pink-600 transition truncate">
                    {sp.name}, {sp.age}
                  </div>
                  <div
                    className="text-xs mt-0.5 truncate"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {sp.profession} · {sp.city}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
