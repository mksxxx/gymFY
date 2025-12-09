import MainLayout from 'layouts/MainLayout.vue'
import LayoutDefault from 'src/layouts/LayoutDefault.vue'

const routes = [
  {
    path: '/',
    name: "Login",
    component: () => import('pages/LoginPage.vue'),
    meta: {layout: MainLayout}
  },{
    path: '/main',
    name: "main",
    component: () => import('pages/.vue'),
    meta: {layout: LayoutDefault}
  },
   {
    path: '/teste',
    name: "Teste",
    component: () => import('pages/TestePage.vue'),
    meta: {layout: MainLayout}
  },


  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
