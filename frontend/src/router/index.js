
import { createRouter, createWebHistory } from 'vue-router';

import Login from '../views/Login.vue';
import Vendas from '../views/Vendas.vue';
import DetalhesVenda from '../views/DetalhesVenda.vue';

const routes = [
    {
        path: '/',
        redirect: '/login'
    },
    {
        path: '/login',
        name: 'Login',
        component: Login
    },
    {
        path: '/vendas',
        name: 'Vendas',
        component: Vendas,
        meta: { requerLogin: true }
    },
    {
        path: '/vendas/:id',
        name: 'DetalhesVenda',
        component: DetalhesVenda,
        meta: { requerLogin: true, papel: 'admin' }
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token');
    const usuario = JSON.parse(localStorage.getItem('usuario') || 'null');

    if (to.meta.requerLogin && !token) {
        return next('/login');
    }

    if (to.meta.papel && usuario?.papel !== to.meta.papel) {
        sessionStorage.setItem(
            'avisoAcessoNegado',
            'Você não tem permissão para acessar os detalhes desta venda.'
        );

        return next('/vendas');
    }

    next();
});

export default router;
