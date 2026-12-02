<template>
    <div class="flex gap-2">
        <el-tag v-for="tag in dynamicTags" :key="tag" @click="goToPath(tag.index)" @close="handleClose(tag)" closable type="primary" effect="dark" >
            {{ tag.name }}
        </el-tag>
    </div>
</template>
<script lang="ts" setup>
import { ref } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { TagMoudel } from '../class/TagMoudel';

const store = useStore();
const router = useRouter();
const dynamicTags = ref(store.state.TagArrs);
//页面初始化时，vuex没有值，则这里使用默认的路由当第一个tag页
if(store.state.TagArrs.length == 0){
    console.log(dynamicTags,'store.state.TagArrs');
    
    //ps：页面初始化时捕捉不到当前路由，因此改为从地址栏截取地址来获取当前路由路径
    let currRouter = router.getRoutes().filter(item => item.path == "/ " + location.href.split('/')[3])
    console.log(currRouter, 'currRouter');
    if(currRouter.length > 0){
        let info: TagMoudel = new TagMoudel()
        info.index = currRouter[0].path;
        info.name = currRouter[0].name as string
        store.commit("addTag", info)
    }
}
const goToPath = (index:string) => {
    router.push({ path: index })
}
const handleClose = (tag: string) => {
    dynamicTags.value.splice(dynamicTags.value.indexOf(tag),1)
}
</script>

<style lang="scss" scoped>
.el-tag {
  margin-left: 5px;
  margin-right: 5px;
  .tagName {
    color: white !important;
  }
}
</style>