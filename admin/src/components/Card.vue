<template>
 <el-row class="card">
    <el-col :span="12" class="left" >
        <coffee-cup v-if="info?.Icon == 'CoffeeCup'" style="width: 3em; height: 3em;"></coffee-cup>
        <apple v-if="info?.Icon == 'Apple'" style="width: 3em; height: 3em;"></apple>
        <drizzling v-if="info?.Icon == 'Drizzling'" style="width: 3em; height: 3em;"></drizzling>
        <headset v-if="info?.Icon == 'Headset'" style="width: 3em; height: 3em;"></headset>
    </el-col>
    <el-col :span="12" class="right">
        <div>{{ info?.Title }}</div>
        <div>{{ info?.Count }}</div>
    </el-col>
 </el-row>
</template>

<script lang="ts" setup>
import { CoffeeCup, Apple, Drizzling, Headset } from '@element-plus/icons-vue'
import { defineProps } from 'vue';
import { CardMoudle } from '../class/CardMoudle';
defineProps({
    info: CardMoudle
})
</script>
<style>
    .el-card{
        /* padding: 0!important;
        height: 80px; */
        .left{
            width: 14px;
        }
        .right{
            line-height: 25px;
            padding: 0;
        }
    }
</style>