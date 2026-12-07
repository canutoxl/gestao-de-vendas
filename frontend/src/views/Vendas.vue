
<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const router = useRouter();

const vendas = ref([]);
const erro = ref('');
const carregando = ref(true);

const aviso = ref(
    sessionStorage.getItem('avisoAcessoNegado') || ''
);

sessionStorage.removeItem('avisoAcessoNegado');

const usuario = JSON.parse(localStorage.getItem('usuario') || 'null');

async function carregarVendas() {
    try {
        const token = localStorage.getItem('token');

        const resposta = await axios.get(
            'http://localhost:3000/api/vendas',
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        vendas.value = resposta.data;
    } catch (error) {
        erro.value = error.response?.data?.mensagem
            || 'Erro ao carregar as vendas.';

        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            router.push('/login');
        }
    } finally {
        carregando.value = false;
    }
}

function sair() {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    router.push('/login');
}

function verDetalhes(id) {
    router.push(`/vendas/${id}`);
}

onMounted(carregarVendas);
</script>

<template>
    <div class="pagina">
        <header>
            <div>
                <h1>Gestão de Vendas</h1>
                <p v-if="usuario">
                    Olá, {{ usuario.nome }} ({{ usuario.papel }})
                </p>
            </div>

            <button @click="sair">Sair</button>
        </header>

        <main>
            <p v-if="aviso" class="aviso">{{ aviso }}</p>

            <h2>Lista de Vendas</h2>

            <p v-if="carregando">Carregando vendas...</p>
            <p v-else-if="erro" class="erro">{{ erro }}</p>

            <table v-else>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Cliente</th>
                        <th>Valor</th>
                        <th>Data</th>
                        <th v-if="usuario?.papel === 'admin'">
                            Vendedor
                        </th>
                        <th v-if="usuario?.papel === 'admin'">Ações</th>
                    </tr>
                </thead>

                <tbody>
                    <tr v-for="venda in vendas" :key="venda.id">
                        <td>{{ venda.id }}</td>
                        <td>{{ venda.cliente }}</td>
                        <td>
                            {{ Number(venda.valor).toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                            }) }}
                        </td>
                        <td>
                            {{ new Date(venda.data).toLocaleDateString('pt-BR') }}
                        </td>
                        <td v-if="usuario?.papel === 'admin'">
                            {{ venda.vendedor }}
                        </td>
                        <td v-if="usuario?.papel === 'admin'">
                            <button @click="verDetalhes(venda.id)">
                                Ver detalhes
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>

            <p v-if="!carregando && !erro && vendas.length === 0">
                Nenhuma venda encontrada.
            </p>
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

header h1 {
    margin: 0;
}

header p {
    margin-bottom: 0;
}

button {
    background: #2563eb;
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 6px;
    cursor: pointer;
}

main {
    padding: 35px;
}

table {
    width: 100%;
    border-collapse: collapse;
    background: white;
}

th, td {
    padding: 14px;
    text-align: left;
    border-bottom: 1px solid #e2e8f0;
}

th {
    background: #e2e8f0;
    color: #1e293b;
}

.erro {
    color: #dc2626;
}

.aviso {
    background: #fee2e2;
    color: #b91c1c;
    padding: 14px;
    border-radius: 6px;
    margin-bottom: 20px;
    font-weight: bold;
}
</style>
