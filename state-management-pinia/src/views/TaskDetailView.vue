<template>
  <div class="detail">
    <div v-if="task" class="card">
      <h3>Задача #{{ task.id }}</h3>
      <p><strong>Название:</strong> {{ task.title }}</p>
      <p><strong>Статус:</strong> {{ task.completed ? 'Выполнена' : 'Не выполнена' }}</p>
    </div>
    <div v-else>
      <p>Задача не найдена</p>
    </div>
    <router-link to="/">← На главную</router-link>
  </div>
</template>

<script>
import { useTaskStore } from '../stores/taskStore'

export default {
  data() {
    return {
      task: null
    }
  },
  created() {
    const store = useTaskStore()
    const id = this.$route.params.id
    this.task = store.getTaskById(id)
  }
}
</script>

<style scoped>
.detail { padding: 1.5rem; }
.card { background: #f9f9f9; border-left: 4px solid #3498db; padding: 1rem; margin-bottom: 1rem; }
</style>