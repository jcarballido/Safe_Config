import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { useAuthStore } from "../stores/auth.store";
import { DEMO_MODE } from "../config/demo";

export let supabase: SupabaseClient | null = null

if (!DEMO_MODE) {
  supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL,
    import.meta.env.VITE_SUPABASE_PUBLIC_KEY,
    {
      auth: {
        flowType: 'implicit',
        detectSessionInUrl: true,
      }
    }
  )

  supabase.auth.onAuthStateChange((event, session) => {
    console.log("STATE CHANGE")
    console.log("EVENT: ", event)
    if(session) {
      console.log("Session found: ", session)
        useAuthStore.getState().setAuthStatus({status:"authenticated",session: session, user: session.user})
    }else{
      console.log("Session could not be found")
      useAuthStore.getState().setAuthStatus({status:"unauthenticated",session: null,user:null})
    }
  })

  const hash = window.location.hash
  if (hash && hash.includes('error')) {
    const params = new URLSearchParams(hash.substring(1))
    const description = params.get('error_description') ?? "unknown"
    if(description == "Email link is invalid or has expired") useAuthStore.getState().setAuthError("The link is invalid or expired. Try again.")

    useAuthStore.getState().setAuthError("Something went wrong. Try again.")

    window.history.replaceState(null,"",window.location.pathname)
  }
}
