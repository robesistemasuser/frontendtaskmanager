<template>
  <div class="task-dashboard">
    <aside class="sidebar">
      <h1>📂 Gestor</h1>
      <nav class="sidebar-nav">
        <div class="user-profile">
          <img :src="user.avatar" alt="Avatar" class="avatar" />
          <div class="user-info">
            <p class="username">{{ user.name }}</p>
            <button class="logout-btn" @click="showToast('👋 Has cerrado sesión (simulado)', 'success')">Cerrar
              sesión</button>
          </div>
        </div>

        <button class="btn-sidebar" :class="{ active: activeView === 'filter' }" @click="changeView('filter')">🔍
          Tareas</button>
        <button class="btn-sidebar" :class="{ active: showForm }" @click="toggleForm">📌 Crear Tarea</button>
        <button class="btn-sidebar" :class="{ active: activeView === 'createKeyword' }"
          @click="changeView('createKeyword')">🏷️ Crear Palabra Clave</button>
        <button class="btn-sidebar" :class="{ active: activeView === 'deleteKeyword' }"
          @click="changeView('deleteKeyword')">🗑️ Borrar Palabra Clave</button>
      </nav>

    </aside>

    <main class="main-panel">
      <div class="header">
        <h2>{{ viewTitle }}</h2>
      </div>

      <div v-if="showForm" class="form-section task-creator">
        <input v-model="newTask" class="input" placeholder="Título de la nueva tarea" />
        <select v-model="selectedKeywordIds" multiple class="select">
          <option v-for="keyword in availableKeywords" :key="keyword.id" :value="keyword.id">
            {{ keyword.name }}
          </option>
        </select>
        <button class="btn" @click="handleCreateTask">Crear Tarea</button>
      </div>

      <div v-if="activeView === 'createKeyword'" class="form-section">
        <input v-model="newKeyword" placeholder="Nueva palabra clave" class="input mb-2" />
        <button class="btn" @click="handleCreateKeyword">Crear</button>
      </div>

      <div v-if="activeView === 'deleteKeyword'" class="form-section">
        <select v-model="selectedKeywordToDelete" class="select mb-2">
          <option v-for="keyword in availableKeywords" :key="keyword.id" :value="keyword.id">
            {{ keyword.name }}
          </option>
        </select>
        <button class="btn delete-btn" @click="handleDeleteKeyword">Eliminar</button>
      </div>

      <section class="task-list" v-if="activeView === 'tasks' || activeView === 'filter'">
        <input v-if="activeView === 'filter'" v-model="filterText" placeholder="🔎 Buscar por título o keyword..."
          class="input mb-2" />
        <div v-if="isLoading" class="loader">Cargando...</div>

        <draggable v-model="tasks" item-key="id" class="task-draggable" handle=".drag-handle">
          <template #item="{ element: task }">
            <div v-if="activeView === 'tasks' || (activeView === 'filter' && filteredTasks.includes(task))"
              class="task-card" :class="{ completed: task.completed }">
              <span class="drag-handle">☰</span>
              <div class="task-info">
                <div v-if="editingTaskId === task.id">
                  <input v-model="editedTitle" @blur="saveEdit(task)" @keyup.enter="saveEdit(task)" />
                </div>
                <div v-else @dblclick="startEditing(task)">
                  <h3>{{ task.title }}</h3>
                </div>
                <div class="keywords">
                  <span v-for="keyword in task.keywords" :key="keyword.id" class="keyword-chip">
                    {{ keyword.name }}
                  </span>
                </div>
              </div>
              <div class="actions">
                <button class="toggle-btn" @click="handleToggleTask(task)">
                  {{ task.completed ? 'Incompleta' : 'Completa' }}
                </button>
                <button class="delete-btn" @click="handleDeleteTask(task.id)">🖑</button>
              </div>
            </div>
          </template>
        </draggable>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import draggable from 'vuedraggable'
import { useToast } from 'vue-toastification'
import { getTasksUseCase } from '@/application/usecases/getTasksUseCase'
import { createTaskUseCase } from '@/application/usecases/createTaskUseCase'
import { toggleTaskUseCase } from '@/application/usecases/toggleTaskUseCase'
import { getKeywords, deleteTask, updateTask, createKeyword, deleteKeyword } from '@/application/services/taskService'

