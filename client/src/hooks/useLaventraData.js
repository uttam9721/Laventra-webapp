import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  authApi,
  profilesApi,
  matchesApi,
  interestsApi,
  chatsApi,
  subscriptionsApi,
} from '../api';
import { useAuth } from '../context/AuthContext';
import { IMG_PINK } from '../data/laventraData';

export function normalizeProfile(p = {}) {
  const id = p.id || p._id || p.profileId || '';
  const rawPhoto =
    p.photo ||
    (Array.isArray(p.photos) && p.photos.length > 0
      ? typeof p.photos[0] === 'string'
        ? p.photos[0]
        : p.photos[0]?.url
      : null) ||
    p.avatar ||
    IMG_PINK;

  return {
    ...p,
    id,
    name: p.name || p.fullName || 'Member',
    age: p.age || 25,
    city: p.city || p.location?.city || 'India',
    state: p.state || p.location?.state || '',
    height: p.height || "5'5\"",
    profession: p.profession || p.occupation || 'Professional',
    org: p.org || p.organization || p.company || '—',
    education: p.education || p.highestQualification || 'Graduate',
    income: p.income || p.annualIncome || '—',
    religion: p.religion || 'Hindu',
    community: p.community || p.caste || '—',
    motherTongue: p.motherTongue || 'Hindi',
    manglik: p.manglik || 'No',
    maritalStatus: p.maritalStatus || 'Never married',
    profileFor: p.profileFor || p.createdFor || 'Self',
    familyType: p.familyType || 'Nuclear',
    familyStatus: p.familyStatus || 'Middle Class',
    siblings: p.siblings || '—',
    diet: p.diet || 'Vegetarian',
    smoking: p.smoking || 'No',
    drinking: p.drinking || 'No',
    hobbies: Array.isArray(p.hobbies)
      ? p.hobbies.join(', ')
      : p.hobbies || 'Reading, Music',
    bio: p.bio || p.about || p.aboutMe || 'Verified Laventra member.',
    match: p.match ?? p.matchScore ?? p.matchPercentage ?? 85,
    online: Boolean(p.online ?? p.isOnline),
    lastActive: p.lastActive || (p.online ? 'Online now' : 'Recently active'),
    photo: rawPhoto,
    liked: Boolean(p.liked ?? p.isShortlisted),
    status: p.status || p.interestStatus || 'none',
  };
}

function extractArray(res, keys = []) {
  if (Array.isArray(res)) return res;
  for (const k of keys) {
    if (Array.isArray(res?.[k])) return res[k];
    if (Array.isArray(res?.data?.[k])) return res.data[k];
  }
  if (Array.isArray(res?.data)) return res.data;
  return [];
}

export function useProfilesQuery() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ['profiles'],
    enabled: isAuthenticated,
    queryFn: async () => {
      const res = await matchesApi.discover();
      const list = extractArray(res, ['profiles', 'matches', 'items', 'results']);
      return list.map(normalizeProfile);
    },
  });
}

export function useShortlistQuery() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ['shortlist'],
    enabled: isAuthenticated,
    queryFn: async () => {
      const res = await matchesApi.getShortlist();
      const list = extractArray(res, ['profiles', 'shortlist', 'items']);
      return list.map((p) => normalizeProfile({ ...p, liked: true }));
    },
  });
}

export function useInterestsQuery() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ['interests'],
    enabled: isAuthenticated,
    queryFn: async () => {
      const res = await interestsApi.list();
      const d = res?.data || res || {};
      return {
        sent: extractArray(d, ['sent']),
        received: extractArray(d, ['received']),
        mutual: extractArray(d, ['mutual', 'accepted', 'matches']),
      };
    },
  });
}

export function useProfileDetailQuery(id) {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ['profile', id],
    enabled: isAuthenticated && Boolean(id),
    queryFn: async () => {
      const res = await matchesApi.getById(id);
      const raw = res?.data?.profile || res?.data || res?.profile || res;
      return raw ? normalizeProfile(raw) : null;
    },
  });
}

