const STORAGE_KEY = 'todo_tasks'

export default {
  getTasks() {
    const tasks = localStorage.getItem(STORAGE_KEY)
    return tasks ? JSON.parse(tasks) : []
  },

  saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  },

  addTask(title) {
    const tasks = this.getTasks()
    const nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1
    const newTask = {
      id: nextId,
      title: title.trim(),
      completed: false
    }
    tasks.push(newTask)
    this.saveTasks(tasks)
    return newTask
  },

  findTask(id) {
    const tasks = this.getTasks()
    return tasks.find(t => t.id === parseInt(id))
  },

  deleteTask(id) {
    let tasks = this.getTasks()
    tasks = tasks.filter(t => t.id !== parseInt(id))
    this.saveTasks(tasks)
  },

  toggleComplete(id) {
    const tasks = this.getTasks()
    const task = tasks.find(t => t.id === parseInt(id))
    if (task) {
      task.completed = !task.completed
      this.saveTasks(tasks)
      return task.completed
    }
    return null
  },

  getAllTasks() {
    return this.getTasks()
  }
}