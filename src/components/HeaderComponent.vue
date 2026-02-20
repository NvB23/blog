<script setup>
  import { useRouter } from 'vue-router';

  defineProps({
    centerHeader: {
      require: true,
    }
  })

  const router = useRouter();

  function changeToCreatePostPage() {
    router.push('/create-post')
  }
</script>

<template>
  <header class="bg-blue-500 text-white p-3">
    <div v-if="centerHeader == true" class="max-w-4xl mx-auto flex items-center justify-center">
      <RouterLink to="/">
        <h1 class="text-2xl font-bold cursor-pointer">MySimpleBlog</h1>
      </RouterLink>
    </div>
    <div v-else>
      <div class="max-w-4xl mx-auto flex items-center justify-between">
        <h1 class="text-2xl font-bold">MySimpleBlog</h1>
        <button @click="changeToCreatePostPage()" class="text-md bg-white text-blue-500 font-semibold px-3 py-2 rounded-lg cursor-pointer hover:bg-gray-200 transition">Fazer um Post</button>
      </div>
    </div>
  </header>
</template>