export function useUserQuery() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ['user'],
    enabled: isAuthenticated,
    queryFn: async () => {
      const res = await authApi.me();
      const d = res?.data || res || {};
      const userObj = d.user || d;
      const profileObj = d.profile || {};
      if (!userObj && !profileObj) return null;
      return {
        ...userObj,
        ...profileObj,
        name: profileObj.name || profileObj.fullName || userObj.name || userObj.fullName || '',
        phone: userObj.phone || profileObj.phone || '',
        plan: d.subscription?.tier || userObj.plan || profileObj.plan || 'Free',
      };
    },
  });
}

export function useConversationsQuery() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ['conversations'],
    enabled: isAuthenticated,
    queryFn: async () => {
      const res = await chatsApi.list();
      const list = extractArray(res, ['chats', 'threads', 'conversations']);
      return list;
    },
  });
}

export function usePlansQuery() {
  return useQuery({
    queryKey: ['plans'],
    queryFn: async () => {
      const res = await subscriptionsApi.getPlans();
      const list = extractArray(res, ['plans']);
      return list.map((plan) => {
        const monthly = plan.monthly ?? plan.priceMonthlyInr ?? 0;
        const annual = plan.annual ?? Math.round(monthly * 0.8);
        return {
          ...plan,
          subtitle: plan.subtitle || plan.tagline || '',
          monthly,
          annual,
          highlight: plan.highlight ?? plan.id === 'gold',
          features: Array.isArray(plan.features) ? plan.features : [],
        };
      });
    },
  });
}

export function useToggleLikeMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => matchesApi.toggleShortlist(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      queryClient.invalidateQueries({ queryKey: ['shortlist'] });
      if (onSuccessToast) {
        onSuccessToast(data?.message || 'Updated liked profiles', 'heart');
      }
    },
  });
}

export function useSendInterestMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => interestsApi.send(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      queryClient.invalidateQueries({ queryKey: ['interests'] });
      if (onSuccessToast) {
        onSuccessToast(data?.message || 'Interest sent!', 'send');
      }
    },
  });
}

export function useRespondInterestMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, action }) => interestsApi.respond(id, action),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['interests'] });
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      if (onSuccessToast) {
        onSuccessToast(data?.message || 'Interest updated!', 'check-circle-2');
      }
    },
  });
}

export function useUpdateUserMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (updated) => profilesApi.updateMe(updated),
    onSuccess: (data, updated) => {
      queryClient.setQueryData(['user'], (old) => ({
        ...old,
        ...(data?.data?.profile || data?.profile || data?.data || updated),
      }));
      queryClient.invalidateQueries({ queryKey: ['user'] });
      if (onSuccessToast) {
        onSuccessToast('Meri Profile updated!', 'check-circle-2');
      }
    },
  });
}

export function useSelectPlanMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (tier) => subscriptionsApi.selectPlan(String(tier).toLowerCase()),
    onSuccess: (data, tier) => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      if (onSuccessToast) {
        onSuccessToast(data?.message || `${tier} Plan activated!`, 'crown');
      }
    },
  });
}

export function useSendMessageMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ profileId, text }) => chatsApi.sendMessage(profileId, text),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    },
  });
}

export function useMarkChatReadMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (profileId) => chatsApi.markRead(profileId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['conversations'] });
    },
  });
}

export function useUploadPhotoMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (file) => profilesApi.uploadPhoto(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myProfile'] });
      onSuccessToast?.('Photo uploaded successfully!');
    },
  });
}

export function useVerifyProfileMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => profilesApi.verifyMe(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['myProfile'] });
      onSuccessToast?.('Verification request submitted!');
    },
  });
}

export function useSkipProfileMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => matchesApi.skip(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      onSuccessToast?.('Profile skipped', 'x');
    },
  });
}

export function useResetSkipsMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => matchesApi.resetSkips(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      onSuccessToast?.('Skipped profiles restored!', 'rotate-ccw');
    },
  });
}
