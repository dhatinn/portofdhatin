import { supabase } from './supabase'

// ============================
// PROJECTS
// ============================
export const getProjects = async () => {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('is_published', true)
    .order('order_index', { ascending: true })
  
  if (error) throw error
  return data
}

export const addProject = async (project) => {
  const { data, error } = await supabase
    .from('projects')
    .insert([project])
    .select()
  
  if (error) throw error
  return data[0]
}

export const updateProject = async (id, project) => {
  const { data, error } = await supabase
    .from('projects')
    .update(project)
    .eq('id', id)
    .select()
  
  if (error) throw error
  return data[0]
}

export const deleteProject = async (id) => {
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

// ============================
// CERTIFICATES
// ============================
export const getCertificates = async () => {
  const { data, error } = await supabase
    .from('certificates')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export const addCertificate = async (imgUrl) => {
  const { data, error } = await supabase
    .from('certificates')
    .insert([{ img: imgUrl }])
    .select()
  
  if (error) throw error
  return data[0]
}

export const deleteCertificate = async (id) => {
  const { error } = await supabase
    .from('certificates')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

// ============================
// COMMENTS
// ============================
export const getComments = async () => {
  const { data, error } = await supabase
    .from('portfolio_comments')
    .select('*')
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data
}

export const addComment = async (comment) => {
  const { data, error } = await supabase
    .from('portfolio_comments')
    .insert([comment])
    .select()
  
  if (error) throw error
  return data[0]
}

export const pinComment = async (id) => {
  const { data, error } = await supabase
    .from('portfolio_comments')
    .update({ is_pinned: true })
    .eq('id', id)
    .select()
  
  if (error) throw error
  return data[0]
}

export const deleteComment = async (id) => {
  const { error } = await supabase
    .from('portfolio_comments')
    .delete()
    .eq('id', id)
  
  if (error) throw error
}

// ============================
// STORAGE (Gambar)
// ============================
export const uploadProjectImage = async (file) => {
  const fileName = `${Date.now()}_${file.name}`
  
  const { error } = await supabase.storage
    .from('project-images')
    .upload(fileName, file)
  
  if (error) throw error
  
  const { data } = supabase.storage
    .from('project-images')
    .getPublicUrl(fileName)
  
  return data.publicUrl
}

export const uploadCertificateImage = async (file) => {
  const fileName = `${Date.now()}_${file.name}`
  
  const { error } = await supabase.storage
    .from('certificate-images')
    .upload(fileName, file)
  
  if (error) throw error
  
  const { data } = supabase.storage
    .from('certificate-images')
    .getPublicUrl(fileName)
  
  return data.publicUrl
}

export const deleteStorageFile = async (bucket, fileName) => {
  const { error } = await supabase.storage
    .from(bucket)
    .remove([fileName])
  
  if (error) throw error
}
