<template>
  <header class="header">
    <div class="header-container">
      <div class="logo">
        <img src="@/assets/logo.png" alt="Logo">
        <span>智能文书系统</span>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'myHeader',
  data() {
    return {
    };
  },
  methods: {

  }
};
</script>

<style scoped>
.header {
  background-color: #001529;
  color: white;
  padding: 10px 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
}

.logo img {
  height: 40px;
  margin-right: 10px;
}

.logo span {
  font-size: 24px;
  font-weight: bold;
}

.navigation ul {
  list-style: none;
  display: flex;
  margin: 0;
  padding: 0;
}

.navigation li {
  margin-left: 20px;
}

.navigation a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.navigation a:hover {
  color: #1890ff;
}

.user-info {
  display: flex;
  align-items: center;
}

.user-info button {
  margin-left: 20px;
  padding: 6px 12px;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.user-info button:hover {
  background-color: #c0392b;
}
</style>