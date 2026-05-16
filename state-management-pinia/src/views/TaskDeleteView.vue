<template>
  <div class="delete-view">
    <p>{{ message }}</p>
    <router-link to="/">← Вернуться к списку</router-link>
  </div>
</template>

<script>
import { useTaskStore } from '../stores/taskStore'

export default {
  data() {
    return {
      message: ''
    }
  },
  created() {
    const store = useTaskStore()
    const id = this.$route.params.id
    const deleted = store.deleteTask(id)
    if (deleted) {
      this.message = `Задача "${deleted.title}" удалена`
    } else {
      this.message = `Задача с id ${id} не найдена`
    }
  }
}
</script>