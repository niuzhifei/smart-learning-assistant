import {createRouter,createWebHistory} from 'vue-router'
import Login from '@/pages/login.vue'
import Show from '@/pages/show.vue'
const router=createRouter({

history:createWebHistory(),
routes:[

{
path:'/show',
component:Show
},
{
path:'/login',
component:Login
},

{
    path:'/',
redirect:'/login'
}

]


})

export default router