<script setup lang="ts">
import Aside from './components/Aside.vue';
import Footer from './components/Footer.vue';
import Header from './components/Header.vue';
import Main from './components/Main.vue';
</script>

<template>
    <div class="common-layout">
        <el-container class="el-container">
            <Aside></Aside>
            <el-container class="el-container_el-container">
                <Header></Header>
                <Main></Main>
                <Footer></Footer>
            </el-container>
        </el-container>
    </div>
</template>

<style scoped lang="scss">
.el-container {
    /*
  100%只是填满店当前的元素,就是会受限于父元素
  vh不会受限于父元素
   */
    height: 100vh;
    width: 100vw;
}

.el-container_el-container {
    /* 弹性布局 */
    /* 右侧列布局 */
    display: flex;
    flex-direction: column;
}
</style>
