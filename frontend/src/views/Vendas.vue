<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { LogOut, ShoppingBag, ShieldCheck, UserRound, ArrowUpRight } from 'lucide-vue-next';
import api from '../services/api';
const router = useRouter(); const route = useRoute();
const usuario = JSON.parse(localStorage.getItem('usuario') || 'null');
const vendas = ref([]); const carregando = ref(true); const erro = ref('');
const moeda = v => Number(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const dataBR = v => new Date(`${String(v).slice(0,10)}T12:00:00`).toLocaleDateString('pt-BR');
async function carregar() { try { const {data}=await api.get('/vendas'); vendas.value=data; } catch(e) { erro.value=e.response?.data?.mensagem || 'Erro ao carregar vendas.'; } finally { carregando.value=false; } }
function sair(){localStorage.removeItem('token');localStorage.removeItem('usuario');router.push('/login');}
onMounted(carregar);
</script>
<template><div class="app-shell"><header class="topbar"><div class="brand"><span class="brand-mark small">GV</span><span>Gestão de Vendas</span></div><div class="user-area"><div class="user-avatar"><UserRound :size="18"/></div><div class="user-info"><strong>{{ usuario?.nome }}</strong><span>{{ usuario?.papel === 'admin' ? 'Administrador' : 'Vendedor' }}</span></div><button class="icon-button" @click="sair" title="Sair"><LogOut :size="18"/></button></div></header>
<main class="content"><div class="page-heading"><div><p class="eyebrow">VISÃO GERAL</p><h1>Lista de Vendas</h1><p class="muted">{{ usuario?.papel === 'admin' ? 'Acompanhe todas as vendas cadastradas.' : 'Acompanhe suas vendas registradas.' }}</p></div><div class="role-pill"><ShieldCheck :size="16"/> {{ usuario?.papel === 'admin' ? 'Acesso administrador' : 'Acesso vendedor' }}</div></div>
<div v-if="route.query.acesso" class="notice">Você não tem permissão para acessar os detalhes de uma venda.</div>
<section class="stat-grid"><article class="stat-card"><div class="stat-icon"><ShoppingBag :size="20"/></div><span>Vendas exibidas</span><strong>{{ vendas.length }}</strong></article><article class="stat-card"><div class="stat-icon green"><ArrowUpRight :size="20"/></div><span>Valor total</span><strong>{{ moeda(vendas.reduce((s,v)=>s+Number(v.valor),0)) }}</strong></article></section>
<section class="panel"><div class="panel-heading"><div><h2>Vendas recentes</h2><p class="muted">Registros disponíveis para seu perfil</p></div><span class="count-tag">{{ vendas.length }} registros</span></div>
<div v-if="carregando" class="empty">Carregando vendas...</div><div v-else-if="erro" class="error-box">{{ erro }}</div><div v-else-if="!vendas.length" class="empty">Nenhuma venda encontrada.</div><div v-else class="table-wrap"><table><thead><tr><th>VENDA</th><th>CLIENTE</th><th>DATA</th><th>VENDEDOR</th><th>VALOR</th><th v-if="usuario?.papel==='admin'">AÇÃO</th></tr></thead><tbody><tr v-for="v in vendas" :key="v.id"><td class="id-cell">#{{ String(v.id).padStart(4,'0') }}</td><td class="client-cell">{{ v.cliente }}</td><td>{{ dataBR(v.data) }}</td><td>{{ v.vendedor_nome }}</td><td class="value-cell">{{ moeda(v.valor) }}</td><td v-if="usuario?.papel==='admin'"><button class="detail-button" @click="router.push(`/vendas/${v.id}`)">Detalhes <ArrowUpRight :size="14"/></button></td></tr></tbody></table></div></section><p class="footer-note">Sistema acadêmico • Programação Web — M3</p></main></div></template>
