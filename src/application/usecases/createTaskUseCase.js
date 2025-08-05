// src/application/usecases/createTaskUseCase.js
import { createNewTask } from '@/application/services/taskService'

export const createTaskUseCase = async (task) => {
  return await createNewTask(task)
}
