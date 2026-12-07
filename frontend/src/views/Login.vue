
<script setup>
import { ref } from 'vue';
import axios from 'axios';
import { useRouter } from 'vue-router';

const router = useRouter();
const email = ref('');
const senha = ref('');
const erro = ref('');
const sucesso = ref('');

async function fazerLogin() {
    erro.value = '';
    sucesso.value = '';

    try {
        const resposta = await axios.post(
            'http://localhost:3000/api/auth/login',
            {
                email: email.value,
                senha: senha.value
            }
        );

        // Salvar o token e os dados do usuário
        localStorage.setItem('token', resposta.data.token);
        localStorage.setItem(
            'usuario',
            JSON.stringify(resposta.data.usuario)
        );

        router.push('/vendas');

        sucesso.value = `Bem-vindo, ${resposta.data.usuario.nome}!`;

        senha.value = '';
    } catch (error) {
        erro.value = error.response?.data?.mensagem
            || 'Não foi possível conectar ao servidor.';
    }
}
</script>

<template>
    <div class="login-container">
        <div class="login-card">
            <h1>Gestão de Vendas</h1>
            <p>Entre com seus dados para continuar</p>

            <form @submit.prevent="fazerLogin">
                <label>Email</label>
                <input
                    v-model="email"
                    type="email"
                    placeholder="Digite seu email"
                    required
                />

                <label>Senha</label>
                <input
                    v-model="senha"
                    type="password"
                    placeholder="Digite sua senha"
                    required
                />

                <p v-if="erro" class="erro">{{ erro }}</p>
                <p v-if="sucesso" class="sucesso">{{ sucesso }}</p>

                <button type="submit">Entrar</button>
            </form>
        </div>
    </div>
</template>

<style scoped>
.login-container {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #f1f5f9;
    font-family: Arial, sans-serif;
}

.login-card {
    background: white;
    padding: 40px;
    border-radius: 12px;
    width: 350px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

h1 {
    color: #1e293b;
    text-align: center;
}

p {
    color: #64748b;
    text-align: center;
    margin-bottom: 25px;
}

label {
    display: block;
    margin-bottom: 6px;
    color: #334155;
}

input {
    width: 100%;
    padding: 12px;
    margin-bottom: 18px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    box-sizing: border-box;
}

button {
    width: 100%;
    padding: 12px;
    background: #2563eb;
    color: white;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-size: 16px;
}

button:hover {
    background: #1d4ed8;
}

.erro {
    color: #dc2626;
}

.sucesso {
    color: #16a34a;
}
</style>
