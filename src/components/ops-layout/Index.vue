<script setup lang="ts">
import Layout from '@/layout/Index.vue';
import Aside from '@/components/ops-layout/aside/Index.vue';
import Header from '@/components/ops-layout/header/Index.vue';
import Footer from '@/components/ops-layout/footer/Index.vue';
</script>
<template>
    <Layout>
        <template #Aside>
            <Aside></Aside>
        </template>
        <template #Header>
            <Header></Header>
        </template>
        <template #Footer>
            <Footer></Footer>
        </template>
    </Layout>
</template>
