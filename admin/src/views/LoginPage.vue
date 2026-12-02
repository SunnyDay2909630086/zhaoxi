<template>
    <div class="login">
        <el-row class="login-row">
            <el-col :span="12" class="left">
                <div class="logo">
                    <div class="logo-img">
                        <el-image style="width: 50px; height: 50px" :src="url" fit="fit" />
                    </div>
                    <div class="logo-letter">ZhaoxiAdmin</div>
                </div>
                <div class="welcome">
                    <div class="welcome-img">
                        <el-image :src="welUrl" fit="fit" />
                    </div>
                    <div class="welcome-text">
                        <p class="text1">欢迎使用本系统</p>
                        <p class="text2">开箱即用的后台管理系统</p>
                    </div>
                </div>
            </el-col>
            <el-col :span="12" class="right">
                <div class="from-box">
                    <h2 >登录</h2>
                    <div class="form">
                        <el-form
                            ref="ruleFormRef"
                            label-position="top"
                            label-width="auto"
                            :model="form"
                            :rules="rules"
                            style="width: 50%; margin: 0 auto;"
                        >
                            <el-form-item label="用户名" prop="userName">
                                <el-input v-model="form.userName" />
                            </el-form-item>
                            <el-form-item label="密码" prop="password">
                                <el-input v-model="form.password" type="password" show-password/>
                            </el-form-item>
                        </el-form>
                        <el-button type="primary" style="width: 50%; margin: 0 auto;" @click="onSubmit(ruleFormRef)">登录</el-button>
                    </div>
                </div>
            </el-col>
        </el-row>
    </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from "vue";
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus';
import { getToken } from "../http/index";
import { UserInfo } from "../class/UserInfoMoudel";
import Tool from "../global";
import { useStore } from "vuex";
import { useRouter } from "vue-router";

const store = useStore();
const router = useRouter();
const url = ref('/images/logo.0606fdd2.png')
const welUrl = ref('/images/svgs/login-box-bg.svg')
const form = reactive({
  userName: '',
  password: '',
})
const rules = reactive<FormRules>({
    userName: [
        { required: true, message: '请输入用户名', trigger: 'blur' },
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur', },
    ],
})
const ruleFormRef = ref<FormInstance>()
const onSubmit = async(formRef: FormInstance | undefined)=>{
    // console.log(formRef);
    if(!formRef) return;
    await formRef.validate(async (valid:any, field:any)=>{
        if(valid){
            //请求后端数据，获取token,并将token放入localtSorage
            const token = await getToken(form.userName, form.password) as any as string;
            const user:UserInfo = JSON.parse(new Tool().FormatToken(token));
            // console.log(user, 'user');
            localStorage['token'] = token;
            localStorage['nickname'] = user.NickName;
            store.commit('SettingNickName', user.NickName);
            store.commit('SettingToken', token);
            router.push({ path: '/desktop'});
            ElMessage({
                type: 'success',
                message: token
            })
        }else{
            console.log(field);
            let errors:string = '';
            field?.userName?.forEach((element: any) => {
                errors += element.message + ';'
            });
            field?.password?.forEach((element: any) => {
                errors += element.message + ';'
            });
            ElMessage({
                type: 'warning',
                message: errors,
            })
        }
    })
    
}
</script>

<style langg="scss" scoped>

.login{
    width: 100vw;
    height: 100vh;

    .login-row{
        width: 100vw;
        height: 100vh;
        text-align: center;
    }
    .left{
        width: 50%;
        height: 100%;
        background-image: url('/images/svgs/login-bg.svg');

        .logo{
            display: flex;
            height: 50px;
            line-height: 50px;
            margin-top: 40px;
            padding-left: 50px;
            .logo-letter{
                color: #fff;
                font-size: 24px;
            }
        }
        .welcome-img{
            width: 350px;
            height: 278px;
            margin: 0 auto;
            margin-top: 100px;
        }
        .welcome-text{
            margin-top: 0;
            .text1{
                font-size: 1.85rem;
            }
        }
        
    }
    .right{
        width: 50%;
        height: 100%;
        padding-top: 15%;
        background-color: #fff;
        
        .form-box{
            
            .form{
                width: 50%;
            margin: 0 auto;

            }
        }
    }
}
h2{
    color: #000;
}
</style>