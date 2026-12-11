import { useState, useEffect, useCallback } from 'react';
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import {
  INITIAL_PROFILES,
  INITIAL_CONVERSATIONS,
  INITIAL_USER,
  PLANS,
} from './data/laventraData';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import HomePage from './components/HomePage';
import ProfileDetailPage from './components/ProfileDetailPage';
import {
  MatchesPage,
  LikedPage,
  ChatPage,
  ProfilePage,
  LoggedOutPage,
} from './components/SecondaryPages';
import Modal, {
  OtpLoginModal,
  PlanModal,
  InfoModal,
} from './components/Modal';
import ToastContainer from './components/ToastContainer';

const ROUTE_TO_PAGE = {
  '/': 'home',
  '/matches': 'matches',
  '/liked': 'liked',
  '/chat': 'chat',
  '/profile': 'profile',
  '/loggedout': 'loggedout',
};

const PAGE_TO_ROUTE = {
  home: '/',
  matches: '/matches',
  liked: '/liked',
  chat: '/chat',
  profile: '/profile',
  loggedout: '/loggedout',
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [theme, setTheme] = useState('light');
  const [previousPage, setPreviousPage] = useState('home');
  const [activeChatId, setActiveChatId] = useState('p3');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [loggedIn, setLoggedIn] = useState(true);
  const [user, setUser] = useState(INITIAL_USER);
  const [profiles, setProfiles] = useState(INITIAL_PROFILES);
  const [conversations, setConversations] = useState(INITIAL_CONVERSATIONS);

  const [modalState, setModalState] = useState(null);
  const [toasts, setToasts] = useState([]);

  const currentPage = location.pathname.startsWith('/profile/')
    ? 'detail'
    : ROUTE_TO_PAGE[location.pathname] || 'home';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showToast = useCallback((msg, icon = 'sparkles') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, msg, icon }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const goToPage = useCallback(
    (page) => {
      setSidebarOpen(false);
      if (page !== 'detail') setPreviousPage(page);
      navigate(PAGE_TO_ROUTE[page] || '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate]
  );

  const openProfileDetailPage = useCallback(
    (profileId) => {
      if (currentPage !== 'detail') setPreviousPage(currentPage);
      setSidebarOpen(false);
      navigate(`/profile/${profileId}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPage, navigate]
  );

  const handleJump = useCallback(
    (selector) => {
      setSidebarOpen(false);
      if (location.pathname !== '/') {
        navigate('/');
      }
      setTimeout(() => {
        const el = document.querySelector(selector);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    },
    [location.pathname, navigate]
  );

  const handleToggleLike = useCallback(
    (id) => {
      setProfiles((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          const nextLiked = !p.liked;
          showToast(
            nextLiked
              ? `${p.name} added to Liked`
              : `${p.name} removed from Liked`,
            'heart'
          );
          return { ...p, liked: nextLiked };
        })
      );
    },
    [showToast]
  );

  const handleSendInterest = useCallback(
    (id) => {
      setProfiles((prev) =>
        prev.map((p) => {
          if (p.id !== id || p.status !== 'none') return p;
          showToast(`Interest sent to ${p.name}!`, 'send');
          return { ...p, status: 'sent' };
        })
      );
    },
    [showToast]
  );

  const handleOpenChat = useCallback(
    (id) => {
      setActiveChatId(id);
      goToPage('chat');
    },
    [goToPage]
  );

  const handleSendMessage = useCallback((profileId, text) => {
    const time = new Date()
      .toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
      .toLowerCase();
    setConversations((prev) => ({
      ...prev,
      [profileId]: [...(prev[profileId] || []), { from: 'me', text, time }],
    }));

    setTimeout(() => {
      const t2 = new Date()
        .toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
        .toLowerCase();
      setConversations((prev) => ({
        ...prev,
        [profileId]: [
          ...(prev[profileId] || []),
          {
            from: 'them',
            text: 'Thank you for sharing! My family would love to connect over a call this weekend.',
            time: t2,
          },
        ],
      }));
    }, 900);
  }, []);

  const handleSaveUser = useCallback(
    (updated) => {
      setUser(updated);
      showToast('Meri Profile updated!', 'check-circle-2');
    },
    [showToast]
  );

  const handleLogoutClick = useCallback(() => {
    if (loggedIn) {
      setLoggedIn(false);
      goToPage('loggedout');
      showToast('Logged out successfully', 'log-out');
    } else {
      setModalState({ type: 'otp' });
    }
  }, [loggedIn, goToPage, showToast]);

  const matchCount = profiles.filter((p) => p.status === 'mutual').length;
  const likedCount = profiles.filter((p) => p.liked).length;
  const chatCount = Object.keys(conversations).length;

  return (
    <div className="min-h-screen flex">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        currentPage={currentPage}
        onNavigate={goToPage}
        onJump={handleJump}
        loggedIn={loggedIn}
        user={user}
        matchCount={matchCount}
        likedCount={likedCount}
        chatCount={chatCount}
        onOpenOtpModal={() => setModalState({ type: 'otp' })}
        onLogoutClick={handleLogoutClick}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          currentPage={currentPage}
          theme={theme}
          onToggleTheme={() =>
            setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
          }
          onOpenSidebar={() => setSidebarOpen(true)}
          onJump={handleJump}
          onNavigate={goToPage}
          likedCount={likedCount}
          onOpenOtpModal={() => setModalState({ type: 'otp' })}
        />

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                profiles={profiles}
                userPlan={user.plan}
                theme={theme}
                onSetTheme={setTheme}
                onOpenOtpModal={() => setModalState({ type: 'otp' })}
                onOpenDetail={openProfileDetailPage}
                onToggleLike={handleToggleLike}
                onSendInterest={handleSendInterest}
                onOpenChat={handleOpenChat}
                onNavigate={goToPage}
                onJump={handleJump}
                onOpenPlanModal={(planId) =>
                  setModalState({ type: 'plan', planId, billing: 'monthly' })
                }
                onOpenInfoModal={(title, body) =>
                  setModalState({ type: 'info', title, body })
                }
                onShowToast={showToast}
              />
            }
          />
          <Route
            path="/profile/:id"
            element={
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
                <ProfileDetailPage
                  allProfiles={profiles}
                  previousPage={previousPage}
                  onBack={() => goToPage(previousPage || 'home')}
                  onToggleLike={handleToggleLike}
                  onSendInterest={handleSendInterest}
                  onOpenChat={handleOpenChat}
                  onOpenDetail={openProfileDetailPage}
                />
              </main>
            }
          />
          <Route
            path="/matches"
            element={
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
                <MatchesPage
                  profiles={profiles}
                  onOpenDetail={openProfileDetailPage}
                  onOpenChat={handleOpenChat}
                />
              </main>
            }
          />
          <Route
            path="/liked"
            element={
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
                <LikedPage
                  profiles={profiles}
                  onOpenDetail={openProfileDetailPage}
                  onToggleLike={handleToggleLike}
                  onNavigate={goToPage}
                />
              </main>
            }
          />
          <Route
            path="/chat"
            element={
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
                <ChatPage
                  profiles={profiles}
                  conversations={conversations}
                  activeChatId={activeChatId}
                  onSelectChat={setActiveChatId}
                  onSendMessage={handleSendMessage}
                  onOpenDetail={openProfileDetailPage}
                />
              </main>
            }
          />
          <Route
            path="/profile"
            element={
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
                <ProfilePage user={user} onSaveUser={handleSaveUser} />
              </main>
            }
          />
          <Route
            path="/loggedout"
            element={
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
                <LoggedOutPage
                  onOpenOtpModal={() => setModalState({ type: 'otp' })}
                  onBackHome={() => goToPage('home')}
                />
              </main>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Modal isOpen={Boolean(modalState)} onClose={() => setModalState(null)}>
        {modalState?.type === 'otp' && (
          <OtpLoginModal
            onClose={() => setModalState(null)}
            onLogin={() => {
              setLoggedIn(true);
              setModalState(null);
              if (currentPage === 'loggedout') goToPage('home');
              showToast('Logged in to Laventra!', 'check-circle-2');
            }}
          />
        )}
        {modalState?.type === 'plan' && (
          <PlanModal
            plan={PLANS.find((p) => p.id === modalState.planId)}
            billing={modalState.billing}
            onClose={() => setModalState(null)}
            onActivate={(planId) => {
              setUser((prev) => ({ ...prev, plan: planId }));
              setModalState(null);
              showToast(`${planId} Plan activated!`, 'crown');
            }}
          />
        )}
        {modalState?.type === 'info' && (
          <InfoModal
            title={modalState.title}
            body={modalState.body}
            onClose={() => setModalState(null)}
          />
        )}
      </Modal>

      <ToastContainer toasts={toasts} />
    </div>
  );
}
