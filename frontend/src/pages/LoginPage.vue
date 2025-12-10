<script setup>
import {ref} from 'vue'
import {login} from '../services/auth'
import { useRouter } from 'vue-router'
import LoginImg from '../assets/login-img.png'
import Logo from '../assets/gymfylogo.png'
import { useUserStore } from 'src/stores/userStore'
import { Notify } from 'quasar'
import { QCheckbox } from 'quasar'

defineOptions({
  name: 'LoginPage'
})



const router = useRouter()
const useStore = useUserStore()
const email = ref('')
const senha = ref('')
const rememberMe = ref(false)


if(localStorage.getItem('rememberedEmail')){
  email.value = localStorage.getItem('rememberedEmail')
  rememberMe.value = true
}




const realizarLogin = async () => {
  try {
    const resposta = await login(email.value, senha.value)
    const {user, token} = resposta.data

    useStore.setUser({
      id: user.id,
      nome: user.nome,
      email: user.email,
      token: token
    })

    if(rememberMe.value){
      localStorage.setItem('rememberedEmail', email.value)
    } else{
      localStorage.removeItem('rememberedEmail')
    }
    router.push('/main')
  } catch {
   Notify.create({
  type: 'negative',
  message: 'Erro ao realizar o login',
  position: 'top',
  timeout: 5000

})
  }
}




</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="left">
        <img :src="LoginImg" class="foto">
      </div>
      <div class="right">

        <img :src="Logo" class="logo">

        <h2 class="title">SEJA BEM VINDO</h2>
        <p class="subtitle">Faça login na sua conta.</p>

        <div class="inputs">
          <q-input label="Email" type="email" outlined dense v-model="email" required autofocus/>
          <q-input label="Senha" type="password" outlined dense icon="lock" v-model="senha" aria-required="true"/>
        </div>

        <div class="remembered">
          <label style="font-size: 0.9em;">
             <QCheckbox v-model="rememberMe" />
                    Lembrar de mim
          </label>
        </div>

        <q-btn label="ENTRAR" color="primary" class="btn" @click="realizarLogin"/>

      </div>
    </div>
  </div>
</template>

<style scoped>

.login-page{
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #F2F5F9;
}


.login-card{
  display: flex;
  width: 900px;
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}


.left{
  width: 50%;
}

.foto{
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.right{
  width: 50%;
  padding: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.logo{
  width: 80px;
  margin-bottom: 20px;
}

.title{
  margin: 0;
  font-size: 26px;
  font-weight: 700;
}

.subtitle{
  margin-top: -5px;
  margin-bottom: 30px;
  color: #666;
}

.inputs{
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 25px;
}

.btn{
  width: 100%;
  border-radius: 8px;
  padding: 10px 0;
}
</style>
