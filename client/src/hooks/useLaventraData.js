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

export function useProfilesQuery() {
  const { isAuthenticated } = useAuth();
  return useQuery({
    queryKey: ['profiles'],
    enabled: isAuthenticated,
    queryFn: async () => {
      const res = await matchesApi.discover();
      return res?.profiles || res?.data || res || [];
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
      return res?.profile || res?.user || res?.data || res || null;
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
      return res?.chats || res?.data || res || {};
    },
  });
}

export function usePlansQuery() {
  return useQuery({
    queryKey: ['plans'],
    queryFn: async () => {
      const res = await subscriptionsApi.getPlans();
      return res?.plans || res?.data || res || [];
    },
  });
}

export function useToggleLikeMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => matchesApi.toggleShortlist(id),
    onSuccess: (data, id) => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      if (onSuccessToast) {
        onSuccessToast(data?.message || 'Updated liked profiles', 'heart');
      }
      return id;
    },
  });
}

export function useSendInterestMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => interestsApi.send(id),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['profiles'] });
      if (onSuccessToast) {
        onSuccessToast(data?.message || 'Interest sent!', 'send');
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
        ...(data?.profile || data?.data || updated),
      }));
      if (onSuccessToast) {
        onSuccessToast('Meri Profile updated!', 'check-circle-2');
      }
    },
  });
}

export function useSelectPlanMutation(onSuccessToast) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (tier) => subscriptionsApi.selectPlan(tier.toLowerCase()),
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
