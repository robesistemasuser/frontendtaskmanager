import axios from 'axios'

const API_URL = 'http://localhost:8000/api'

export const fetchTasks = async () => {
  try {
    const response = await axios.get(`${API_URL}/tasks`)
    return response.data
  } catch (error) {
    console.error('Error al obtener tareas:', error.response?.data || error.message)
    throw error
  }
}

export const postTask = async (task) => {
  try {
    const response = await axios.post(`${API_URL}/tasks`, task)
    return response.data
  } catch (error) {
    console.error('Error al crear tarea:', error.response?.data || error.message)
    throw error
  }
}

export const updateTask = async (id, data) => {
  try {
    const response = await axios.put(`${API_URL}/tasks/${id}`, data)
    return response.data
  } catch (error) {
    console.error(`Error al actualizar tarea con ID ${id}:`, error.response?.data || error.message)
    throw error
  }
}

export const postToggleTask = async (id) => {
  try {
    const response = await axios.patch(`${API_URL}/tasks/${id}/toggle`)
    return response.data
  } catch (error) {
    console.error(`Error al alternar estado de tarea ID ${id}:`, error.response?.data || error.message)
    throw error
  }
}

export const fetchKeywords = async () => {
  try {
    const response = await axios.get(`${API_URL}/keywords`)
    return response.data
  } catch (error) {
    console.error('Error al obtener palabras clave:', error.response?.data || error.message)
    throw error
  }
}

export const deleteTaskById = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/tasks/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error al eliminar tarea ID ${id}:`, error.response?.data || error.message)
    throw error
  }
}

export const updateTaskById = async (id, data) => {
  try {
    const response = await axios.put(`${API_URL}/tasks/${id}`, data)
    return response.data
  } catch (error) {
    console.error(`Error al editar tarea ID ${id}:`, error.response?.data || error.message)
    throw error
  }
}

export const createKeyword = async (name) => {
  try {
    const response = await axios.post(`${API_URL}/keywords`, { name })
    return response.data
  } catch (error) {
    console.error('Error al crear palabra clave:', error.response?.data || error.message)
    throw error
  }
}

export const postKeyword = async (name) => {
  try {
    const response = await axios.post(`${API_URL}/keywords`, { name })
    return response.data
  } catch (error) {
    console.error('Error al crear palabra clave (postKeyword):', error.response?.data || error.message)
    throw error
  }
}

export const deleteKeywordById = async (id) => {
  try {
    const response = await axios.delete(`${API_URL}/keywords/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error al eliminar palabra clave ID ${id}:`, error.response?.data || error.message)
    throw error
  }
}
