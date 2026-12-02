<template>
    <el-dialog v-model="formVisible" :title="info == undefined ? '新增' : '修改'" width="30%" :before-close="handleClose">
        <el-form :model="form" label-width="120px" class="form" :rules="rules" ref="ruleFormRef">
            <el-form-item label="名称" prop="name">
                <el-input v-model="form.name" />
            </el-form-item>
            <el-form-item label="描述" prop="desc">
                <el-input v-model="form.desc" />
            </el-form-item>
            <el-form-item label="菜单顺序" prop="order">
                <el-input v-model="form.order" />
            </el-form-item>
            <el-form-item label="是否启用" prop="isEnable">
                <el-switch v-model="form.isEnable" />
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
import { info } from "sass";
import { ref, defineProps, defineEmits, reactive, watch } from "vue";
import { RoleMoudel } from "../class/RoleMoudel";
import { FormRules } from "element-plus";

const props = defineProps({
    addVisible: {
        type: Boolean,
        default: false
    },
    info: {
        type: Object,
        default: null
    }
})

const form = ref({
    id: props.info?.id,
    index: '',
    name: '',
    filePath: '',
    parentId: 0,
    order: 99,
    isEnable: false,
    desc: ""
})

const rules = reactive<FormRules>({
  name: [
    { required: true, message: '请输入名称', trigger: 'blur' },
  ],
})

const info = ref({})
const formVisible = ref(false)
watch(() => {
    formVisible.value = props.addVisible
}, (newVal, oldVal)=>{
    info.value = props.info 
})

const emits = defineEmits(['CloseAdd']);
const handleClose = (done: ()=>void ) => {
    console.log('close');
    emits('CloseAdd')
}

const submit = () => {

}

const close = () => {

}

const treedata = ref()
</script>