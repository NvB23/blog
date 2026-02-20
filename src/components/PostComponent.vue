<script setup>
  defineProps({
    post: {
      type: Object,
      require: true
    }
  });

  const emit = defineEmits(['deletePost', 'editPost']);

  function deletePost(id) {
    emit('deletePost', id)
  }

  function editPost(id) {
    emit('editPost', id)
  }
</script>

<template>
  <div class="w-full bg-white h-auto min-h-50 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition duration-300">
    <div class="bg-blue-500 rounded-t-2xl h-13 p-3 flex gap-5 items-center justify-between">
      <h1 class="text-white text-md lg:text-2xl font-bold">{{ post.title }}</h1>
      <section class="flex items-center justify-center gap-3">
        <button @click="deletePost(post.id)" class="bg-white rounded-full p-1 h-8 w-8 cursor-pointer hover:bg-gray-200 flex items-center justify-center"><img src="/images/trash.png" alt="Lixeira"></button>
        <button @click="editPost(post.id)" class="bg-white rounded-full p-1 h-8 w-8 cursor-pointer hover:bg-gray-200 flex items-center justify-center"><img src="/images/edit.png" alt="Lápis"></button>
      </section>
    </div>

    <section class="flex flex-col w-full justify-between gap-7">
      <div class="p-3">
        <p class="font-normal">{{ post.content }}</p>
      </div>
      <div class="w-full h-15 p-3 border-t border-blue-500 flex items-center justify-between">
        <div class="flex gap-2 items-center ml-5 border border-blue-500 py-1 px-2 rounded-2xl">
          <img class="h-7 cursor-pointer" src="/images/disable-like.png" alt="Gostei">
          <span>50</span>
        </div>
      </div>
    </section>
  </div>
</template>
