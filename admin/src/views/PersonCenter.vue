<template>
        <el-row>
            <el-col :span="6">
                <el-form >
                    <el-form-item label="昵称" >
                        <el-input v-model="ruleForm.nickName"/>
                    </el-form-item>
                    <el-form-item label="密码" prop="password">
                        <el-input v-model="ruleForm.password" type="password" autocomplete="off" />
                    </el-form-item>
                    <el-form-item>
                        <el-button type="primary" >Submit</el-button>
                        <el-button >Reset</el-button>
                    </el-form-item>
                </el-form>
            </el-col>
        </el-row>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
// import type { FormInstance, FormRules } from 'element-plus'

const ruleForm = reactive({
    nickName: '',
    password: '',
})

</script>