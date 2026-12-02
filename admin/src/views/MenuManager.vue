<template>
    <div class="">
        <el-form :inline="true" :model="form" class="demo-form-inline">
            <el-form-item label="名称">
                <el-input v-model="form.name" placeholder="名称" clearable />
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
        </div>
        <el-table :data="tableData" border style="width: 100%">
            <el-table-column prop="id" label="序号"/>
            <el-table-column prop="createDate" label="时间" width="180" />
            <el-table-column prop="name" label="名称" width="180" />
            <el-table-column prop="filePath" label="文件路径" width="180" />
            <el-table-column prop="sort" label="排序" width="180" />
            <el-table-column prop="isEnable" label="是否启用" width="180" />
            <el-table-column fixed="right" label="操作" min-width="120">
                <template #default="scope">
                    <el-button link type="primary" size="small" @click="handleEdit(scope.$index, scope.row)">编辑</el-button>
                    <el-button link type="primary" size="small" @click="handleDelete(scope.$index, scope.row)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <addVue :addVisible="addVisible" :info="info" @CloseAdd="CloseAdd"></addVue>
    </div>
</template>

<script lang="ts" setup>
import { ref, reactive, onMounted } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import addVue from '../components/menuForm.vue'
import { getMenuList, deleteMenu } from '../http/index'
import { MenuMoudel } from '../class/MenuMoudel'
const addVisible = ref(false);
const tableData = ref<Array<MenuMoudel>>();
const info = ref()

const form = reactive({
    name: '',
    nickName: '',
    userType: 0,
    isEnable: true,
    description: '',
    pageIndex: 1,
    pageSize: 10,
    total: 0
});
const LoadTableData = async () => {
    let params = {
        name: form.name,
        index: '',
        filePath: '',
        parentId: 0,
        description: form.description,
        pageIndex: form.pageIndex,
        pageSize: form.pageSize
    }
    let res = await getMenuList(params) as any;
    form.total = res.total;
    tableData.value = res.data;
}
onMounted(async ()=>{
    LoadTableData()
})

const add = () => {
    addVisible.value = true;
    info.value = undefined;
    // console.log(info, '------info');
}

const handleEdit = (index: number, row: MenuMoudel) => {
    info.value = JSON.stringify(row);
    addVisible.value = true
}
const onSubmit = () => {
    console.log('submit!')
}

const CloseAdd = (data:any) => {
    addVisible.value = false
    info.value = data;
    LoadTableData()
}

const handleDelete = async (index: number, row: MenuMoudel)=>{
    tableData.value = tableData.value?.filter(s => s.id != row.id);
    let res = await deleteMenu(row.id) as any as boolean;
    if (res) {
        ElMessage({
            message: '删除成功！',
            type: 'success',
        })
        LoadTableData()
    }
}

</script>
<style>
.operate{
    margin-bottom: 10px;
}
</style>