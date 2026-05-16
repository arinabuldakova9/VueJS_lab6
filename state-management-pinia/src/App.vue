<template>
  <div class="app">
    <div class="top-bar"></div>
    <h1 class="title">ToDo List</h1>
    
    <nav class="nav">
      <router-link to="/">Главная</router-link> |
      <router-link to="/add">Добавить задачу</router-link> |
      <router-link to="/about">О нас</router-link>
    </nav>

    <router-view />
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  box-sizing: border-box;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
}

body {
  margin: 0;
  background: white;
}

.app {
  width: 100%;
  min-height: 100vh;
}

.top-bar {
  background-color: #1e1e2f;
  height: 40px;
  width: 100%;
}

.title {
  margin: 20px 0 0 20px;
  font-size: 1.8rem;
  font-weight: 500;
  color: #1e1e2f;
}

.nav {
  margin: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid #eee;
}

.nav a {
  text-decoration: none;
  color: #3498db;
  margin: 0 5px;
}

.nav a.router-link-active {
  font-weight: bold;
  color: #1e1e2f;
}
</style>
