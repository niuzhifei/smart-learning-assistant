<template>
  <div id="s1">
    <div id="i1">
      <img src="/1770803676771.png" id="i2">
      <br><br>
      <img src="/u794.png">
    </div>
    <div id="i3">
      <!-- 标题容器 -->
      <div class="title-group">
        <h2>智能学习辅助系统</h2>
      </div>
      <div class="form-item">
        <span class="label">用户名</span>
        <el-input v-model="username"/>
      </div>
      <div class="form-item">
        <span class="label">密码</span>
        <el-input v-model="password" type="password" show-password/>
      </div>
      <!-- 按钮容器 -->
      <div class="btn-group">
        <el-button type="primary" @click="tiaozhuan" :disabled="isShow1">登录</el-button>
        <el-button type="primary" :disabled="isShow2" @click='qingkong'>取消</el-button>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, watchEffect } from 'vue'
import {useRouter} from 'vue-router'
let router=useRouter()
let username = ref('')
let password = ref('')
let isShow1 = ref(false)
let isShow2 = ref(false)

watchEffect(() => {
  isShow1.value = !(username.value !== '' && password.value !== '')
  isShow2.value = !(username.value !== '' || password.value !== '')
})

function tiaozhuan() {
  // 登录逻辑
router.push('/show')

}



function qingkong(){
    username.value=''
    password.value=''

}
</script>

<style scoped>
#i2 {
    /* 图片hhzfsbdg 调整大小 */
  width: 150px !important;
  height: auto !important;
}

#s1 {
    /* 整体布局  有黑框 border属性 还充当了flex  */
  width: 90%;
  margin: 0 auto;
  border: 1px solid #000;
  display: flex;
  justify-content: space-between;
  align-items: center;
  min-height: 500px;
}

#i1 {
  margin: 0;
}

/* 核心修改：增大右侧区域尺寸 */
#i3 {
  background-color: rgb(232, 252, 252);
  width: 450px; /* 从300px增大到450px，可按需调整 */
  padding: 80px 50px; /* 增大内边距，让内容不贴边 */
  margin-left: auto;
  margin-right: 15%; /* 微调右侧间距，适配更大的区域 */
  border-radius: 8px; /* 加圆角，更美观 */
}

.form-item {
  display: flex;
  align-items: center;
  gap: 10px; /* 增大标签和输入框间距 */
  margin-bottom: 20px; /* 增大表单项间距 */
}

.label {
  white-space: nowrap;
  width: 70px; /* 微调标签宽度，适配更大区域 */
  text-align: right;
  font-size: 16px; /* 增大标签字体 */
}

/* 增大输入框宽度，适配更大的区域 */
.form-item .el-input {
  width: 280px !important;
}

/* 标题样式优化 */
.title-group {
  text-align: center; /* 标题居中 */
  margin-bottom: 30px; /* 标题和表单间距 */
}
.title-group h2 {
  margin: 0;
  font-size: 24px; /* 增大标题字体 */
  color: #333;
}

/* 按钮容器样式 */
.btn-group {
  display: flex;
  justify-content: center;
  gap: 15px; /* 增大按钮间距 */
  margin-top: 25px; /* 增大按钮和表单间距 */
}
/* 增大按钮尺寸 */
.btn-group .el-button {
  padding: 10px 25px;
  font-size: 16px;
}
</style>