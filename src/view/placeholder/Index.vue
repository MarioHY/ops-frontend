<!--

/////////////////////////////////////           占位页,插入到layout的main中          ////////////////////////////////////////

-->
<script setup lang="ts">
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';

const route = useRoute();
const { t } = useI18n();
</script>

<template>
    <div class="placeholder">
        <h2>{{ t(route.meta.title as string) }}</h2>
        <p>页面开发中...</p>
    </div>
</template>

<style scoped>
.placeholder {
    padding: 60px 20px;
    text-align: center;
    color: #9ca3af;
}
</style>
