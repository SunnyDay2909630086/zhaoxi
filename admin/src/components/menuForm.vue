<template>
    <el-dialog v-model="formVisible" :title="num == 0? '新增' : '修改'" width="30%" :before-close="handleClose">
        <el-form :model="form" label-width="120px" class="form" :rules="rules" ref="ruleFormRef">
            <el-form-item label="菜单路由" prop="index">
                <el-input v-model="form.index" />
            </el-form-item>
            <el-form-item label="菜单名称" prop="name">
                <el-input v-model="form.name" />
            </el-form-item>
            <el-form-item label="文件路径" prop="filePath">
                <el-input v-model="form.filePath" />
            </el-form-item>
            <el-form-item label="父级菜单" prop="parentId">
                <el-tree-select :props="{ value: 'id', label: 'name', children: 'children' }" v-model="form.parentId"
                    :data="treedata" check-strictly />
            </el-form-item>
            <el-form-item label="菜单顺序" prop="order">
                <el-input v-model="form.order" />
            </el-form-item>
            <el-form-item label="是否启用" prop="isEnable">
                <el-switch v-model="form.isEnable" />
            </el-form-item>
            <el-form-item label="描述" prop="description">
                <el-input v-model="form.description" />
            </el-form-item>
            <!-- 按钮操作组 -->
            <el-form-item class="btn">
                <el-button type="primary" @click="submit(ruleFormRef)">确定</el-button>
                <el-button @click="close(ruleFormRef)">取消</el-button>
            </el-form-item>
        </el-form>
    </el-dialog>
</template>
<script lang="ts" setup>
import { ref, defineProps, defineEmits, reactive, watch, onMounted } from "vue";
import { MenuMoudel } from "../class/MenuMoudel";
import { ElDescriptions, ElMessage, type FormInstance, type FormRules, type Instance } from 'element-plus';
import { addMenu, editMenu, getMenuList } from '../http/index';

const ruleFormRef = ref<FormInstance>()
const props = defineProps({
    addVisible: Boolean,
    info: MenuMoudel
})
const info = ref({})
const formVisible = ref(false)
const num = ref<number>(0)
const form = ref({
    id: props.info?.id,
    index: '',
    name: '',
    filePath: '',
    parentId: 0,
    order: 99,
    isEnable: false,
    description: ""
});
//读取下拉数据
const treedata = ref()

const rules = reactive<FormRules>({
  name: [
    { required: true, message: '请输入名称', trigger: 'blur' },
  ],
})

watch(() => {
    formVisible.value = props.addVisible;
    if(props.info){
        num.value = 1;
        // console.log(props.info, '--------info');
        let currInfo:MenuMoudel = (JSON.parse(props.info as any)) as MenuMoudel;
        form.value = {
            id: currInfo.id,
            index: currInfo.index,
            name: currInfo.name,
            filePath: currInfo.filePath,
            parentId: currInfo.parentId,
            order: currInfo.order,
            isEnable: currInfo.isEnable,
            description: currInfo.description
        }
    }else{
        num.value = 0
    }
}, (newVal, oldVal)=>{})

const emits = defineEmits(['CloseAdd']);
const handleClose = (done: ()=>void ) => {
    emits('CloseAdd', undefined)
}
onMounted(()=>{
    loadTreeSelect()
})

const submit = async (ruleFormRef: FormInstance | undefined) => {
    if(!ruleFormRef) return
    let params = {
        id: form.value.id,
        name: form.value.name,
        index: form.value.index,
        filePath: form.value.filePath,
        parentId: form.value.parentId,
        order: form.value.order,
        isEnable: form.value.isEnable,
        description: form.value.description
    }
    // console.log(params, '-----params');
    if(props.info == undefined){
        //执行添加逻辑
        let res = await addMenu(params) as any as boolean;
        if( res ){
            ElMessage({
                message: '添加成功！',
                type: 'success'
            })
        }
    }else{
        //执行修改逻辑
        let res = await editMenu(params) as any as boolean;
        if( res ){
            ElMessage({
                message: '修改成功！',
                type: 'success'
            })
        }
    }
    //添加菜单之后重新加载下拉框
    loadTreeSelect()
    ruleFormRef.resetFields()
    emits("CloseAdd")
}

const close = (ruleFormRef: FormInstance | undefined) => {
    if(!ruleFormRef) return
    ruleFormRef.resetFields();
    emits('CloseAdd')
}

const loadTreeSelect = async ()=>{
    let params = {
        name: "",
        index: "",
        filePath: "",
        parentId: 0,
        description: "",
        pageIndex: 1,
        pageSize: 10
    }
    treedata.value = (await getMenuList(params)).data
    console.log(treedata,' ----------treedata');
}


</script>   