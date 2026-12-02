<template>
    <div class="common-layout">
      <el-container>
        <el-aside width="200px" class="aside">
            <el-row>
                  <el-col :span="24">
                <div class="logo">
                  <div class="logo-img">
                      <el-image style="width: 48px; height: 48px" :src="url" fit="fit" />
                  </div>
                  <div class="logo-letter">ZhaoxiAdmin</div>
                </div>
          <el-menu
            default-active="2"
            background-color="none"
            text-color="#fff"
            style="border: none;"
            class="el-menu-vertical-demo menu"
            router
            @open="handleOpen"
            @close="handleClose"
            @select="handleSelect"
          >
            <el-menu-item index='/desktop'>
                <template #title>
                  <el-icon>
                    <list />
                  </el-icon>
                  <span>工作台</span>
                </template>
              </el-menu-item>
              <el-menu-item index='/personcenter'>
                <template #title>
                  <el-icon>
                    <list />
                  </el-icon>
                  <span>信息编辑</span>
                </template>
              </el-menu-item>
              <tree-menu :list="res"></tree-menu>
          </el-menu>
        </el-col>
      </el-row>
        </el-aside>
        <el-container>
          <el-header>
            <el-row class="header">
              <el-col :span="18">
                <el-row class="breadcrumb">
                  <el-breadcrumb separator="/">
                    <el-breadcrumb-item>首页</el-breadcrumb-item>
                    <el-breadcrumb-item>桌面</el-breadcrumb-item>
                  </el-breadcrumb>
                </el-row>
                <el-row >
                  <tagCom></tagCom>
                </el-row>
              </el-col>
              <el-col :span="6">
                <el-dropdown>
                  <span class="el-dropdown-link">
                    Dropdown List
                    <el-icon class="el-icon--right">
                      <arrow-down />
                    </el-icon>
                  </span>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item>Action 1</el-dropdown-item>
                      <el-dropdown-item>Action 2</el-dropdown-item>
                      <el-dropdown-item>Action 3</el-dropdown-item>
                      <el-dropdown-item disabled>Action 4</el-dropdown-item>
                      <el-dropdown-item divided>Action 5</el-dropdown-item>
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </el-col>
            </el-row>
          </el-header>
          <el-main>
            <router-view></router-view>
          </el-main>
        </el-container>
      </el-container>
    </div>
  </template>

<script lang="ts" setup>
import { ref } from "vue";
import type { TagProps } from 'element-plus';
import { useRouter } from 'vue-router';
import treeMenu from "../components/treeMenu.vue";
import tagCom from "../components/tagCom.vue";
import { TagMoudel } from "../class/TagMoudel";
import store from "../vuex";
// import {
//   Document,
//   Menu as IconMenu,
//   Location,
//   Setting,
// } from '@element-plus/icons-vue';
// import type { EpPropMergeType  } from "element-plus/es/utils/vue/props/types";
const res = ref([
  {
    "id": 1,
    "index": "rolemanager",
    "name": "角色管理",
    "filePath": "../view/admin/role/RoleManager",
    "parent": "rolemanager",
    "order": 99,
    "date": "2016-05-02",
    "isEnable": false,
    "children": null
  },
  {
    "id": 2,
    "index": "personmanager",
    "name": "人员管理",
    "filePath": "../view/admin/person/PersonManager",
    "parent": "rolemanager",
    "order": 99,
    "date": "2016-05-02",
    "isEnable": false,
    "children": null
  },
  {
    "id": 3,
    "index": "menumanager",
    "name": "菜单管理",
    "filePath": "../view/admin/menu/MenuManager",
    "parent": "rolemanager",
    "order": 99,
    "date": "2016-05-02",
    "isEnable": false,
    "children": null
  },
  {
    "id": 5,
    "index": "test",
    "name": "多层级菜单测试1",
    "parent": "rolemanager",
    "order": 99,
    "date": "2016-05-02",
    "isEnable": false,
    "filePath": "test",
    "children": [
      {
        "index": "test2",
        "name": "权限列表2",
        "children": [
          {
            "index": "test3",
            "name": "权限列表2-1"
          }
        ]
      },
      {
        "index": "test23",
        "name": "权限列表3"
      },
      {
        "index": "test24",
        "name": "权限列表4"
      }
    ]
  }
])

const router = useRouter();
// const activeMenu = ref(router.path);

const handleOpen = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}
const handleClose = (key: string, keyPath: string[]) => {
  console.log(key, keyPath)
}

// const handleCloseTag = (tag: string) => {
//   tags.value.splice(tags.value.indexOf(tag), 1)
// }

const handleSelect = (index: string) => {
  console.log(router.getRoutes(), 'filter');
  console.log(index, 'index');
  
  //根据index从路由列表中获取name
  let name = router.getRoutes().filter(item => item.path == '/' + index)[0].name as string
  // let name = router.getRoutes().filter(item => item.name as string)
  //修改vuex的值
  let model = new TagMoudel()
  model.index = index;
  model.name = name;
  store.commit('addTag', model)
}

const url = ref('/images/logo.0606fdd2.png')
</script>

<style scoped>
.aside{
    width: 230px;
    height: 100vh;
}
.logo{
        display: flex;
        height: 50px;
        line-height: 50px;
        margin-top: 20px;
        padding-left: 50px;
        .logo-letter{
            color: #fff;
            font-size: 16px;

        }
    }
.menu{
  background-color: none;
  border: none;
  padding-left: 0 !important;
}
.header{
  margin: 10px;
  color: #fff;
  .breadcrumb{
    margin-bottom: 10px;
  }
}
</style>