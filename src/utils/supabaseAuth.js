import { supabase } from './supabase'

// ============================
// AUTH
// ============================
export const signUp = async (email, password, username) => {
  // 1. Create user di auth
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  })

  if (authError) throw authError

  // 2. Create profile dengan role 'user'
  const { error: profileError } = await supabase
    .from('profiles')
    .insert([
      {
        id: authData.user.id,
        username,
        role: 'user',
      },
    ])

  if (profileError) throw profileError

  return authData.user
}

export const login = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error

  return data.user
}

export const logout = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export const getCurrentUser = async () => {
  const { data, error } = await supabase.auth.getUser()
  if (error) throw error
  return data.user
}

export const getUserProfile = async (userId) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data
}

export const isAdmin = async () => {
  const user = await getCurrentUser()
  if (!user) return false

  const profile = await getUserProfile(user.id)
  return profile.role === 'admin'
}
