<template>
  <div class="case-detail">
    <h2>案件详情: 案件 {{ caseId }}</h2>
    <div class="button-container">
      <el-button type="primary" @click="handleEditInfo">信息修改</el-button>
      <el-button type="success" @click="handleAddProgress">添加进展</el-button>
      <el-button type="success" @click="handleAddEvidence">添加证据</el-button>

    </div>
    <el-tabs v-model="activeTab">
      <el-tab-pane label="案件详情" name="details">
        <el-card class="case-section">
          <div slot="header" class="clearfix">
            <span>案件基本信息</span>
          </div>
          <el-row :gutter="20">
            <el-col :span="6">案件类型: {{ caseInfo.type }}</el-col>
            <el-col :span="6">状态: {{ caseInfo.status }}</el-col>
            <el-col :span="6">优先级: <span :style="{ color: priorityColor(caseInfo.priority) }">{{ caseInfo.priority
                }}</span></el-col>
            <el-col :span="6">创建日期: {{ caseInfo.createdDate }}</el-col>
          </el-row>
        </el-card>

        <el-card class="case-section">
          <div slot="header" class="clearfix">
            <span>案件描述</span>
          </div>
          <p>{{ caseInfo.description }}</p>
        </el-card>

        <el-card class="case-section">
          <div slot="header" class="clearfix">
            <span>案件特征</span>
          </div>
          <el-row :gutter="20">
            <el-col :span="12">涉案金额: {{ caseInfo.amount }}</el-col>
            <el-col :span="12">涉案人员: {{ caseInfo.involvedPersons }}</el-col>
          </el-row>
        </el-card>

        <el-card class="case-section">
          <div slot="header" class="clearfix">
            <span>案件进展</span>
          </div>
          <p>{{ caseInfo.progress }}</p>
        </el-card>

        <el-card class="case-section">
          <div slot="header" class="clearfix">
            <span>证据链</span>
          </div>
          <p v-for="(item, index) in caseInfo.evidenceChain" :key="index">{{ item }}</p>
        </el-card>
      </el-tab-pane>
      <el-tab-pane label="关系图" name="analysis">
        <!-- 分析结果内容 -->
        <div class="graph-container">
          <div id="knowledgeGraph" style="width: 800px; height: 600px;"></div>
        </div>
      </el-tab-pane>
    </el-tabs>
    <el-dialog title="修改案件信息" :visible.sync="dialogVisible" width="50%">
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="案件标题">
          <el-input v-model="editForm.title"></el-input>
        </el-form-item>
        <el-form-item label="案件类型">
          <el-input v-model="editForm.type"></el-input>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="editForm.status" placeholder="请选择状态">
            <el-option label="进行中" value="进行中"></el-option>
            <el-option label="待处理" value="待处理"></el-option>
            <el-option label="已完成" value="已完成"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="优先级">
          <el-input v-model="editForm.priority"></el-input>
        </el-form-item>
        <el-form-item label="案件描述">
          <el-input type="textarea" v-model="editForm.description"></el-input>
        </el-form-item>
        <el-form-item label="涉案人员">
          <el-input v-model="editForm.involvedPersons"></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleUpdate">确 定</el-button>
      </span>
    </el-dialog>
    //添加进展对话框
  <el-dialog title="添加进展" :visible.sync="progressDialogVisible" width="40%">
    <el-form label-width="80px">
      <el-form-item label="进展内容">
        <el-input v-model="progressContent" type="textarea"></el-input>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="progressDialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="handleSubmitProgress">确 定</el-button>
    </span>
</el-dialog>
//添加证据对话框
 <el-dialog title="添加证据" :visible.sync="evidenceDialogVisible" width="50%">
  <el-form :model="evidenceForm" label-width="100px">
    <el-form-item label="证据类别">
      <el-input v-model="evidenceForm.category"></el-input>
    </el-form-item>
    <el-form-item label="内容描述">
      <el-input type="textarea" v-model="evidenceForm.description"></el-input>
    </el-form-item>
    <el-form-item label="附件">
      <el-upload
        action="your-upload-api-url"
        :on-success="handleUploadSuccess"
        :file-list="evidenceForm.attachments">
        <el-button size="small" type="primary">点击上传</el-button>
      </el-upload>
    </el-form-item>
  </el-form>
  <span slot="footer" class="dialog-footer">
    <el-button @click="evidenceDialogVisible = false">取 消</el-button>
    <el-button type="primary" @click="handleAddEvidenceSubmit">确 定</el-button>
  </span>
</el-dialog>
  </div>
</template>

