<script setup lang="ts">
import Aside from './components/Aside.vue';
import Footer from './components/Footer.vue';
import Header from './components/Header.vue';
</script>

<template>
    <div class="common-layout">
        <el-container class="el-container">
            <el-aside>
                <Aside>
                    <slot name="Aside"></slot>
                </Aside>
            </el-aside>
            <el-container class="el-container_el-container">
                <el-header>
                    <Header>
                        <slot name="Header"></slot>
                    </Header>
                </el-header>
                <el-main>
                    <!-- Main -->
                    <!-- 标记子组件渲染到main -->
                    <router-view></router-view>
                </el-main>
                <el-footer>
                    <Footer>
                        <slot name="Footer"></slot>
                    </Footer>
                </el-footer>
            </el-container>
        </el-container>
    </div>
</template>

<style scoped lang="scss">
// 新版本改为use了
@use './index.scss';
// .el-container {
//     height: $full-height;
//     width: $full-width;
//     // 子代只会继承文字样式类
//     &_el-container {
//         // &会替换成.el-container，编译后就是.el-container_el-container
//         // 右侧列布局
//         display: flex;
//         flex-direction: column;
//     }
// }
</style>
