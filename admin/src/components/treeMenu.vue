
<template>
    <div>
      <el-menu-item v-for="item in list?.filter(s => s.children == null)" :index=item.index :key="item">
        <template #title>
            <el-icon> <list /></el-icon>
            <span>{{ item.name }}</span>
        </template>
    </el-menu-item>
    <!-- sub-item -->
    <el-sub-menu v-for="item in list?.filter(s => s.children != null)" :index=item.index :key="item">
        <template #title>
            <el-icon><icon-menu /></el-icon>
            <span>{{ item.name }}</span>
        </template>
        <!-- 递归带有子级的子级菜单 -->
        <TreeMenu :list="item.children"></TreeMenu>
    </el-sub-menu>
    </div>
</template>

<script lang="ts" setup>
import { List, Menu as IconMenu } from '@element-plus/icons-vue';
import { defineProps } from 'vue';
import { TreeMoudel } from '../class/TreeMoudel';
const props = defineProps({
  list: Array as ()=>Array<TreeMoudel>
})


</script>