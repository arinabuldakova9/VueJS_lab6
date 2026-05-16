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
import { useTaskStore } from '../stores/taskStore'
import TaskItem from '../components/TaskItem.vue'

export default {
  components: { TaskItem },
  computed: {
    tasks() {
      return useTaskStore().tasks
    }
  },
  methods: {
    toggleTask(id) {
      const store = useTaskStore()
      store.toggleComplete(id)
    }
  },
  mounted() {
    useTaskStore().loadTasks()
  }
}
</script>

<style scoped>
.home { padding: 0 1.5rem; }
.empty-message { text-align: center; padding: 2rem; color: #888; }
</style>