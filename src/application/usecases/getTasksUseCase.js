// src/application/usecases/getTasksUseCase.js
import { getTasks } from '@/application/services/taskService'

export const getTasksUseCase = async () => {
  return await getTasks()
}
