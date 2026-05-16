<template>
  <div class="complete-view">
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
    const newStatus = store.toggleComplete(id)
    if (newStatus !== null) {
      this.message = `Статус задачи изменился (${newStatus ? 'выполнена' : 'не выполнена'})`
    } else {
      this.message = `Задача с id ${id} not не найдена`
    }
  }
}
</script>