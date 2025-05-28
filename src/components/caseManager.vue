<template>
  <div class="case-manager">
    <el-button type="primary" @click="showAddCaseDialog">新增案件</el-button>
    <el-table :data="cases" style="width: 100%;margin-top: 10px;">
      <el-table-column prop="id" label="ID" width="50"></el-table-column>
      <el-table-column prop="title" label="案件标题"></el-table-column>
      <el-table-column prop="type" label="案件类型"></el-table-column>
      <el-table-column label="状态">
        <template slot-scope="scope">
          <el-select v-model="scope.row.status" placeholder="请选择">
            <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </template>
      </el-table-column>
      <el-table-column prop="priority" label="优先级">
        <template slot-scope="scope">
          <span :style="{ color: priorityColor(scope.row.priority) }">{{ scope.row.priority }}</span>
        </template>
      </el-table-column>
      <el-table-column prop="createdDate" label="创建日期"></el-table-column>
      <el-table-column label="操作">
        <template slot-scope="scope">
          <el-button size="mini" type="danger" @click="handleDelete(scope.$index, scope.row)">删除</el-button>
          <el-button size="mini" type="primary" @click="handleViewDetails(scope.row.id)">查看详情</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 添加案件弹窗 -->
    <el-dialog title="新增案件" :visible.sync="addCaseDialogVisible" width="40%" :close-on-click-modal="false"
      :close-on-press-escape="false" center>
      <el-form :model="newCase" label-width="100px" style="padding: 20px;">
        <el-form-item label="案件标题">
          <el-input v-model="newCase.title" placeholder="请输入案件标题" style="width: 100%;"></el-input>
        </el-form-item>
        <el-form-item label="案件类型">
          <el-input v-model="newCase.type" placeholder="请输入案件类型" style="width: 100%;"></el-input>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="newCase.status" placeholder="请选择状态" style="width: 100%;">
            <el-option v-for="item in statusOptions" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="优先级">
          <el-select v-model="newCase.priority" placeholder="请选择优先级" style="width: 100%;">
            <el-option v-for="item in priorityOptions" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="案件描述">
          <el-input v-model="newCase.describe" placeholder="请输入案件描述" type="textarea" :rows="3"
            style="width: 100%;"></el-input>
        </el-form-item>
        <el-form-item label="涉案人员">
          <el-input v-model="newCase.persion" placeholder="请输入涉案人员" style="width: 100%;"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="addCaseDialogVisible = false" style="margin-right: 10px;">
          取 消
        </el-button>
        <el-button type="primary" @click="addCase"
          style="background-color: var(--primary-color); border-color: var(--primary-color); color: #66B1FF;">
          确 定
        </el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'caseManager',
  data() {
    return {
      cases: [
        { id: 1, title: '经济犯罪案件001', type: '经济犯罪', status: '进行中', priority: '高', createdDate: '2023-05-15' },
        { id: 2, title: '金融诈骗案件002', type: '金融犯罪', status: '待处理', priority: '中', createdDate: '2023-05-18' },
        { id: 3, title: '网络赌博案件003', type: '网络犯罪', status: '已完成', priority: '低', createdDate: '2023-05-20' }
      ],
      addCaseDialogVisible: false,
      newCase: {
        title: '',
        type: '',
        status: '',
        priority: '',
        describe: '',
        persion: ''
      },
      statusOptions: [
        { value: '进行中', label: '进行中' },
        { value: '待处理', label: '待处理' },
        { value: '已完成', label: '已完成' }
      ],
      priorityOptions: [
        { value: '高', label: '高' },
        { value: '中', label: '中' },
        { value: '低', label: '低' }
      ]
    };
  },
  methods: {
    showAddCaseDialog() {
      this.addCaseDialogVisible = true;
    },
    addCase() {
      // 这里可以添加实际的新增逻辑，例如向后端发送请求
      this.cases.push({
        id: this.cases.length + 1,
        title: this.newCase.title,
        type: this.newCase.type,
        status: this.newCase.status,
        priority: this.newCase.priority,
        createdDate: new Date().toISOString().slice(0, 10)
      });
      this.addCaseDialogVisible = false;
      this.newCase = {
        title: '',
        type: '',
        status: '',
        priority: ''
      };
    },
    handleEdit(index, row) {
      console.log('编辑案件:', row);
      // 这里可以添加实际的编辑逻辑
    },
    handleDelete(index, row) {
      console.log('删除案件:', row);
      // 这里可以添加实际的删除逻辑
      this.cases.splice(index, 1);
    },
    handleViewDetails(id) {
      // 跳转到案件详情页面
      console.log(id);
      
      this.$router.push({ name: 'caseDetail', params: { id: id } });
    },
    priorityColor(priority) {
      switch (priority) {
        case '高':
          return 'red';
        case '中':
          return 'orange';
        case '低':
          return 'green';
        default:
          return '';
      }
    }
  }
};
</script>

<style scoped>
/* 全局样式优化 */
.case-manager {
  padding: 20px;
}

/* 弹窗标题样式优化 */
.el-dialog__title {
  font-size: 18px;
  color: #303133;
  font-weight: bold;
}

/* 按钮样式优化 */
.el-button--primary {
  background-color: #409EFF;
  /* 主色调蓝色 */
  border-color: #409EFF;
  color: #FFFFFF;
  transition: background-color 0.3s ease, border-color 0.3s ease;
  border-radius: 4px;
  /* 添加圆角 */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  /* 添加轻微阴影 */
}

.el-button--primary:hover {
  background-color: #66b1ff;
  /* 悬停时颜色加深 */
  border-color: #66b1ff;
  transform: translateY(-2px);
  /* 添加轻微上浮效果 */
}

/* 表格样式优化 */
.el-table {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  /* 增加阴影 */
  border: 1px solid #ebeef5;
  /* 添加边框 */
}

/* 弹窗样式优化 */
.el-dialog {
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  /* 增加阴影 */
  border: none;
  /* 移除边框 */
}

/* 表单项样式优化 */
.el-form-item {
  margin-bottom: 20px;
  padding: 10px;
  /* 增加内边距 */
  background-color: #f9f9f9;
  /* 背景颜色 */
  border-radius: 4px;
  /* 圆角 */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  /* 轻微阴影 */
}

/* 输入框样式优化 */
.el-input__inner {
  border-radius: 4px;
  border: 1px solid #dcdfe6;
  transition: border-color 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.05);
  /* 内阴影 */
}

.el-input__inner:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
  /* 聚焦时的光晕效果 */
}

/* 清除浮动样式 */
.clearfix:before,
.clearfix:after {
  display: table;
  content: "";
}

.clearfix:after {
  clear: both;
}
</style>
