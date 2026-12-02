import { createRouter, createWebHistory } from "vue-router";
import LoginPage  from '../views/LoginPage.vue';
import HomePage  from '../views/HomePage.vue';
import DeskTop  from '../views/DeskTop.vue';
import PersonCenter  from '../views/PersonCenter.vue';
// import MenuManager  from '../views/MenuManager.vue';
// import RoleManager  from '../views/RoleManager.vue';

let routes = [
    { path: "/", component: HomePage,
        children: [
            { name: "工作台", path: "/desktop", component: DeskTop},
            { name: "信息编辑", path: "/personcenter", component: PersonCenter},
            // { name: "菜单管理", path: "/menu", component: MenuManager},
            // { name: "角色管理", path: "/role", component: RoleManager},
        ]
     },
    { path: "/login", component: LoginPage },
]

//通过json渲染路由
const list = [
  {
    "id": 1,
    "index": "rolemanager",
    "name": "角色管理",
    "filePath": "../views/RoleManager",
    "parent": "rolemanager",
    "order": 99,
    "date": "2016-05-02",
    "isEnable": false,
    "children": null
  },
  {
    "id": 2,
    "index": "personmanager",
    "name": "人员管理",
    "filePath": "../views/PersonCenter",
    "parent": "rolemanager",
    "order": 99,
    "date": "2016-05-02",
    "isEnable": false,
    "children": null
  },
  {
    "id": 3,
    "index": "menumanager",
    "name": "菜单管理",
    "filePath": "../views/MenuManager",
    "parent": "rolemanager",
    "order": 99,
    "date": "2016-05-02",
    "isEnable": false,
    "children": null
  },
  {
    "id": 5,
    "index": "test",
    "name": "多层级菜单测试1",
    "parent": "rolemanager",
    "order": 99,
    "date": "2016-05-02",
    "isEnable": false,
    "filePath": "test",
    "children": [
      {
        "index": "test2",
        "name": "权限列表2",
        "children": [
          {
            "index": "test3",
            "name": "权限列表2-1"
          }
        ]
      },
      {
        "index": "test23",
        "name": "权限列表3"
      },
      {
        "index": "test24",
        "name": "权限列表4"
      }
    ]
  }]
//请求后端数据，拿到菜单列表，
let data = [];
if(list.length>0){
    for(let i = 0; i<list.length; i++){
        //ps1: 这里import动态路由导入，需要通过string+变量方式导入，如果直接传入一个变量，编译器无法成功解析。
        //ps2: 动态导入提示警告，需要加上/* @vite-ignore */才能消除警告。
        data.push({ name: list[i].name, path: list[i].index, component: () => import(/* @vite-ignore */`${list[i].filePath}.vue`)})
    }
    //将动态路由拼接到静态路由里
    console.log(routes, 'routes');
    
    routes[0].children = routes[0].children?.concat(data as []) as [];
}

const router = createRouter({
    history: createWebHistory(),
    routes: routes
})

export default router