import React, { createContext, useState, useEffect } from 'react';
import { supabase } from '../store/supabaseClient'; 

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 1. Fetch initial user session on app load asynchronously
    const getInitialSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
      } catch (error) {
        console.error("Supabase session fetch breakdown:", error.message);
      } finally {
        setLoading(false);
      }
    };

    getInitialSession();

    // 2. Listen live to auth alterations (Sign Ins, Sign Outs, Token Expirations)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signInUser = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
    if (error) throw error;
    return data;
  };

  // 🌟 3. ADDED SIGN UP USER ROUTINE ACTION FOR ACCOUNT REGISTRATION
  const signUpUser = async (email, password) => {
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
    });

    if (error) {
      throw error; // Passes the authentic error string straight back down to your component's catch-block
    }

    return data;
  };

  const signOutUser = async () => {
    try {
      await supabase.auth.signOut();
      console.log("Logged out cleanly from profile context.");
    } catch (error) {
      console.error("Sign out transaction execution fault:", error.message);
    }
  };

  return (
    // 🌟 4. MAKE SURE TO PASS 'signUpUser' INSIDE THE VALUE BUNDLE ARRAY HERE
    <AuthContext.Provider value={{ user, signInUser, signUpUser, signOutUser, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
