// src/router/index.js (VERSÃO ATUALIZADA)

import { createRouter, createWebHistory } from 'vue-router'

// Imports dos seus componentes
import Login from '../components/login.vue'
import TelaInicial from '../components/telaInicial.vue'
import Chatbot from '../components/chatbot.vue' 
import AbrirChamado from '../components/abrirchamado.vue'

const routes = [
  {
    path: '/',
    name: 'Login',
    component: Login
  },
  {
    path: '/home',
    name: 'Home',
    component: TelaInicial
  },
  {
    path: '/suporte',
    name: 'Suporte',
    component: AbrirChamado // O link "Suporte Técnico" leva para esta tela
  },
  // <<< NOVA ROTA PARA O CHATBOT (IA) >>>
  // O link "assistente virtual" levará para este caminho
  {
    path: '/chatbot-ia',
    name: 'ChatbotIA',
    component: Chatbot
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes
})

export default router