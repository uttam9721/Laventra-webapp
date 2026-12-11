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
} from 'lucide-react';

export default function ProfileDetailPage({
  allProfiles,
  previousPage,
  onBack,
  onToggleLike,
  onSendInterest,
  onOpenChat,
  onOpenDetail,
}) {
  const { id } = useParams();
  const { data: fetchedProfile } = useProfileDetailQuery(id);
  const p =
    fetchedProfile ||
    allProfiles.find((x) => x.id === id) ||
    allProfiles[0];

  if (!p) {
    return (
      <div className="surface-card rounded-3xl p-10 text-center space-y-3">
        <h2 className="font-serif-brand text-xl font-bold">
          Loading profile details...
        </h2>
        <button
          type="button"
          onClick={onBack}
          className="px-5 py-2 rounded-xl btn-secondary text-xs font-semibold"
        >
          Go Back
        </button>
      </div>
    );
  }
  const similar = allProfiles.filter((x) => x.id !== p.id).slice(0, 3);
  const backLabel =
    previousPage === 'home'
      ? 'Browse Profiles'
      : previousPage.charAt(0).toUpperCase() + previousPage.slice(1);

  return (
    <div className="space-y-8 animate-fade-up">
      {/* Back Bar */}
      <div className="flex items-center justify-between gap-3">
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
          <span className="px-2.5 py-1 rounded-full badge-verified font-semibold flex items-center gap-1">
            <BadgeCheck className="w-3.5 h-3.5" /> ID Verified
          </span>
          <span className="px-2.5 py-1 rounded-full surface-subtle font-medium text-emerald-500">
            {p.lastActive}
          </span>
        </div>
      </div>

      {/* Top Split Hero Card */}
      <div className="surface-card rounded-[32px] overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[420px]">
          <img
            src={p.photo}
            alt={p.name}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-bold badge-match">
            ✦ {p.match}% Compatibility Match
          </span>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-wider mb-1"
                style={{ color: 'var(--brand-primary)' }}
              >
                {p.profileFor} · {p.religion} ({p.community})
              </div>
              <h1 className="font-serif-brand text-3xl sm:text-4xl font-bold">
                {p.name}, {p.age}
              </h1>
              <div
                className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm"
                style={{ color: 'var(--text-muted)' }}
              >
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-pink-600" /> {p.city},{' '}
                  {p.state}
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
                About {p.name.split(' ')[0]}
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
        <div className="surface-card rounded-3xl p-6 space-y-3">
          <h3 className="font-serif-brand text-xl font-bold flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-pink-600" /> Basic &amp; Cultural
            Details
          </h3>
          <dl className="space-y-2.5 text-sm">
            <div
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Height</dt>
              <dd className="font-semibold">{p.height}</dd>
            </div>
            <div
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Marital Status</dt>
              <dd className="font-semibold">{p.maritalStatus}</dd>
            </div>
            <div
              className="flex justify-between py-1 border-b"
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
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Mother Tongue</dt>
              <dd className="font-semibold">{p.motherTongue}</dd>
            </div>
            <div className="flex justify-between py-1">
              <dt style={{ color: 'var(--text-muted)' }}>Manglik</dt>
              <dd className="font-semibold">{p.manglik}</dd>
            </div>
          </dl>
        </div>

        <div className="surface-card rounded-3xl p-6 space-y-3">
          <h3 className="font-serif-brand text-xl font-bold flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-pink-600" /> Education &amp;
            Career
          </h3>
          <dl className="space-y-2.5 text-sm">
            <div
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Profession</dt>
              <dd className="font-semibold">{p.profession}</dd>
            </div>
            <div
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Organization</dt>
              <dd className="font-semibold">{p.org}</dd>
            </div>
            <div
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>
                Highest Qualification
              </dt>
              <dd className="font-semibold">{p.education}</dd>
            </div>
            <div className="flex justify-between py-1">
              <dt style={{ color: 'var(--text-muted)' }}>Annual Income</dt>
              <dd className="font-semibold">{p.income}</dd>
            </div>
          </dl>
        </div>

        <div className="surface-card rounded-3xl p-6 space-y-3">
          <h3 className="font-serif-brand text-xl font-bold flex items-center gap-2">
            <Users className="w-5 h-5 text-pink-600" /> Family Background
          </h3>
          <dl className="space-y-2.5 text-sm">
            <div
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Family Type</dt>
              <dd className="font-semibold">{p.familyType}</dd>
            </div>
            <div
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Family Status</dt>
              <dd className="font-semibold">{p.familyStatus}</dd>
            </div>
            <div className="flex justify-between py-1">
              <dt style={{ color: 'var(--text-muted)' }}>Siblings</dt>
              <dd className="font-semibold">{p.siblings}</dd>
            </div>
          </dl>
        </div>

        <div className="surface-card rounded-3xl p-6 space-y-3">
          <h3 className="font-serif-brand text-xl font-bold flex items-center gap-2">
            <Coffee className="w-5 h-5 text-pink-600" /> Lifestyle &amp; Hobbies
          </h3>
          <dl className="space-y-2.5 text-sm">
            <div
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>Diet</dt>
              <dd className="font-semibold">{p.diet}</dd>
            </div>
            <div
              className="flex justify-between py-1 border-b"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-muted)' }}>
                Smoking / Drinking
              </dt>
              <dd className="font-semibold">
                {p.smoking} / {p.drinking}
              </dd>
            </div>
            <div className="flex justify-between py-1 gap-4">
              <dt style={{ color: 'var(--text-muted)' }}>Hobbies</dt>
              <dd className="font-semibold text-right">{p.hobbies}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Similar Profiles */}
      <div className="space-y-4 pt-2">
        <h3 className="font-serif-brand text-2xl font-bold">
          More Verified Profiles You May Like
        </h3>
        <div className="grid sm:grid-cols-3 gap-5">
          {similar.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => onOpenDetail(sp.id)}
              className="surface-card rounded-3xl overflow-hidden text-left group hover:-translate-y-0.5 transition"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={sp.photo}
                  alt={sp.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold badge-match">
                  {sp.match}% Match
                </span>
              </div>
              <div className="p-4">
                <div className="font-serif-brand font-bold text-lg">
                  {sp.name}, {sp.age}
                </div>
                <div
                  className="text-xs mt-0.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {sp.profession} · {sp.city}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
