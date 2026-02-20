import CreatePostPage from '@/pages/CreatePostPage.vue'
import EditPostPage from '@/pages/EditPostPage.vue'
import HomePage from '@/pages/HomePage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/create-post',
      name: 'create-post',
      component: CreatePostPage,
    },
    {
      path: '/edit-post/:id',
      name: 'edit-post',
      component: EditPostPage,
    },
  ],
})

export default router
