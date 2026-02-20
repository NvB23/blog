<script setup>
  import HeaderComponent from '@/components/HeaderComponent.vue';
  import PostComponent from '@/components/PostComponent.vue';
import router from '@/router';
  import { usePostsStore } from '@/stores/post';


  const postsStore = usePostsStore();

  function deletePost(id) {
    postsStore.removePost(id)
  }

  function editPost(id) {
    router.push(`/edit-post/${id}`)
  }

</script>

<template>
  <div class="min-h-screen bg-gray-200">
    <HeaderComponent :centerHeader="false" />
    <div class="h-auto flex items-center justify-center py-16 px-10 lg:px-40 flex-col gap-7">
      <div class="flex items-center justify-center w-full h-full m-50" v-if="postsStore.posts.length == 0">
        <span class="text-xl text-blue-500">Sem Posts por Aqui</span>
      </div>
      <div class="w-full" v-else v-for="post in postsStore.posts" :key="post.id">
        <PostComponent :post="post" @deletePost="deletePost" @editPost="editPost" />
      </div>
    </div>
  </div>
</template>
