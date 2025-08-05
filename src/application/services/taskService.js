import {
  fetchTasks,
  postTask,
  postToggleTask,
  fetchKeywords,
  deleteTaskById,
  updateTaskById,
  postKeyword,          
  deleteKeywordById     
} from '@/infrastructure/api/apiService'

export const getTasks = async () => await fetchTasks()
export const createNewTask = async (data) => await postTask(data)
export const toggleTaskState = async (id) => await postToggleTask(id)
export const getKeywords = async () => await fetchKeywords()
export const deleteTask = async (id) => await deleteTaskById(id)
export const updateTask = async (id, data) => await updateTaskById(id, data)

export const createKeyword = async (name) => await postKeyword(name)           
export const deleteKeyword = async (id) => await deleteKeywordById(id)         
