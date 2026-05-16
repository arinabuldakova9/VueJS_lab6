<template>
  <div class="task-item">
    <input 
      type="checkbox" 
      :checked="task.completed"
      @change="$emit('toggle', task.id)"
    />
    <span :class="{ completed: task.completed }">{{ task.title }}</span>
    <div class="actions">
      <router-link :to="`/task/${task.id}`">Детали</router-link>
      <router-link :to="`/task/${task.id}/complete`">Изменить статус</router-link>
      <router-link :to="`/task/${task.id}/delete`">Удалить</router-link>
    </div>
  </div>
</template>

<script>
export default {
  props: ['task'],
  emits: ['toggle']
}
</script>

<style scoped>
.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
  background: #fff;
}
.task-item input {
  width: 18px;
  height: 18px;
}
.task-item span {
  flex: 1;
  font-size: 1rem;
}
.completed {
  text-decoration: line-through;
  color: #888;
}
.actions {
  display: flex;
  gap: 12px;
}
.actions a {
  color: #3498db;
  text-decoration: none;
  font-size: 0.85rem;
}
.actions a:hover {
  text-decoration: underline;
}
</style>