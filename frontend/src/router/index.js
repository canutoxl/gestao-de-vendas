import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import Vendas from '../views/Vendas.vue';
import DetalheVenda from '../views/DetalheVenda.vue';
const router = createRouter({ history: createWebHistory(), routes: [
  { path: '/', redirect: '/vendas' }, { path: '/login', component: Login, meta: { publica: true } },
  { path: '/vendas', component: Vendas, meta: { papeis: ['vendedor','admin'] } },
  { path: '/vendas/:id', component: DetalheVenda, meta: { papeis: ['admin'] } }
]});
router.beforeEach((to) => {
  const token = localStorage.getItem('token');
  const usuario = JSON.parse(localStorage.getItem('usuario') || 'null');
  if (!to.meta.publica && !token) return { path: '/login' };
  if (to.meta.papeis && (!usuario || !to.meta.papeis.includes(usuario.papel))) return { path: '/vendas', query: { acesso: 'negado' } };
  if (to.path === '/login' && token) return '/vendas';
});
export default router;
