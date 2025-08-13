<template>
  <div class="home-container">
    <header class="main-header">
      <div class="logo">
        <img :src="logoIcon" alt="Coffeebot Icon" />
        <span>COFFEEBOT</span>
      </div>
      <nav class="main-nav">
        <RouterLink to="/suporte">Suporte Técnico</RouterLink>
        <RouterLink to="/outros-servicos">Outros Serviços</RouterLink>
      </nav>
      <div class="user-profile">
        <img :src="userIcon" alt="User Icon" />
      </div>
    </header>

    <main class="dashboard-content">
      <div class="chart-card">
        <h3>Vendas Totais</h3>
        <img :src="chartPie" alt="Gráfico de Pizza" class="chart-placeholder"/>
      </div>
      <div class="chart-card">
        <h3>n sei oque por </h3>
         <img :src="chartBar" alt="Gráfico de Barras" class="chart-placeholder"/>
      </div>
    </main>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';

// --- IMPORTAÇÃO ATUALIZADA COM OS NOMES QUE VOCÊ ESCOLHEU ---
// O código agora busca os arquivos com os nomes exatos que você salvou na pasta assets.
import logoIcon from '../assets/logoCoffeebot.png';
import userIcon from '../assets/iconeUsuario.png';
import chartPie from '../assets/grafico1.png';
import chartBar from '../assets/grafico2.png';
</script>

<style scoped>
/* Os estilos continuam os mesmos de antes */
.home-container {
  width: 100%;
  min-height: 100vh;
  background-color: #f0f2f5;
}

.main-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #fff;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.logo {
  display: flex;
  align-items: center;
  font-weight: bold;
  font-size: 1.5rem;
}
.logo img {
  width: 60px;
  margin-right: 10px;
}

.main-nav a {
  margin: 0 1.5rem;
  text-decoration: none;
  color: #333;
  font-weight: 500;
  font-size: 1.1rem;
}

.user-profile img {
  width: 60px;
  cursor: pointer;
}

.dashboard-content {
  padding: 2rem;
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.chart-card {
  flex: 1;
  min-width: 200px;
  background: #fff;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.chart-card h3 {
  margin-top: 0;
  margin-bottom: 1.5rem;
  font-weight: 600;
}

.chart-placeholder {
  width: 40%;
  height: auto;
}
</style>