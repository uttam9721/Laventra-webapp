import { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, LogOut } from 'lucide-react';

export function MatchesPage({ profiles, onOpenDetail, onOpenChat }) {
  const mutuals = profiles.filter((p) => p.status === 'mutual');

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-serif-brand text-3xl font-bold">Mutual Matches</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          {mutuals.length} mutual matches — click any card to view full details
          or start chatting
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-5">
        {mutuals.map((p) => (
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
              <button
                type="button"
                onClick={() => onOpenChat(p.id)}
                className="py-2.5 rounded-xl btn-primary text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" /> Chat Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LikedPage({
  profiles,
  onOpenDetail,
  onToggleLike,
  onNavigate,
}) {
  const likedList = profiles.filter((p) => p.liked);

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-serif-brand text-3xl font-bold">Liked Profiles</h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          {likedList.length} profiles saved for family review
        </p>
      </div>

      {likedList.length ? (
        <div className="grid md:grid-cols-2 gap-5">
          {likedList.map((p) => (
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
                  <div className="flex gap-1.5 mb-1">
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
                </div>
              </div>
              <div
                className="flex gap-2.5 pt-3 border-t"
                style={{ borderColor: 'var(--border-soft)' }}
              >
                <button
                  type="button"
                  onClick={() => onToggleLike(p.id)}
                  className="px-4 py-2.5 rounded-xl btn-secondary text-xs font-semibold"
                >
                  Remove
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDetail(p.id)}
                  className="flex-1 py-2.5 rounded-xl btn-primary text-xs font-semibold"
                >
                  Open Detail Page
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="surface-card rounded-3xl p-10 text-center space-y-3">
          <h2 className="font-serif-brand text-xl font-bold">
            No liked profiles yet
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Tap the heart icon on any profile to save it here.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="px-5 py-2.5 rounded-xl btn-primary text-xs font-bold"
          >
            Browse Profiles
          </button>
        </div>
      )}
    </div>
  );
}

export function ChatPage({
  profiles,
  conversations,
  activeChatId,
  onSelectChat,
  onSendMessage,
  onOpenDetail,
}) {
  const [text, setText] = useState('');
  const scrollRef = useRef(null);

  const chatIds = Object.keys(conversations);
  const activeProfile =
    profiles.find((p) => p.id === activeChatId) ||
    profiles.find((p) => chatIds.includes(p.id));
  const msgs = activeProfile ? conversations[activeProfile.id] || [] : [];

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

  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <h1 className="font-serif-brand text-3xl font-bold">Laventra Chat</h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
          Private conversations with your mutual matches
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-4 surface-card rounded-3xl p-4 space-y-2">
          <div
            className="text-xs font-bold uppercase tracking-wider px-2 pb-1"
            style={{ color: 'var(--text-muted)' }}
          >
            Conversations ({chatIds.length})
          </div>
          {chatIds.map((cid) => {
            const cp = profiles.find((x) => x.id === cid);
            if (!cp) return null;
            const list = conversations[cid] || [];
            const last = list[list.length - 1];
            const selected = activeProfile && activeProfile.id === cid;
            return (
              <button
                key={cid}
                type="button"
                onClick={() => onSelectChat(cid)}
                className={`w-full text-left p-3 rounded-2xl flex items-center gap-3 transition ${
                  selected ? 'ring-2 ring-pink-600' : ''
                }`}
                style={{ background: 'var(--bg-subtle)' }}
              >
                <img
                  src={cp.photo}
                  alt={cp.name}
                  className="w-11 h-11 rounded-full object-cover object-top shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between gap-2">
                    <span className="font-bold text-sm truncate">
                      {cp.name}
                    </span>
                    <span
                      className="text-[10px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {last ? last.time : ''}
                    </span>
                  </div>
                  <div
                    className="text-xs truncate mt-0.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {last ? last.text : ''}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 surface-card rounded-3xl overflow-hidden flex flex-col h-[520px]">
          {activeProfile && (
            <>
              <div
                className="px-5 py-3.5 border-b flex items-center justify-between"
                style={{ borderColor: 'var(--border-soft)' }}
              >
                <button
                  type="button"
                  onClick={() => onOpenDetail(activeProfile.id)}
                  className="flex items-center gap-3 text-left"
                >
                  <img
                    src={activeProfile.photo}
                    alt={activeProfile.name}
                    className="w-10 h-10 rounded-full object-cover object-top"
                  />
                  <div>
                    <div className="font-bold text-sm">
                      {activeProfile.name}
                    </div>
                    <div className="text-xs text-emerald-500">
                      Online · Click to view Detail Page
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenDetail(activeProfile.id)}
                  className="px-3 py-1.5 rounded-xl btn-secondary text-xs font-semibold"
                >
                  View Profile
                </button>
              </div>

              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-5 space-y-3"
              >
                {msgs.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex ${
                      m.from === 'me' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm ${
                        m.from === 'me'
                          ? 'btn-primary rounded-br-sm'
                          : 'surface-subtle rounded-bl-sm'
                      }`}
                    >
                      <div>{m.text}</div>
                      <div className="text-[10px] mt-1 text-right opacity-75">
                        {m.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-3.5 border-t flex gap-2.5"
                style={{ borderColor: 'var(--border-soft)' }}
              >
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Sandesh likhein..."
                  autoComplete="off"
                  className="flex-1 px-4 py-2.5 rounded-2xl input-surface text-sm"
                />
                <button
                  type="submit"
                  className="w-11 h-11 rounded-2xl btn-primary flex items-center justify-center shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const PROFILE_STEPS = [
  { id: 1, title: 'Basic Details' },
  { id: 2, title: 'Cultural & Contact' },
  { id: 3, title: 'Education & Career' },
  { id: 4, title: 'Family & About' },
];

export function ProfilePage({ user, isAuthenticated, onSaveUser }) {
  const [form, setForm] = useState(
    user || {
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
    }
  );
  const [step, setStep] = useState(1);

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
  const initials =
    displayName
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'UM';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === 'age' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step < PROFILE_STEPS.length) {
      setStep((s) => s + 1);
      return;
    }
    onSaveUser(form);
  };

  return (
    <div className="space-y-6 animate-fade-up max-w-4xl mx-auto">
      <div className="surface-card rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full brand-gradient text-white font-serif-brand text-2xl font-bold flex items-center justify-center shrink-0">
            {initials}
          </div>
          <div>
            <h1 className="font-serif-brand text-2xl sm:text-3xl font-bold">
              {displayName}{displayAge ? `, ${displayAge}` : ''}
            </h1>
            <div
              className="text-xs sm:text-sm mt-0.5 flex flex-wrap items-center gap-2"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="px-2 py-0.5 rounded-full badge-verified text-[11px] font-semibold">
                Verified
              </span>
              <span>
                {user?.profession || form.profession || 'Complete your profile'} · {user?.city || form.city || 'India'}
              </span>
            </div>
          </div>
        </div>
        <div className="text-left sm:text-right">
          <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Active Plan
          </div>
          <div
            className="font-serif-brand text-xl font-bold"
            style={{ color: 'var(--brand-primary)' }}
          >
            {user?.plan || 'Free'} Plan
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="surface-card rounded-3xl p-6 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif-brand text-xl font-bold">
              Edit Meri Profile
            </h2>
            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
              Step {step} of {PROFILE_STEPS.length} ·{' '}
              {PROFILE_STEPS[step - 1].title}
            </p>
          </div>
          <div className="text-xs font-bold" style={{ color: 'var(--brand-primary)' }}>
            {Math.round((step / PROFILE_STEPS.length) * 100)}% Complete
          </div>
        </div>

        {/* Stepper */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PROFILE_STEPS.map((s) => {
            const active = s.id === step;
            const completed = s.id < step;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setStep(s.id)}
                className={`p-2.5 rounded-2xl text-left transition border ${
                  active
                    ? 'btn-primary border-transparent'
                    : completed
                    ? 'surface-subtle border-pink-500/30'
                    : 'btn-secondary'
                }`}
              >
                <div className="text-[10px] font-bold uppercase tracking-wider opacity-80">
                  Step {s.id}
                </div>
                <div className="text-xs font-semibold truncate">{s.title}</div>
              </button>
            );
          })}
        </div>

        {/* Step 1: Basic Details */}
        {step === 1 && (
          <div className="grid sm:grid-cols-2 gap-4 animate-fade-up">
            <div>
              <label className="text-xs font-semibold block mb-1">
                Full Name
              </label>
              <input
                name="name"
                value={form.name}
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
                value={form.age}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">City</label>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                required
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Height</label>
              <input
                name="height"
                value={form.height}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
          </div>
        )}

        {/* Step 2: Cultural & Contact */}
        {step === 2 && (
          <div className="grid sm:grid-cols-2 gap-4 animate-fade-up">
            <div>
              <label className="text-xs font-semibold block mb-1">
                Religion
              </label>
              <input
                name="religion"
                value={form.religion}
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
                value={form.community}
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
                value={form.phone}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
          </div>
        )}

        {/* Step 3: Education & Career */}
        {step === 3 && (
          <div className="grid sm:grid-cols-2 gap-4 animate-fade-up">
            <div>
              <label className="text-xs font-semibold block mb-1">
                Profession
              </label>
              <input
                name="profession"
                value={form.profession}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">
                Education
              </label>
              <input
                name="education"
                value={form.education}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="text-xs font-semibold block mb-1">
                Annual Income
              </label>
              <input
                name="income"
                value={form.income}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
          </div>
        )}

        {/* Step 4: Family & About */}
        {step === 4 && (
          <div className="space-y-4 animate-fade-up">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold block mb-1">
                  Family Type &amp; Status
                </label>
                <input
                  name="familyType"
                  value={form.familyType}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold block mb-1">Diet</label>
                <input
                  name="diet"
                  value={form.diet}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">
                Hobbies
              </label>
              <input
                name="hobbies"
                value={form.hobbies}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">
                About Me
              </label>
              <textarea
                name="about"
                rows={3}
                value={form.about}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div
          className="flex items-center justify-between pt-4 border-t"
          style={{ borderColor: 'var(--border-soft)' }}
        >
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className="px-5 py-2.5 rounded-xl btn-secondary text-sm font-semibold disabled:opacity-45 disabled:cursor-not-allowed"
          >
            Previous
          </button>

          {step < PROFILE_STEPS.length ? (
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl btn-primary text-sm font-bold"
            >
              Next Step
            </button>
          ) : (
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl btn-primary text-sm font-bold"
            >
              Save Profile Changes
            </button>
          )}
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
