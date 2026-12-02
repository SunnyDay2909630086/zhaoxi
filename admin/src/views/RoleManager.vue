<template>
    <div class="">
        <el-form :inline="true" :model="formInline" class="demo-form-inline">
            <el-form-item label="名称">
                <el-input v-model="formInline.name" placeholder="名称" clearable />
            </el-form-item>
            <el-form-item>
                <el-button type="primary" @click="onSubmit">
                    <el-icon><Search /></el-icon>查询
                </el-button>
                <el-button @click="onSubmit">
                    <el-icon><Refresh /></el-icon>重置
                </el-button>
                
            </el-form-item>
        </el-form>
        <div class="operate">
            <el-button type="primary" @click="add">新增</el-button>
            <el-button type="danger">删除</el-button>
            <el-button type="primary">
                    <el-icon></el-icon>分配菜单
                </el-button>
        </div>
        <el-table :data="tableData" border style="width: 100%">
            <el-table-column prop="date" label="序号" width="180" />
            <el-table-column prop="date" label="时间" width="180" />
            <el-table-column prop="name" label="名称" width="180" />
            <el-table-column prop="name" label="文件路径" width="180" />
            <el-table-column prop="name" label="排序" width="180" />
            <el-table-column prop="name" label="是否启用" width="180" />
            <el-table-column fixed="right" label="操作" min-width="120">
                <template #default>
                    <el-button link type="primary" size="small" @click="handleClick">编辑</el-button>
                    <el-button link type="primary" size="small">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <addVue :addVisible="addVisible" @CloseAdd="CloseAdd"></addVue>
    </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'
import addVue from '../components/roleForm.vue'

const addVisible = ref(false)

const formInline = reactive({
    name: '',
})

const onSubmit = () => {
    console.log('submit!')
}

const handleClick = () => {
    
}

const add = () => {
    addVisible.value = true
    console.log('add');
}
const CloseAdd = () => {
    addVisible.value = false
    // info.value = undefined
    // LoadTableData()
}

const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    address: 'No. 189, Grove St, Los Angeles',
  },
]
</script>
<style>
.operate{
    margin-bottom: 10px;
}
</style>