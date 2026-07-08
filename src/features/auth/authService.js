import { supabase } from '../../store/supabaseClient';

export const authService = {
  /**
   * Registers a brand new structural user profile inside Supabase Engine
   * @param {string} email 
   * @param {string} password 
   */
  async registerUser(email, password) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  /**
   * Validates matching credentials for existing access keys
   * @param {string} email 
   * @param {string} password 
   */
  async loginUser(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  },

  /**
   * Destroys current localized sessions completely
   */
  async logoutUser() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    return true;
  },

  /**
   * Retrieves structural active data metrics for validation hooks
   */
  async getCurrentSessionUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) return null;
    return user;
  }
};
