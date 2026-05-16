import { defineStore } from 'pinia'

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [] 
  }),

  getters: {
    getTaskById: (state) => (id) => {
      return state.tasks.find(task => task.id === parseInt(id))
    },

    totalTasks: (state) => state.tasks.length,
    completedCount: (state) => state.tasks.filter(t => t.completed).length
  },

  actions: {
    loadTasks() {
      const stored = localStorage.getItem('todo_tasks')
      if (stored) {
        this.tasks = JSON.parse(stored)
      } else {
        this.tasks = []
      }
    },

    _persist() {
      localStorage.setItem('todo_tasks', JSON.stringify(this.tasks))
    },

    addTask(title) {
      const trimmed = title.trim()
      if (!trimmed) return null

      const nextId = this.tasks.length > 0
        ? Math.max(...this.tasks.map(t => t.id)) + 1
        : 1

      const newTask = {
        id: nextId,
        title: trimmed,
        completed: false
      }
      this.tasks.push(newTask)
      this._persist()
      return newTask
    },

    deleteTask(id) {
      const index = this.tasks.findIndex(t => t.id === parseInt(id))
      if (index !== -1) {
        const deleted = this.tasks[index]
        this.tasks.splice(index, 1)
        this._persist()
        return deleted
      }
      return null
    },

    toggleComplete(id) {
      const task = this.tasks.find(t => t.id === parseInt(id))
      if (task) {
        task.completed = !task.completed
        this._persist()
        return task.completed
      }
      return null
    }
  }
})