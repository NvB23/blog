<script setup>
import router from '@/router';
import { usePostsStore } from '@/stores/post';
import { computed, reactive } from 'vue';

  const post = reactive({
    title: '',
    content: ''
  });

  const isValidButton = computed(() => {
    return post.title === '' || post.content === '';
  })

  function addPost() {
    usePostsStore().addPost(post);
    router.push("/")
  }
</script>

<template>
  <div class="w-full h-auto p-8 rounded-2xl shadow-xl flex flex-col items-start justify-items-start bg-white">
    <h1 class="text-left text-blue-600 text-3xl">Criar Um Post</h1>
    <form class="w-full h-full" @submit.prevent="addPost">
      <div class="flex flex-col gap-0.5 mt-5">
        <label for="title">Título do Post</label>
        <input v-model="post.title" class="w-full h-8 p-2 border-2 rounded-sm border-blue-600 font-light focus:outline-none" name="title" placeholder="Digite o título do post..." type="text">
      </div>
      <div class="flex flex-col gap-0.5 mt-5">
        <label for="title">Título do Post</label>
        <textarea v-model="post.content" class="w-full h-20 p-2 border-2 rounded-sm border-blue-600 font-light focus:outline-none" name="title" placeholder="Digite o título do post..." type="text" />
      </div>
      <button :disabled="isValidButton" class="w-full h-8 p-2 mt-5 rounded-sm cursor-pointer bg-blue-600 flex items-center justify-center text-white disabled:cursor-not-allowed disabled:bg-gray-500">Criar</button>
    </form>
  </div>
</template>