<script>
import * as echarts from 'echarts';
export default {
  name: 'caseDetail',
  props: ['id'], // 接收路由参数
  mounted() {
    this.renderGraph();
  },
  data() {
    return {
      activeTab: 'details',
      caseId: this.id,
      caseInfo: {
        title:"金融诈骗001案件",
        type: '经济犯罪',
        status: '进行中',
        priority: '高',
        createdDate: '2023-05-15',
        description: '这是一起涉嫌金融诈骗的案件，涉及多个受害人和跨境资金流动。',
        amount: '500万元人民币',
        involvedPersons: '张三、李四、王五',
        progress: '已完成初步证据收集，正在进行资金流向分析。',
        evidenceChain: ['证人证言:"无"', '物证:"涉案电脑一台"', '银行流水:"2023-05-10 16:30:00 A向B转出10万"'] //证据链内容
      },
       dialogVisible: false, // 弹窗是否可见
       editForm: { // 表单数据
        title: '',
        type: '',
        status: '',
        priority: '',
        description: '',
        involvedPersons: ''
      },
      evidenceDialogVisible: false, // 证据添加弹窗是否可见
      evidenceForm: { // 证据表单数据
      category: '',
      description: '',
      attachments: [],
    },   
      progressDialogVisible: false,//弹窗是否可见
      progressContent: ''//进展内容
    };
  },
  methods: {
    renderGraph() {
      const chartDom = document.getElementById('knowledgeGraph');
      const myChart = echarts.init(chartDom);

      // 知识图谱数据
      const nodes = [
        { id: '案件A', name: '案件A', category: '案件' },
        { id: '张三', name: '张三', category: '人员' },
        { id: '500万元', name: '500万元', category: '金额' },
        { id: '银行流水', name: '银行流水', category: '证据' },
        { id: '电子数据', name: '电子数据', category: '证据' },
      ];

      const links = [
        { source: '案件A', target: '张三' },
        { source: '案件A', target: '500万元' },
        { source: '案件A', target: '银行流水' },
        { source: '案件A', target: '电子数据' },
      ];

      const categories = [
        { name: '案件' },
        { name: '人员' },
        { name: '金额' },
        { name: '证据' }
      ];

      const option = {
        title: {
          text: '',
          left: 'center'
        },
        tooltip: {
          formatter: function (params) {
            return params.name;
          }
        },
        legend: [{
          data: categories.map(c => c.name)
        }],
        series: [{
          type: 'graph',
          layout: 'force',
          symbolSize: 60,
          roam: true,
          focusNodeAdjacency: true,
          edgeSymbol: ['arrow'],
          edgeSymbolSize: [4, 8],
          label: {
            show: true,
            position: 'right'
          },
          labelLayout: {
            hideOverlap: true
          },
          force: {
            repulsion: 300,
            edgeLength: 150
          },
          data: nodes.map(node => ({
            ...node,
            symbolSize: 60,
            itemStyle: { color: this.getNodeColor(node.category) }
          })),
          links: links,
          categories: categories
        }]
      };

      myChart.setOption(option);
    },
    getNodeColor(category) {
      const colors = {
        '案件': '#5470C6',
        '人员': '#91CC75',
        '金额': '#FAC858',
        '证据': '#EE6666'
      };
      return colors[category];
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
    },
    // 信息修改按钮点击事件处理
    handleEditInfo() {
       this.$message.info('点击了信息修改按钮');
      // 初始化表单数据
      this.editForm = {
        title: this.caseInfo.title,
        type: this.caseInfo.type,
        status: this.caseInfo.status,
        priority: this.caseInfo.priority,
        description: this.caseInfo.description,
        involvedPersons: this.caseInfo.involvedPersons
      };
      // 显示弹窗
      this.dialogVisible = true;
    },
    handleUpdate() {
      // 更新案件信息
      this.caseInfo.title = this.editForm.title;
      this.caseInfo.type = this.editForm.type;
      this.caseInfo.status = this.editForm.status;
      this.caseInfo.priority = this.editForm.priority;
      this.caseInfo.description = this.editForm.description;
      this.caseInfo.involvedPersons = this.editForm.involvedPersons;

      // 关闭弹窗
      this.dialogVisible = false;

      // 提示更新成功
      this.$message.success('案件信息修改成功');
    },
      // 证据添加按钮点击事件处理
    handleAddEvidence() {
    this.$message.info('点击了证据添加按钮');
    this.evidenceDialogVisible = true;
  },
  handleAddEvidenceSubmit() {
    // 这里可以添加实际的证据提交逻辑
    this.caseInfo.evidenceChain.push(`证人证言:"${this.evidenceForm.description}"`);
    this.evidenceDialogVisible = false;
    this.$message.success('证据添加成功');
  },
  handleUploadSuccess(response, file, fileList) {
    // 处理上传成功后的逻辑
    this.evidenceForm.attachments = fileList;
  },
  handleAddProgress() {
    this.progressDialogVisible = true;
    this.progressContent = '';
  
  },
  handleSubmitProgress() {
    if (this.progressContent.trim()) {
      const now = new Date();
      const timeStr = now.toLocaleString(); // 获取当前时间
      const newProgress = `${timeStr}：${this.progressContent}`;
      
      // 追加新进展
      this.caseInfo.progress += `\n${newProgress}`;
      
      this.$message.success('进展已添加');
      this.progressDialogVisible = false;
    } else {
      this.$message.warning('请输入进展内容');
     } 
    }
  }
};
</script>

<style scoped>
/* 全局样式优化 */
.case-detail {
  padding: 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

h2 {
  color: #303133;
  font-size: 24px;
  margin-bottom: 20px;
}

.case-section {
  margin-bottom: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

/* 卡片样式优化 */
.el-card {
  background-color: #fff;
  border: none;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  /* 增加阴影 */
  margin-bottom: 20px;
  transition: transform 0.3s, box-shadow 0.3s;
}

.el-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  /* 悬停时增加阴影 */
}

/* 按钮容器样式优化 */
.button-container {
  margin-top: 20px;
  margin-bottom: 20px;
  text-align: left;
}

/* 按钮样式优化 */
.el-button--primary {
  background-color: #409EFF;
  /* 主色调蓝色 */
  border-color: #409EFF;
  color: #FFFFFF;
  transition: background-color 0.3s ease, border-color 0.3s ease, transform 0.3s;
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

.graph-container {
  padding: 20px;
  background-color: #f9f9f9;
  display: flex;
  align-items: center;
  justify-content: center;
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
</style>