import { createKeyword } from '@/application/services/taskService'

export const createKeywordUseCase = async (name) => {
  if (!name.trim()) {
    throw new Error('El nombre de la palabra clave no puede estar vacío.')
  }
  return await createKeyword(name)
}
