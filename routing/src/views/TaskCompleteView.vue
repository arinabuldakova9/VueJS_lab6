<template>
  <div class="complete-view">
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
    const newStatus = taskStore.toggleComplete(id)
    if (newStatus !== null) {
      this.message = `Статус задачи изменился (${newStatus ? 'выполнена' : 'не выполнена'})`
    } else {
      this.message = `Задача с id ${id} не найдена`
    }
  }
}
</script>

<style scoped>
.complete-view {
  padding: 1.5rem;
  font-size: 1.2rem;
}
</style>