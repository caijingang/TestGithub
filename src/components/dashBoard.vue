<template>
  <div class="page-warapper">
    <div class="case-container">
      <!-- 顶部区域 -->
      <div class="header">
        <h1>欢迎使用检察案件智能管理系统</h1>
        <p>本系统通过人工智能技术实现精准监督与效率提升，聚焦经济犯罪案件的实体监管与案卡填录过程优化。</p>
      </div>

      <!-- 核心功能区域 -->
      <div class="core-functions">

        <div class="function-item" v-for="item in functions" :key="item.title">
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <button @click="handleExperience(item)">立即体验</button>
        </div>
      </div>
    </div>
  </div>

</template>

<script>
export default {
  data() {
    return {
      functions: [
        {
          title: '对话助手',
          description: '基于法律条文和案例参考的精确解答，提供办理事务的跳转路径，具备深度思考能力。',
        },
        {
          title: '文书智能体',
          description: '文字、逻辑核查，文书实体抽取，AI文书搜索，确保信息提取的准确性。',
        },
        {
          title: '办案智能体',
          description: '多模态数据支持，三维度案件分析报告，可调权重的审查建议，关联图谱可视化。',
        },
      ],
    };
  },
  methods: {
    handleExperience(item) {
      // 处理“立即体验”按钮点击事件
      console.log(`体验 ${item.title}`);
      switch (item.title) {
        case '对话助手':
          this.$router.push({ name: 'ChatWindow' });
          break;
        case '文书智能体':
          this.$router.push({ name: 'textAnalyse' });
          break;
        case '办案智能体':
          this.$router.push({ name: 'legalReasoning' });
          break;
        default:
          console.warn('未知功能:', item.title);
      }
    },
  },
};
</script>

<style scoped>
/* 顶部区域样式优化 */
.header {
  background-color: #0072C6;
  color: white;
  padding: 50px;
  text-align: center;
  border-radius: 8px;
  margin-bottom: 30px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  /* 增加阴影 */
}

.header h1 {
  margin: 0;
  font-size: 36px;
  font-weight: bold;
  /* 加粗字体 */
}

.header p {
  margin: 10px 0 0;
  font-size: 18px;
  /* 增大字体 */
  opacity: 0.8;
  /* 减低透明度 */
}

/* 核心功能区域样式优化 */
.core-functions {
  display: flex;
  justify-content: space-around;
  margin-top: 40px;
  flex-wrap: wrap;
  /* 支持响应式布局 */
}

.function-item {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 20px;
  text-align: center;
  width: 300px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  /* 增加阴影 */
  transition: transform 0.3s, box-shadow 0.3s;
  margin-bottom: 20px;
  /* 增加间距 */
}

.function-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  /* 悬停时增加阴影 */
}

/* 按钮样式优化 */
.function-item button {
  background-color: #409EFF;
  /* 主色调蓝色 */
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s, transform 0.3s;
}

.function-item button:hover {
  background-color: #66b1ff;
  /* 悬停时颜色加深 */
  transform: translateY(-2px);
  /* 上浮效果 */
}

/* 页面容器样式优化 */
.case-container {
  font-family: Arial, sans-serif;
  max-width: 1200px;
  margin: 20px auto;
  padding: 30px;
  border: 1px solid #e0e0e0;
  background-color: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  /* 增加阴影 */
  border-radius: 10px;
}
</style>