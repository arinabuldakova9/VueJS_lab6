<template>
  <div class="add-view">
    <div class="add-form">
      <input 
        type="text" 
        v-model="newTask" 
        placeholder="Название задачи"
        @keyup.enter="addTask"
      />
      <button @click="addTask">Добавить</button>
    </div>
    <p v-if="message" :class="messageClass">{{ message }}</p>
    <router-link to="/">← Вернуться к списку</router-link>
  </div>
</template>

<script>
import taskStore from '../stores/taskStore'

export default {
  data() {
    return {
      newTask: '',
      message: '',
      messageClass: ''
    }
  },
  methods: {
    addTask() {
      const title = this.newTask.trim()
      if (!title) {
        this.showMessage('Введите название задачи', 'error')
        return
      }
      const newTask = taskStore.addTask(title)
      this.showMessage(`Задача "${newTask.title}" добавлена с id = ${newTask.id}`, 'success')
      this.newTask = ''
    },
    showMessage(msg, type) {
      this.message = msg
      this.messageClass = type
      setTimeout(() => {
        this.message = ''
      }, 3000)
    }
  }
}
</script>

<style scoped>
.add-view {
  padding: 0 1.5rem;
}
.add-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
.add-form input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
}
.add-form button {
  background-color: #3498db;
  color: white;
  border: none;
  padding: 0 20px;
  border-radius: 6px;
  cursor: pointer;
}
.success {
  color: green;
  font-size: 0.9rem;
  margin: 10px 0;
}
.error {
  color: red;
  font-size: 0.9rem;
}
</style>