import { defineStore } from "pinia";

export const usePostsStore = defineStore("post", {
  state: () => (
    {
      posts: [
        {
          id: 1,
          title: "Que dia Lagal!!!",
          content: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima."
      },
      {
        id: 2,
        title: "Hora de CODAR Bro...",
        content: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima."
      },
      {
        id: 3,
        title: "Olha o que ele fez 😮",
        content: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima."
      },
      {
        id: 4,
        title: "Java é a solução",
        content: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima."
      },
      {
        id: 5,
        title: "Você sabia disso?",
        content: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima."
      },
      {
        id: 6,
        title: "Neymar na copa???",
        content: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Facilis pariatur quasi nisi unde dignissimos maiores, quo optio laboriosam, at aliquid sapiente nulla asperiores tenetur laudantium eligendi amet veritatis qui minima."
      },
      ]
    }
  ),
  actions: {
    removePost(idForRemove) {
      this.posts = this.posts.filter(p => p.id !== idForRemove);
    },

    addPost(post) {
      this.posts.push({
        id: this.posts.length + 1,
        title: post.title,
        content: post.content
      })
    },

    editPost(id, post) {
      const index = this.posts.findIndex(p => p.id == id);
      const postEdit = this.posts[index];
      postEdit.title = post.title;
      postEdit.content = post.content;
    },

    getPost(idFromRoute) {
      const index = this.posts.findIndex(p => p.id == idFromRoute);
      return this.posts[index];
    },
  }
});
