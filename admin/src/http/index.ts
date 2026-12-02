    import axios from "axios";
    import { ref } from 'vue';
    //需要拦截器的地方使用instance对象， 有自定义返回逻辑的地方沿用axios，在组件内部处理返回结果即可
import instance from './filter'

    const http = `/api`
     //获取登录接口
     export const getToken = (name: string, password: string) => {
        return instance.get(http + "/Login/GetToken?name=" + name + "&password=" + password);
    }

    //菜单模块
    //获取菜单列表
    export const getMenuList = (params: {}) => {
        instance.defaults.headers.common['Authorization'] = "Bearer " + localStorage["token"];
        return instance.post(http + '/Menu/GetMenus', params)
    }
    //添加
    export const addMenu = async (params: {}) => {
        instance.defaults.headers.common['Authorization'] = "Bearer " + localStorage["token"];
        return instance.post(http + "/Menu/Add", params)
    }
    //修改
    export const editMenu = async (params: {}) => {
        instance.defaults.headers.common['Authorization'] = "Bearer " + localStorage["token"];
        return instance.post(http + "/Menu/Edit", params)
    }
    //删除
    export const deleteMenu = async (params: {}) =>{
        instance.defaults.headers.common['Authorization'] = "Bearer " + localStorage["token"];
        return instance.get(http + "/Menu/Del", params)    
    }



    