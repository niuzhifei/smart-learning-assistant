<template>
  <div class="common-layout">
    <el-container class="layout-container-demo" style="height: 700px">
        <!-- 实例有 -->
      <el-header style="font-size:40px;background-color: rgb(238,241,246);">智能学习辅助系统</el-header>
      <el-container>
        <el-aside width="250px">
           <el-scrollbar>
        <el-menu :default-openeds="['1', '3']">
          <el-sub-menu index="1">
            <template #title>
              <el-icon><Message/></el-icon>
             <span style="font-size: 20px;font-weight: bold">系统信息管理</span> 
            </template>
              <el-menu-item index="1-1">
             <span style="font-size: 18px;">部门管理</span>
            </el-menu-item>

              <el-menu-item index="1-2">
                 <span style="font-size: 18px;">员工管理</span>
              </el-menu-item>

          </el-sub-menu>
        </el-menu>
      </el-scrollbar>
            
        </el-aside>

        <el-main>
<div id="s2">
<span>姓名 <el-input v-model="name" style="width: 240px" placeholder="请输入" /></span>
<span>性别
  <el-select v-model="gender" placeholder="Select" style="width: 240px">
    <el-option
      v-for="item in options"
      :key="item.value"
      :label="item.label"
      :value="item.value"
    />
  </el-select>

</span>
<span>
入职时间
  <el-date-picker
    v-model="entryDateRange"
    type="daterange"
    range-separator="至"
    start-placeholder="开始日期"
    end-placeholder="结束日期"
    format="YYYY-MM-DD"
    value-format="YYYY-MM-DD"
    style="width: 350px;"
  />
</span>
 <el-button type="primary" plain @click="chaxun" v-if="isShow">查询</el-button>
 <el-button type="primary" plain  @click='getEmp' v-if="isShow">获取更多员工信息</el-button>
 <el-button type="primary" plain  @click='clearEmp'  v-if="isShow">清空员工列表</el-button>
 <el-button type="primary" plain  @click='quxiaochaxun'  v-if="!isShow">取消查询</el-button>
</div>
<br>
<el-scrollbar >
  <!-- 关键修改：绑定分页后的计算属性 -->
  <el-table :data="paginatedTableData" border>
    <el-table-column prop="name" label="姓名" width="140" />

<el-table-column label="图像" width="120">

  <template #default="{ row }">
    <!-- 用 el-image 组件渲染图片 -->
    <el-image 
      :src="row.image" 
      style="width: 50px; height: 50px" 
      fit="cover"
      :preview-src-list="[row.image]"
    />
  </template>

</el-table-column>

  <!-- 性别列（自定义渲染：1→男，2→女） -->
  <el-table-column label="性别">

    <template #default="{ row }">

      <!-- 核心逻辑：根据 row.gender 的值，显示对应的文字 -->
      <span v-if="row.gender === 1" style="color: #409eff;">男</span>
      <span v-else-if="row.gender === 2" style="color: #e6a23c;">女</span>
      <span v-else style="color: #909399;">未知</span>
    </template>

  </el-table-column>

    <el-table-column prop="job" label="职位" />
    <el-table-column prop="entrydate" label="入职日期">
      <!-- 格式化入职日期显示 -->
      <template #default="{ row }">
        {{ formatDate(row.entrydate) }}
      </template>
    </el-table-column> <!-- 这里从 entryDate 改成 entrydate -->
    <el-table-column prop="updatetime" label="最后操作时间">
      <!-- 格式化更新时间显示 -->
      <template #default="{ row }">
        {{ formatDate(row.updatetime) }}
      </template>
    </el-table-column> <!-- 这里从 updateTime 改成 updatetime -->
    <el-table-column prop="update" label="操作" />
  </el-table>
</el-scrollbar>


     <el-pagination
        size="small"
        background
        layout="prev, pager, next, jumper, ->, total"
        :total="filteredTableData.length" 
        :page-size="pageSize" 
        v-model:current-page="currentPage" 
        @current-change="handlePageChange" 
        style="margin-top: 10px; text-align: right;"
      />




        </el-main>

      </el-container>
    </el-container>
  </div>
</template>

<script lang="ts" setup>
import { Message } from '@element-plus/icons-vue'
import axios from 'axios'
import {reactive,ref,onMounted,watchEffect,computed} from 'vue'

interface TableItem {
  id: number
  name: string
  image: string
  gender: number
  job: string
  entrydate: string
  updatetime: string
}

const tableData = reactive<TableItem[]>([])
let name=ref('')
let isShow=ref(true)

const gender = ref('')//性别

const options = [
  {
    value: '1',
    label: '男',
  },
  {
    value: '2',
    label: '女',
  },
]

// 替换原来的 value1 和 value2，使用范围日期数组
const entryDateRange = ref<[string, string] | []>([])
const CACHE_KEY = 'tableDataCache' // 缓存的key

