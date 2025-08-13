<template>
  <div class="login-container">
    <div class="brand-panel">
      <div class="brand-content">
        <h1>COFFEEBOT</h1>
        <div class="logo">
          <img :src="logoIcon" alt="Coffeebot Logo Graphic" />
        </div>
      </div>
    </div>

    <div class="form-panel">
      <form @submit.prevent="irParaTelaInicial" class="login-form">
        <h2>LOG IN</h2>
        <div class="input-group">
          <input type="email" placeholder="Email" />
        </div>
        <div class="input-group">
          <input type="password" placeholder="Senha" />
        </div>
        <button type="submit" class="login-button">ACESSAR</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router';


import logoIcon from '../assets/logoCoffeebot.png';


const router = useRouter();


const irParaTelaInicial = () => {
  console.log('Botão Acessar clicado. Redirecionando para a tela inicial...');
  
  // Usa o roteador para navegar para a rota '/home'
  router.push('/home');
};
</script>

<style scoped>
/* Os estilos não mudam */
.login-container {
  display: flex;
  width: 100vw;
  height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
.brand-panel {
  width: 50%;
  background: linear-gradient(to bottom right, #4a2e1d, #c56e2e);
  color: white;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 40px;
  text-align: center;
}
.brand-content h1 {
  font-size: 4rem;
  margin-bottom: 2rem;
  font-weight: 600;
  letter-spacing: 2px;
}
.logo-graphic img {
  width: 250px;
  opacity: 0.8;
}
.form-panel {
  width: 50%;
  background-color: #ffffff;
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-form {
  width: 350px;
}
.login-form h2 {
  font-size: 1.2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 2rem;
  letter-spacing: 1px;
}
.input-group {
  margin-bottom: 1.5rem;
}
.input-group input {
  width: 100%;
  padding: 15px;
  border: 1px solid #d9d9d9;
  border-radius: 4px;
  font-size: 1rem;
}
.login-button {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 4px;
  background-color: #f47b20;
  color: white;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
}
.login-button:hover {
  background-color: #d86713;
}
</style>