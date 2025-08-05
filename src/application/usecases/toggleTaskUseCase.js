// src/application/usecases/toggleTaskUseCase.js
import { toggleTaskState } from '@/application/services/taskService'

export const toggleTaskUseCase = async (id) => {
  return await toggleTaskState(id)
}
