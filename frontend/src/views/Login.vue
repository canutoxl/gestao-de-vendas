<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../services/api';
const email = ref(''); const senha = ref(''); const erro = ref(''); const carregando = ref(false);
const router = useRouter(); const route = useRoute();
if (route.query.expirada) erro.value = 'Sua sessão expirou. Entre novamente.';
async function entrar() {
  erro.value = '';
  if (!email.value.trim() || !senha.value) { erro.value = 'Preencha e-mail e senha.'; return; }
  carregando.value = true;
  try { const { data } = await api.post('/auth/login', { email: email.value, senha: senha.value });
    localStorage.setItem('token', data.token); localStorage.setItem('usuario', JSON.stringify(data.usuario)); await router.push('/vendas');
  } catch (e) { erro.value = e.response?.data?.mensagem || 'Não foi possível entrar. Verifique a API.'; }
  finally { carregando.value = false; }
}
</script>
<template><main class="login-page"><section class="login-card"><div class="brand-mark">GV</div><p class="eyebrow">PAINEL ADMINISTRATIVO</p><h1>Gestão de Vendas</h1><p class="muted">Entre com seus dados para continuar.</p>
<form @submit.prevent="entrar"><label>E-mail</label><input v-model="email" type="email" placeholder="seu@email.com" autocomplete="username"><label>Senha</label><input v-model="senha" type="password" placeholder="Sua senha" autocomplete="current-password"><p v-if="erro" class="error">{{ erro }}</p><button class="primary full" :disabled="carregando">{{ carregando ? 'Entrando...' : 'Entrar no sistema' }}</button></form>
<p class="login-foot">Acesso restrito a usuários cadastrados</p></section></main></template>
