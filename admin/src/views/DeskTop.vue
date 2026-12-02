
<template>
    <div>
        <el-row>
            <el-col :span="6" v-for="item in list">
                <el-card class="card">
                    <Card :info="item"></Card>
                </el-card>
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="12">
                <el-card class="card" style="width:500px; height: 400px;">
                    <div id="echarts-pie" ></div>
                </el-card>
            </el-col>
            <el-col :span="12">
                <el-card class="card">
                    <div id="echarts-bar" style="width:500px; height: 400px;"></div>
                </el-card>
            </el-col>
        </el-row>
        <el-row>
            <el-col :span="24">
                <el-card class="card" style="width:1500px; height: 400px;">
                    <div id="echarts-line" class="line"></div>
                </el-card>
            </el-col>
        </el-row>
    </div>
</template>

<script lang="ts" setup>
import { ref } from "vue"
import Card from '../components/Card.vue'
import * as echarts from 'echarts';

// 页面加载完成后加载图表
import { onMounted } from 'vue'

onMounted(async () => {
    /** 饼状图 */
// 基于准备好的dom，初始化echarts实例
var chartDomPie =document.getElementById('echarts-pie');
var pieChart = echarts.init(chartDomPie as HTMLElement);
pieChart.resize({
  width: 600,
  height: 400
});
// 绘制图表
const pieOption = {
        title: {
            text: 'Referer of a Website',
            subtext: 'Fake Data',
            left: 'center'
        },
        tooltip: {
            trigger: 'item'
        },
        legend: {
            orient: 'vertical',
            left: 'left'
        },
        series: [
            {
        name: 'Access From',
                type: 'pie',
                radius: '50%',
                data: [
                    { value: 1048, name: 'Search Engine' },
                    { value: 735, name: 'Direct' },
                    { value: 580, name: 'Email' },
                    { value: 484, name: 'Union Ads' },
                    { value: 300, name: 'Video Ads' }
                ],
            }
  ]
    };
//  使用刚指定的配置项和数据显示图表。
 pieChart.setOption(pieOption);

 /**
     * 柱状图
     */
     var chartDomBar =document.getElementById('echarts-bar');
    var barChart = echarts.init(chartDomBar as HTMLElement);
    barChart.resize({
        width: 600,
        height: 400
    });
    const barOption = {
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'shadow' }
        },
        xAxis: [
            {
            type: 'category',
            axisTick: {
                alignWithLabel: true
            },
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
            }
        ],
        yAxis: {
            type: 'value'
        },
        series: [
            {
            type: 'bar',
            data: [120, 200, 150, 80, 70, 110, 130],
            showBackground: true,
            backgroundStyle: {
                color: 'rgba(220, 220, 220, 0.8)'
            }
            }
        ]
    };
//  使用刚指定的配置项和数据显示图表。
 barChart.setOption(barOption);

 /**折线图 */
 var chartDomLine =document.getElementById('echarts-line');
    var lineChart = echarts.init(chartDomLine as HTMLElement);
    const data = [["2000-06-05", 116], ["2000-06-06", 129], ["2000-06-07", 135], ["2000-06-08", 86], ["2000-06-09", 73], ["2000-06-10", 85], ["2000-06-11", 73], ["2000-06-12", 68], ["2000-06-13", 92], ["2000-06-14", 130], ["2000-06-15", 245], ["2000-06-16", 139], ["2000-06-17", 115], ["2000-06-18", 111], ["2000-06-19", 309], ["2000-06-20", 206], ["2000-06-21", 137], ["2000-06-22", 128], ["2000-06-23", 85], ["2000-06-24", 94], ["2000-06-25", 71], ["2000-06-26", 106], ["2000-06-27", 84], ["2000-06-28", 93], ["2000-06-29", 85], ["2000-06-30", 73], ["2000-07-01", 83], ["2000-07-02", 125], ["2000-07-03", 107], ["2000-07-04", 82], ["2000-07-05", 44], ["2000-07-06", 72], ["2000-07-07", 106], ["2000-07-08", 107], ["2000-07-09", 66], ["2000-07-10", 91], ["2000-07-11", 92], ["2000-07-12", 113], ["2000-07-13", 107], ["2000-07-14", 131], ["2000-07-15", 111], ["2000-07-16", 64], ["2000-07-17", 69], ["2000-07-18", 88], ["2000-07-19", 77], ["2000-07-20", 83], ["2000-07-21", 111], ["2000-07-22", 57], ["2000-07-23", 55], ["2000-07-24", 60]];
    const dateList = data.map(function (item) {
        return item[0];
    });
    const valueList = data.map(function (item) {
        return item[1];
    });
    lineChart.resize({
        width: 1500,
        height: 400
    });
    const lineOption = {
        visualMap: [
            {
                show: false,
                type: 'continuous',
                seriesIndex: 0,
                min: 0,
                max: 400
            },
            {
                show: false,
                type: 'continuous',
                seriesIndex: 1,
                dimension: 0,
                min: 0,
                max: dateList.length - 1
            }
        ],
        title: [
            {
                left: 'center',
                text: 'Gradient along the y axis'
            },
            {
                top: '55%',
                left: 'center',
                text: 'Gradient along the x axis'
            }
        ],
        xAxis: [
            {
                data: dateList
            },
            {
                data: dateList,
                gridIndex: 1
            }
        ],
        yAxis: [
            {},
            {
                gridIndex: 1
            }
        ],
        grid: [
            {
                bottom: '60%'
            },
            {
                top: '60%'
            }
        ],
        series: [
            {
                type: 'line',
                showSymbol: false,
                data: valueList
            },
            {
                type: 'line',
                showSymbol: false,
                data: valueList,
                xAxisIndex: 1,
                yAxisIndex: 1
            }
        ]
    };
 lineChart.setOption(lineOption);
})

const list = ref([
    {
        "Title": "新增用户",
        "Icon": "CoffeeCup",
        "Count": 10291
    },
    {
        "Title": "未读消息",
        "Icon": "Apple",
        "Count": 8912
    },
    {
        "Title": "成交金额",
        "Icon": "Drizzling",
        "Count": 9280
    },
    {
        "Title": "购物总量",
        "Icon": "Headset",
        "Count": 13600
    }
])

    // 1、定义印客学院支持的Ai提供商和消息角色
    type InkeProvider = 'OpenAI' | 'Anthropic' | 'moonshot' | 'inke-internal';
    type InkeMessageRole = 'student' | 'tutor' | 'system' | 'tool' ;    //印客学院特有角色

    // 2、使用泛型定义核心消息结构，Content和ToolCall可被具体化
    interface InkeMessage<ContentType = string, ToolCall = any> {
        id: `msg-${string}`;       //使用模版字面量类型约束id格式
        sessionId: string;      //隶属于印客学院的某个课程会话
        role: InkeMessageRole;
        content: ContentType;
        toolCall?: ToolCall;
    }
</script>

<style>
    .card{
        margin: 5px;
        padding: 0;
        .el-card_body{
            height: 50px;
            --el-card-padding: 10px;
        }
    }
    .line{
        left: -60px;
    }
</style>