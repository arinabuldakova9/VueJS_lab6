<template>
  <div class="delete-view">
    <p>{{ message }}</p>
    <router-link to="/">← Вернуться к списку</router-link>
  </div>
</template>

<script>
import taskStore from '../stores/taskStore'

export default {
  data() {
    return {
      message: ''
    }
  },
  created() {
    const id = this.$route.params.id
    const task = taskStore.findTask(id)
    if (task) {
      taskStore.deleteTask(id)
      this.message = `Задача "${task.title}" удалена`
    } else {
      this.message = `Задача с id ${id} не найдена`
    }
  }
}
</script>

<style scoped>
.delete-view {
  padding: 1.5rem;
  font-size: 1.2rem;
}
</style>