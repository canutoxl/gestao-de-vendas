
<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const venda = ref(null);
const erro = ref('');
const carregando = ref(true);

async function carregarVenda() {
    try {
        const token = localStorage.getItem('token');

        const resposta = await axios.get(
            `http://localhost:3000/api/vendas/${route.params.id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        venda.value = resposta.data;
    } catch (error) {
        erro.value = error.response?.data?.mensagem
            || 'Erro ao carregar os detalhes da venda.';

        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            router.push('/login');
        }
    } finally {
        carregando.value = false;
    }
}

function voltar() {
    router.push('/vendas');
}

onMounted(carregarVenda);
</script>

<template>
    <div class="pagina">
        <header>
            <h1>Detalhes da Venda</h1>
            <button @click="voltar">Voltar</button>
        </header>

        <main>
            <p v-if="carregando">Carregando detalhes...</p>

            <p v-else-if="erro" class="erro">
                {{ erro }}
            </p>

            <div v-else-if="venda" class="card">
                <h2>Venda #{{ venda.id }}</h2>

                <p><strong>Cliente:</strong> {{ venda.cliente }}</p>

                <p>
                    <strong>Valor:</strong>
                    {{ Number(venda.valor).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL'
                    }) }}
                </p>

                <p>
                    <strong>Data:</strong>
                    {{ new Date(venda.data).toLocaleDateString('pt-BR') }}
                </p>

                <p><strong>Vendedor:</strong> {{ venda.vendedor }}</p>

                <p><strong>Email do vendedor:</strong> {{ venda.email_vendedor }}</p>
            </div>
        </main>
    </div>
</template>

<style scoped>
.pagina {
    min-height: 100vh;
    background: #f1f5f9;
    font-family: Arial, sans-serif;
}

header {
    background: #1e293b;
    color: white;
    padding: 20px 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

main {
    padding: 35px;
}

.card {
    background: white;
    padding: 25px;
    border-radius: 8px;
    max-width: 600px;
}

.card p {
    margin: 18px 0;
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 6px;
    cursor: pointer;
}

.erro {
    color: #dc2626;
}
</style>