// 3. 读取缓存数据
const loadCacheData = () => {
  const cacheStr = localStorage.getItem(CACHE_KEY)
  if (cacheStr) {
    const cacheData = JSON.parse(cacheStr)
    tableData.push(...cacheData) // 把缓存数据放到表格里
  }
}

// 4. 保存数据到缓存
const saveCacheData = (data: TableItem[]) => {
  localStorage.setItem(CACHE_KEY, JSON.stringify(data))
}


// 5. 请求接口数据（去掉了防重复请求的判断）
const fetchData = async () => {
  try {
    const res = await axios.get('https://m1.apifoxmock.com/m1/7832421-7580610-default/sshh')
    if (res.data.code && Array.isArray(res.data.data)) {
      const newData: TableItem[] = res.data.data
      // 可选：去重，避免重复ID数据
      const uniqueNewData = newData.filter(newItem => 
        !tableData.some(oldItem => oldItem.id === newItem.id)
      )
      tableData.push(...uniqueNewData)
      saveCacheData(tableData) // 保存最新的表格数据到缓存
    }
  } catch (err) {
    console.error('请求失败:', err)
  }
}

onMounted(() => {
  loadCacheData() // 先加载缓存
  if (tableData.length === 0) { // 缓存为空才请求
    fetchData()
  }
})

function getEmp(){
   fetchData()
}

function chaxun(){
  // 校验范围日期
  if (entryDateRange.value.length === 2) {
    const [start, end] = entryDateRange.value
    const startDate = new Date(start)
    const endDate = new Date(end)
    if (startDate > endDate) {
      alert('时间填写错误，请重新选择')
      entryDateRange.value = []
      return
    }
  }
  isShow.value = false
  currentPage.value = 1 // 查询后回到第1页
}

watchEffect(()=>{
  console.log('入职日期范围:', entryDateRange.value)
})

const clearCacheAndReload = () => {
  // 1. 清空localStorage里的缓存
  localStorage.removeItem(CACHE_KEY)
  // 2. 清空表格当前显示的数据
  tableData.splice(0, tableData.length)
  // 3. 重新请求数据（调用你之前的fetchData方法）
}

function clearEmp(){
  clearCacheAndReload()
}

function quxiaochaxun(){
  isShow.value=true
  // 清空查询条件
  name.value = ''
  gender.value = ''
  entryDateRange.value = []
}

// 补全计算属性（适配范围日期）
const filteredTableData = computed(() => {
  if(isShow.value)
    return tableData
  else {
    // 多条件过滤逻辑
    return tableData.filter(row => {
      // 条件1：姓名模糊匹配（忽略大小写、空格，为空则不限制）
      const nameMatch = !name.value 
        ? true 
        : row.name.trim().toLowerCase().includes(name.value.trim().toLowerCase())

      // 条件2：性别精准匹配（为空则不限制）
      const genderMatch = !gender.value 
        ? true 
        : row.gender === Number(gender.value)

      // 条件3：入职日期范围匹配（适配范围日期）
      let dateMatch = true
      if (entryDateRange.value.length === 2) {
        const [start, end] = entryDateRange.value
        // 把接口返回的时间字符串转成时间戳
        const rowEntryDate = new Date(row.entrydate).getTime()
        // 把选择的开始/结束日期转成时间戳
        const startDate = new Date(start).getTime()
        const endDate = new Date(end).getTime()
        // 判定：入职日期在选择的范围内
        dateMatch = rowEntryDate >= startDate && rowEntryDate <= endDate
      }

      // 所有条件同时满足才保留
      return nameMatch && genderMatch && dateMatch
    })
  }
})

// 新增：时间格式化工具函数（不删除原有注释，仅新增）
const formatDate = (dateStr: string) => {
  if (!dateStr) return ''
  const date = new Date(dateStr)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

const currentPage = ref(1) // 当前页码（默认第1页）
const pageSize = ref(10)   // 每页显示条数（默认10条）

// 核心：分页后的数据（计算属性）
const paginatedTableData = computed(() => {
  // 计算截取的起始索引：(当前页-1) * 每页条数
  const startIndex = (currentPage.value - 1) * pageSize.value
  // 计算截取的结束索引：起始索引 + 每页条数
  const endIndex = startIndex + pageSize.value
  // 从过滤后的数据里截取对应页的内容
  return filteredTableData.value.slice(startIndex, endIndex)
})

// 页码变化事件（可选，监听页码变化做额外操作）
const handlePageChange = (page: number) => {
  console.log(`切换到第${page}页`)
  // 可选：滚动到表格顶部
  document.querySelector('.el-table')?.scrollIntoView({ behavior: 'smooth' })
}

</script>

<style scoped>
#s2{
  display: flex;
  justify-content: space-around;
}

/* 新增：调整查询条件间距，避免挤在一起 */
#s2 span {
  margin-right: 10px;
  align-items: center;
  display: flex;
}
</style>