<script setup>
import ContainerManipulePost from '@/components/ContainerManipulePost.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';


</script>

<template>
  <div class="min-h-screen bg-gray-200">
    <HeaderComponent :centerHeader="true" />
    <div class="w-full px-10 md:px-10 lg:px-130 mt-30 flex items-center justify-center">
      <ContainerManipulePost :toEdit="false" />
    </div>
  </div>
</template>
