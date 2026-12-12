import { Component, useState, useEffect, useCallback } from 'react';
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from 'react-router-dom';
import { PanelLeft } from 'lucide-react';
import { useAuth } from './context/AuthContext';
import {
  useProfilesQuery,
  useShortlistQuery,
  useInterestsQuery,
  useUserQuery,
  useConversationsQuery,
  usePlansQuery,
  useToggleLikeMutation,
  useSendInterestMutation,
  useUpdateUserMutation,
  useSelectPlanMutation,
  useSendMessageMutation,
  useRespondInterestMutation,
  useMarkChatReadMutation,
  useUploadPhotoMutation,
  useVerifyProfileMutation,
  useSkipProfileMutation,
  useResetSkipsMutation,
} from './hooks/useLaventraData';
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

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6">
          <div className="surface-card rounded-3xl p-8 max-w-md w-full text-center space-y-4">
            <h2 className="font-serif-brand text-2xl font-bold">Something went wrong</h2>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.href = '/';
              }}
              className="px-5 py-2.5 rounded-xl btn-primary text-xs font-bold"
            >
              Reload App
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const { isAuthenticated, logout } = useAuth();
  const [theme, setTheme] = useState('light');
  const [previousPage, setPreviousPage] = useState('home');
  const [activeChatId, setActiveChatId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalState, setModalState] = useState(null);
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((msg, icon = 'sparkles') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, msg, icon }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const { data: profiles = [], isLoading: profilesLoading } = useProfilesQuery();
  const { data: shortlist = [] } = useShortlistQuery();
  const { data: interests = { mutual: [], received: [], sent: [] } } =
    useInterestsQuery();
  const { data: user = null } = useUserQuery();
  const { data: conversations = [] } = useConversationsQuery();
  const {
    data: plans = [],
    isLoading: plansLoading,
    isError: plansError,
    refetch: refetchPlans,
  } = usePlansQuery();

  const toggleLikeMutation = useToggleLikeMutation(showToast);
  const sendInterestMutation = useSendInterestMutation(showToast);
  const updateUserMutation = useUpdateUserMutation(showToast);
  const selectPlanMutation = useSelectPlanMutation(showToast);
  const sendMessageMutation = useSendMessageMutation();
  const respondInterestMutation = useRespondInterestMutation(showToast);
  const markChatReadMutation = useMarkChatReadMutation();
  const uploadPhotoMutation = useUploadPhotoMutation(showToast);
  const verifyProfileMutation = useVerifyProfileMutation(showToast);
  const skipProfileMutation = useSkipProfileMutation(showToast);
  const resetSkipsMutation = useResetSkipsMutation(showToast);

  const currentPage = location.pathname.startsWith('/profile/')
    ? 'detail'
    : ROUTE_TO_PAGE[location.pathname] || 'home';

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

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

  const handleOpenChat = useCallback(
    (id) => {
      setActiveChatId(id);
      if (id) markChatReadMutation.mutate(id);
      goToPage('chat');
    },
    [goToPage, markChatReadMutation]
  );

  const handleLogoutClick = useCallback(async () => {
    if (isAuthenticated) {
      await logout();
      goToPage('home');
      showToast('Logged out successfully', 'log-out');
    } else {
      setModalState({ type: 'otp' });
    }
  }, [isAuthenticated, logout, goToPage, showToast]);

  const matchCount = interests?.mutual?.length || profiles.length;
  const likedCount = shortlist.length || profiles.filter((p) => p.liked).length;
  const chatCount = Array.isArray(conversations)
    ? conversations.length
    : Object.keys(conversations).length;

  return (
    <AppErrorBoundary>
    <div className="min-h-screen flex">
      {isAuthenticated && (
        <Sidebar
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          currentPage={currentPage}
          onNavigate={goToPage}
          onJump={handleJump}
          loggedIn={isAuthenticated}
          user={user || { name: 'Guest', plan: 'Free' }}
          matchCount={matchCount}
          likedCount={likedCount}
          chatCount={chatCount}
          onOpenOtpModal={() => setModalState({ type: 'otp' })}
          onLogoutClick={handleLogoutClick}
        />
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="fixed top-3 left-3 z-30 lg:hidden w-9 h-9 rounded-xl btn-secondary flex items-center justify-center"
            aria-label="Open sidebar"
          >
            <PanelLeft className="w-5 h-5" />
          </button>
        ) : (
          <Header
            currentPage={currentPage}
            isAuthenticated={false}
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
        )}

        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                profiles={profiles}
                plans={plans}
                plansLoading={plansLoading}
                plansError={plansError}
                onRetryPlans={refetchPlans}
                isAuthenticated={isAuthenticated}
                userPlan={user?.plan || 'Free'}
                theme={theme}
                onSetTheme={setTheme}
                onOpenOtpModal={() => setModalState({ type: 'otp' })}
                onOpenDetail={openProfileDetailPage}
                onToggleLike={(id) => toggleLikeMutation.mutate(id)}
                onSendInterest={(id) => sendInterestMutation.mutate(id)}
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
                  onToggleLike={(id) => toggleLikeMutation.mutate(id)}
                  onSendInterest={(id) => sendInterestMutation.mutate(id)}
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
                  interests={interests}
                  isLoading={profilesLoading}
                  onOpenDetail={openProfileDetailPage}
                  onOpenChat={handleOpenChat}
                  onToggleLike={(id) => toggleLikeMutation.mutate(id)}
                  onSendInterest={(id) => sendInterestMutation.mutate(id)}
                  onRespondInterest={(id, action) =>
                    respondInterestMutation.mutate({ id, action })
                  }
                  onSkipProfile={(id) => skipProfileMutation.mutate(id)}
                  onResetSkips={() => resetSkipsMutation.mutate()}
                  onNavigate={goToPage}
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
                  shortlist={shortlist}
                  onOpenDetail={openProfileDetailPage}
                  onToggleLike={(id) => toggleLikeMutation.mutate(id)}
                  onSendInterest={(id) => sendInterestMutation.mutate(id)}
                  onOpenChat={handleOpenChat}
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
                  onSelectChat={(id) => {
                    setActiveChatId(id);
                    if (id) markChatReadMutation.mutate(id);
                  }}
                  onSendMessage={(profileId, text) =>
                    sendMessageMutation.mutate({ profileId, text })
                  }
                  onOpenDetail={openProfileDetailPage}
                />
              </main>
            }
          />
          <Route
            path="/profile"
            element={
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
                <ProfilePage
                  user={user}
                  isAuthenticated={isAuthenticated}
                  onSaveUser={(updated) => updateUserMutation.mutate(updated)}
                  onUploadPhoto={(file) => uploadPhotoMutation.mutate(file)}
                  onVerifyProfile={() => verifyProfileMutation.mutate()}
                  isUploadingPhoto={uploadPhotoMutation.isPending}
                  isVerifying={verifyProfileMutation.isPending}
                />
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
            onLoginSuccess={() => {
              setModalState(null);
              goToPage('matches');
              showToast('Logged in to Laventra!', 'check-circle-2');
            }}
          />
        )}
        {modalState?.type === 'plan' && (
          <PlanModal
            plan={plans.find((p) => p.id === modalState.planId || p.tier === modalState.planId)}
            billing={modalState.billing}
            onClose={() => setModalState(null)}
            onActivate={(planId) => {
              selectPlanMutation.mutate(planId);
              setModalState(null);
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
    </AppErrorBoundary>
  );
}
