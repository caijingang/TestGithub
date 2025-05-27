<template>
  <div class="aside" style="height: 100%; width: 100%">
    <el-row class="tac" style="height: 100%; width: 100%">
      <el-col :span="12" style="height: 100%; width: 100%">
        <el-menu default-active="/dashBoard" router class="el-menu-vertical-demo" @open="handleOpen"
          @close="handleClose" background-color="#001529" text-color="#fff" active-text-color="#0072C6"
          style="height: 100%; width: 100%">
          <el-menu-item index="/dashBoard">
            <i class="el-icon-platform-eleme"></i>
            <span slot="title">仪表盘</span>
          </el-menu-item>
          <el-menu-item index="/caseManager">
            <i class="el-icon-files"></i>
            <span slot="title">案件管理</span>
          </el-menu-item>
          <el-menu-item index="/ChatWindow">
            <i class="el-icon-document"></i>
            <span slot="title">AI对话</span>
          </el-menu-item>

          <el-submenu>
            <template slot="title">
              <i class="el-icon-location"></i>
              <span>文书智能体</span>
            </template>
            <el-menu-item-group>
              <el-menu-item index="/textManage">文书管理</el-menu-item>
              <el-menu-item index="/textSearch">文书搜索</el-menu-item>
            </el-menu-item-group>

          </el-submenu>
          <el-submenu index="/pagesTwo">
            <template slot="title">
              <i class="el-icon-location"></i>
              <span>办案智能体</span>
            </template>
            <el-menu-item-group>
              <el-menu-item index="/evidenceReview">证据链审查</el-menu-item>
              <el-menu-item index="/legalReasoning">法律适用推演</el-menu-item>
              <el-menu-item index="/calculateSentencing">量刑梯度测算</el-menu-item>
            </el-menu-item-group>

          </el-submenu>
        </el-menu>
      </el-col>
    </el-row>
  </div>
</template>

<script>
export default {
  methods: {
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
    },
  },
};
</script>

<style scoped>
/* 侧边栏样式优化 */
.aside {
  background-color: #001529;
  height: 100%;
  width: 240px;
  /* 固定宽度 */
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
  /* 添加阴影 */
  transition: width 0.3s;
  /* 添加过渡效果 */
}

.aside:hover {
  width: 260px;
  /* 鼠标悬停时增加宽度 */
}

.el-menu {
  border-right: none;
  /* 移除右侧边框 */
}

.el-menu-item,
.el-submenu__title {
  height: 50px;
  /* 增加高度 */
  line-height: 50px;
  /* 居中对齐 */
  font-size: 14px;
  /* 增大字体 */
}

.el-menu-item:hover,
.el-submenu__title:hover {
  background-color: rgba(0, 114, 198, 0.1);
  /* 悬停时的背景色 */
}

.el-menu-item.is-active {
  background-color: rgba(0, 114, 198, 0.2);
  /* 选中时的背景色 */
}

.el-submenu .el-menu-item {
  padding-left: 50px !important;
  /* 增加子菜单项的缩进 */
}

/* 图标样式优化 */
.el-menu-item i,
.el-submenu__title i {
  color: #fff;
  margin-right: 10px;
  /* 增加图标与文字之间的间距 */
}

/* 标题样式优化 */
.el-menu-item span,
.el-submenu__title span {
  font-weight: 500;
  /* 加粗字体 */
}

/* 子菜单样式优化 */
.el-menu--inline {
  background-color: #000c17;
  /* 子菜单背景色 */
}

.el-menu--inline .el-menu-item {
  height: 40px;
  /* 子菜单项高度 */
  line-height: 40px;
  /* 子菜单项居中对齐 */
}

.el-menu--inline .el-menu-item:hover {
  background-color: rgba(0, 114, 198, 0.1);
  /* 子菜单项悬停时的背景色 */
}
</style>