import { create } from 'zustand';
import { supabase } from '../api/supabase';

export const useUserStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  notificationsEnabled: true,

  login: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (!error.message.includes('fetch') && !error.message.includes('network')) {
          throw new Error(error.message);
        }
      }

      if (data?.user) {
        const { data: profile } = await supabase
          .from('users')
          .select('name')
          .eq('id', data.user.id)
          .single();

        set({
          user: {
            id: data.user.id,
            name: profile?.name || 'Юлия',
            email: data.user.email,
          },
          isAuthenticated: true,
        });
        return;
      }
    } catch (e) {
      if (e.message && !e.message.includes('fetch') && !e.message.includes('network')) {
        throw e;
      }
      console.log('Supabase недоступен по сети, выполняем локальный вход');
    }

    set({
      user: { id: 'local-' + Date.now(), name: 'Юлия', email },
      isAuthenticated: true,
    });
  },

  register: async (email, password, name) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        if (!error.message.includes('fetch') && !error.message.includes('network')) {
          throw new Error(error.message);
        }
      }

      if (data?.user) {
        await supabase.from('users').insert({
          id: data.user.id,
          name,
          email,
          password,
        });

        set({
          user: { id: data.user.id, name, email },
          isAuthenticated: true,
        });
        return;
      }
    } catch (e) {
      if (e.message && !e.message.includes('fetch') && !e.message.includes('network')) {
        throw e;
      }
      console.log('Supabase недоступен по сети, сохраняем профиль локально');
    }

    set({
      user: { id: 'local-' + Date.now(), name, email },
      isAuthenticated: true,
    });
  },

  logout: async () => {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      // Игнорируем ошибку сети при выходе
    } finally {
      set({
        user: null,
        isAuthenticated: false,
      });
    }
  },

  toggleNotifications: () =>
    set((state) => ({ notificationsEnabled: !state.notificationsEnabled })),
}));
