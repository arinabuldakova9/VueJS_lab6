<template>
  <div class="home">
    <div v-if="tasks.length" class="tasks-list">
      <TaskItem 
        v-for="task in tasks" 
        :key="task.id" 
        :task="task"
        @toggle="toggleTask"
      />
    </div>
    <div v-else class="empty-message">Нет задач. Добавьте первую!</div>
  </div>
</template>

<script>
import TaskItem from '../components/TaskItem.vue'
import taskStore from '../stores/taskStore'

export default {
  components: { TaskItem },
  data() {
    return {
      tasks: []
    }
  },
  methods: {
    loadTasks() {
      this.tasks = taskStore.getAllTasks()
    },
    toggleTask(id) {
      taskStore.toggleComplete(id)
      this.loadTasks()
    }
  },
  mounted() {
    this.loadTasks()
  }
}
</script>

<style scoped>
.home {
  padding: 0 1.5rem;
}
.tasks-list {
  margin-top: 10px;
}
.empty-message {
  text-align: center;
  padding: 2rem;
  color: #888;
}
</style>