import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AddTaskView from '../views/AddTaskView.vue'
import TaskDetailView from '../views/TaskDetailView.vue'
import TaskDeleteView from '../views/TaskDeleteView.vue'
import TaskCompleteView from '../views/TaskCompleteView.vue'
import AboutView from '../views/AboutView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/add', name: 'add', component: AddTaskView },
  { path: '/task/:id', name: 'taskDetail', component: TaskDetailView },
  { path: '/task/:id/delete', name: 'taskDelete', component: TaskDeleteView },
  { path: '/task/:id/complete', name: 'taskComplete', component: TaskCompleteView },
  { path: '/about', name: 'about', component: AboutView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router