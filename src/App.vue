<template>
  <div class="flex flex-col min-h-screen">
    <Header />
    <Navbar />
    <main class="grow">
      <RouterView/>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import { RouterView } from 'vue-router'
import Header from '@/components/Header.vue'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
</script>
