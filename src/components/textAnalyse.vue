<template>
  <div class="text-analyse-container">
    <!-- 标题 -->
    <h2>文书详情: 法律文书 1</h2>

    <!-- 标签页 -->
    <div class="tabs">
      <button :class="{ active: activeTab === 'content' }" @click="activeTab = 'content'">文书内容</button>
      <button :class="{ active: activeTab === 'analysis' }" @click="activeTab = 'analysis'">分析结果</button>
    </div>

    <!-- 基本信息区域 -->
    <div class="info-box" v-if="activeTab === 'content'">
      <p><strong>文书类型:</strong> 审查报告</p>
      <p><strong>创建日期:</strong> 2023-05-20</p>
    </div>

    <!-- 正文区域 -->
    <div class="content-box" v-if="activeTab === 'content'">
      <h3>文书正文</h3>
      <p>这是一份示例法律文书内容。</p>
      <p>经审查，本案涉案金额为500万元人民币，涉及多名受害人。证据包括银行流水、证人证言和电子数据。需要进一步核实资金流向与证人证言的一致性。</p>
    </div>

    <!-- 分析结果区域（示例） -->
    <div class="analysis-box" v-if="activeTab === 'analysis'">
      <h3>分析结果</h3>
      <p>这里是分析结果的内容。</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeTab: 'content', // 默认激活文书内容标签页
    };
  },
};
</script>

<style scoped>
.text-analyse-container {
  padding: 20px;
  font-family: Arial, sans-serif;
}

h2 {
  margin-bottom: 20px;
}

.tabs {
  display: flex;
  margin-bottom: 20px;
}

.tabs button {
  padding: 10px 20px;
  margin-right: 10px;
  border: none;
  background-color: #f0f0f0;
  cursor: pointer;
  border-radius: 4px;
}

.tabs button.active {
  background-color: #1e90ff;
  color: white;
}

.info-box, .content-box, .analysis-box {
  background-color: #f9f9f9;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
}

.info-box p {
  margin: 5px 0;
}

.content-box h3, .analysis-box h3 {
  margin-top: 0;
}

.content-box p, .analysis-box p {
  margin: 10px 0;
}
</style>