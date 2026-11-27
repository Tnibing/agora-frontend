<template>
  <!-- The title link is stretched over the whole card, so clicking anywhere opens the post. -->
  <div class="news-card relative cursor-pointer transition duration-300 md:hover:scale-102 hover:shadow-xl has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-gold">
    <div class="mb-4">
      <h2 :class="headlineClass">
        <RouterLink :to="link" class="hover:text-gold focus:outline-none after:absolute after:inset-0 after:content-['']">{{ title }}</RouterLink>
      </h2>
      <p v-if="author" class="text-sm uppercase text-gray-600 mt-1">{{ author }}</p>
      <div v-if="tags && tags.length > 0" class="flex flex-wrap gap-2 mt-2">
        <span
          v-for="tag in tags"
          :key="tag.name"
          class="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white"
          :style="{ backgroundColor: tag.color }"
        >
          {{ tag.name }}
        </span>
      </div>
    </div>
    <figure v-if="imageSrc" class="my-4">
      <img :src="imageSrc" :alt="imageAlt" class="w-full h-auto rounded" />
      <figcaption v-if="caption" class="text-sm text-center mt-2 italic">{{ caption }}</figcaption>
    </figure>
    <div class="card-body rich-text" v-html="content"></div>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  title: { type: String, required: true },
  author: { type: String, default: '' },
  content: { type: String, required: true },
  imageSrc: { type: String, default: '' },
  imageAlt: { type: String, default: '' },
  caption: { type: String, default: '' },
  link: { type: String, default: '/noticia-detalle' },
  headlineClass: { type: String, default: 'text-3xl font-bold uppercase' },
  tags: { type: Array, default: () => [] }
})
</script>
<style scoped>
/* Links written inside the description stay clickable above the card-wide link. */
.card-body :deep(a) {
  position: relative;
  z-index: 1;
}
</style>
