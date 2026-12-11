import { useState, useEffect, useRef } from 'react';
import { MessageCircle, Send, LogOut, Heart, Sparkles } from 'lucide-react';
import { normalizeProfile } from '../hooks/useLaventraData';

export function MatchesPage({
  profiles = [],
  interests = { mutual: [], received: [], sent: [] },
  isLoading,
  onOpenDetail,
  onOpenChat,
  onToggleLike,
  onSendInterest,
}) {
  const mutualList = (interests.mutual || []).map((item) =>
    normalizeProfile(item.profile || item.targetProfile || item.fromProfile || item)
  );
  const displayList = mutualList.length ? mutualList : profiles;

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h1 className="font-serif-brand text-3xl font-bold">
          {mutualList.length ? 'Mutual Matches' : 'Discover Matches'}
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
          {isLoading
            ? 'Loading verified profiles...'
            : `${displayList.length} verified profiles — click any card to view full details`}
        </p>
      </div>

      {!isLoading && displayList.length === 0 ? (
        <div className="surface-card rounded-3xl p-10 text-center space-y-3">
          <Sparkles className="w-8 h-8 mx-auto text-pink-600" />
          <h2 className="font-serif-brand text-xl font-bold">
            No profiles available yet
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Complete your profile in Meri Profile to see curated matches.
          </p>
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
  onNavigate,
}) {
  const likedList = shortlist.length ? shortlist : profiles.filter((p) => p.liked);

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
            onClick={() => onNavigate('matches')}
            className="px-5 py-2.5 rounded-xl btn-primary text-xs font-bold"
          >
            Browse Matches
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
        return { id: p.id, profile: p, messages: msgs, lastMessage: c.lastMessage };
      })
    : Object.entries(conversations).map(([cid, msgs]) => {
        const found = profiles.find((p) => p.id === cid) || normalizeProfile({ id: cid });
        return { id: cid, profile: found, messages: msgs || [] };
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

  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <h1 className="font-serif-brand text-3xl font-bold">Laventra Chat</h1>
        <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
          Private conversations with your mutual matches
        </p>
      </div>

      {!threads.length ? (
        <div className="surface-card rounded-3xl p-10 text-center space-y-3">
          <MessageCircle className="w-8 h-8 mx-auto text-pink-600" />
          <h2 className="font-serif-brand text-xl font-bold">
            No active conversations yet
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Once both families accept an interest, your chat thread appears here.
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-4 surface-card rounded-3xl p-4 space-y-2">
            <div
              className="text-xs font-bold uppercase tracking-wider px-2 pb-1"
              style={{ color: 'var(--text-muted)' }}
            >
              Conversations ({threads.length})
            </div>
            {threads.map((t) => {
              const cp = t.profile;
              const last =
                t.messages[t.messages.length - 1] || t.lastMessage || null;
              const selected = activeProfile && activeProfile.id === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectChat(t.id)}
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
                        {last?.time || ''}
                      </span>
                    </div>
                    <div
                      className="text-xs truncate mt-0.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {last?.text || ''}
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
                  {msgs.map((m, idx) => {
                    const isMe = m.from === 'me' || m.isMine;
                    return (
                      <div
                        key={m.id || m._id || idx}
                        className={`flex ${
                          isMe ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div
                          className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm ${
                            isMe
                              ? 'btn-primary rounded-br-sm'
                              : 'surface-subtle rounded-bl-sm'
                          }`}
                        >
                          <div>{m.text}</div>
                          <div className="text-[10px] mt-1 text-right opacity-75">
                            {m.time || ''}
                          </div>
                        </div>
                      </div>
                    );
                  })}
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
      )}
    </div>
  );
}

const PROFILE_STEPS = [
  { id: 1, title: 'Basic Details' },
  { id: 2, title: 'Cultural & Contact' },
  { id: 3, title: 'Education & Career' },
  { id: 4, title: 'Family & About' },
];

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

export function ProfilePage({ user, isAuthenticated, onSaveUser }) {
  const [form, setForm] = useState({ ...EMPTY_FORM, ...(user || {}) });
  const [step, setStep] = useState(1);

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
      [name]: name === 'age' ? (value === '' ? '' : Number(value)) : value,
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
              {displayName}
              {displayAge ? `, ${displayAge}` : ''}
            </h1>
            <div
              className="text-xs sm:text-sm mt-0.5 flex flex-wrap items-center gap-2"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="px-2 py-0.5 rounded-full badge-verified text-[11px] font-semibold">
                Verified
              </span>
              <span>
                {user?.profession || form.profession || 'Complete your profile'} ·{' '}
                {user?.city || form.city || 'India'}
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
          <div
            className="text-xs font-bold"
            style={{ color: 'var(--brand-primary)' }}
          >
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

        {step === 1 && (
          <div className="grid sm:grid-cols-2 gap-4 animate-fade-up">
            <div>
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
              <label className="text-xs font-semibold block mb-1">City</label>
              <input
                name="city"
                value={form.city || ''}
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
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="grid sm:grid-cols-2 gap-4 animate-fade-up">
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
        )}

        {step === 3 && (
          <div className="grid sm:grid-cols-2 gap-4 animate-fade-up">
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
                Education
              </label>
              <input
                name="education"
                value={form.education || ''}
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
                value={form.income || ''}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4 animate-fade-up">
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
            </div>
            <div>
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
            <div>
              <label className="text-xs font-semibold block mb-1">
                About Me
              </label>
              <textarea
                name="about"
                rows={3}
                value={form.about || ''}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl input-surface text-sm"
              />
            </div>
          </div>
        )}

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
