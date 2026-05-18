import { createBrowserClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';

// A closure-scoped mock user to simulate active authentication state in local offline mode
let localSessionUser: any = null;

// A reliable, static Mock Client to prevent build time crashes and runtime type issues when keys are missing
const createStaticMockClient = () => {
  const chain: any = {
    select: () => chain,
    order: () => Promise.resolve({ data: [], error: null }),
    limit: () => chain,
    maybeSingle: () => Promise.resolve({ data: null, error: null }),
    insert: () => Promise.resolve({ data: [], error: null }),
    update: () => chain,
    delete: () => chain,
    eq: () => Promise.resolve({ data: [], error: null }),
  };

  // Add thenable property so that directly awaiting the chain works
  chain.then = (resolve: any) => resolve({ data: [], error: null });

  return {
    auth: {
      getUser: async () => ({ data: { user: localSessionUser }, error: null }),
      getSession: async () => ({ data: { session: localSessionUser ? { user: localSessionUser } : null }, error: null }),
      onAuthStateChange: (callback: any) => {
        // Trigger initial state
        setTimeout(() => {
          callback('SIGNED_IN', localSessionUser ? { user: localSessionUser } : null);
        }, 0);
        return { data: { subscription: { unsubscribe: () => {} } } };
      },
      signOut: async () => {
        localSessionUser = null;
        return { error: null };
      },
      signInWithPassword: async ({ email, password }: any) => {
        // Set the active session user so subsequent getUser() calls see him as logged in
        localSessionUser = {
          id: 'mock-admin-id',
          email: email || 'momensameer1998@gmail.com',
          role: 'authenticated',
        };
        return { data: { user: localSessionUser }, error: null };
      },
    },
    from: () => chain,
    storage: {
      from: () => ({
        upload: async () => Promise.resolve({ data: { path: 'mock.jpg' }, error: null }),
        getPublicUrl: () => ({ data: { publicUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=600&auto=format&fit=crop' } }),
      }),
    },
  };
};

const getSupabaseClient = () => {
  if (!supabaseUrl || !supabaseAnonKey) {
    return createStaticMockClient();
  }

  // Use createBrowserClient from @supabase/ssr to automatically handle cookie storage and synchronization
  // with server components and Next.js middleware!
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
};

export const supabase = getSupabaseClient();