const toast = useToast()

const tasks = ref([])
const newTask = ref('')
const editedTitle = ref('')
const editingTaskId = ref(null)
const selectedKeywordIds = ref([])
const availableKeywords = ref([])
const isLoading = ref(false)
const showForm = ref(false)
const activeView = ref('filter')
const filterText = ref('')
const newKeyword = ref('')
const selectedKeywordToDelete = ref(null)

const viewTitle = computed(() => {
  switch (activeView.value) {
    case 'filter': return '🔍 Tareas'
    case 'createKeyword': return '🏷️ Crear Palabra Clave'
    case 'deleteKeyword': return '🗑️ Borrar Palabra Clave'
    case 'tasks': return '📋 Ver Tareas'
    default: return 'Tareas'
  }
})

const filteredTasks = computed(() => {
  return tasks.value.filter(task =>
    task.title.toLowerCase().includes(filterText.value.toLowerCase()) ||
    task.keywords?.some(k => k.name.toLowerCase().includes(filterText.value.toLowerCase()))
  )
})

const toggleForm = () => {
  showForm.value = !showForm.value
  activeView.value = 'tasks'
}

const fetchTasks = async () => {
  isLoading.value = true
  tasks.value = await getTasksUseCase()
  isLoading.value = false
}

const fetchKeywords = async () => {
  availableKeywords.value = await getKeywords()
}

const handleCreateTask = async () => {
  if (!newTask.value.trim()) {
    toast.error('⚠️ La tarea no puede estar vacía.')
    return
  }
  try {
    const task = await createTaskUseCase({
      title: newTask.value,
      keyword_ids: selectedKeywordIds.value
    })
    tasks.value.push(task)
    newTask.value = ''
    selectedKeywordIds.value = []
    showForm.value = false
    toast.success('✅ Tarea creada correctamente')
  } catch (error) {
    toast.error('❌ Error al crear la tarea')
  }
}

const handleToggleTask = async (task) => {
  const updated = await toggleTaskUseCase(task.id)
  const index = tasks.value.findIndex(t => t.id === task.id)
  if (index !== -1) tasks.value[index] = updated
}

const handleDeleteTask = async (id) => {
  try {
    await deleteTask(id)
    tasks.value = tasks.value.filter(t => t.id !== id)
    toast.success('🗑️ Tarea eliminada')
  } catch {
    toast.error('❌ No se pudo eliminar la tarea')
  }
}

const startEditing = (task) => {
  editingTaskId.value = task.id
  editedTitle.value = task.title
}

const saveEdit = async (task) => {
  if (!editedTitle.value.trim()) return
  const updated = await updateTask(task.id, { title: editedTitle.value })
  task.title = updated.title
  editingTaskId.value = null
}

const handleCreateKeyword = async () => {
  if (!newKeyword.value.trim()) {
    toast.error('⚠️ El nombre no puede estar vacío.')
    return
  }
  try {
    await createKeyword(newKeyword.value)
    newKeyword.value = ''
    await fetchKeywords()
    toast.success('✅ Palabra clave creada')
  } catch (error) {
    const msg = error?.response?.data?.errors?.name?.[0] || 'Error al crear palabra clave.'
    toast.error(`❌ ${msg}`)
  }
}

const handleDeleteKeyword = async () => {
  if (!selectedKeywordToDelete.value) return
  try {
    await deleteKeyword(selectedKeywordToDelete.value)
    selectedKeywordToDelete.value = null
    await fetchKeywords()
    toast.success('✅ Palabra clave eliminada')
  } catch (error) {
    toast.error('❌ Error al eliminar la palabra clave')
  }
}

const changeView = (view) => {
  activeView.value = view
  showForm.value = false
}

const user = {
  name: 'Robesistemas',
  avatar: 'https://i.pravatar.cc/100?u=robesistemas'
}


onMounted(() => {
  fetchTasks()
  fetchKeywords()
})
</script>

<style scoped src="@/assets/styles.css"></style>
