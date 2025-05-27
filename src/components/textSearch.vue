<template>
  <div class="text-search-container">
    <!-- 标题 -->
    <h2>AI文书搜索</h2>

    <!-- 输入框和搜索按钮 -->
    <el-input v-model="searchKeyword" placeholder="请输入搜索关键词" style="width: 100%; margin-bottom: 10px;"></el-input>
    <el-button type="primary" @click="handleSearch">搜索</el-button>

    <div v-if="searchResults.length > 0">
  <h3>搜索结果</h3>
  <p>找到 {{ searchResults.length }} 个结果:</p>
  <ul>
    <li v-for="(result, index) in searchResults" :key="index">
      <strong>文档 {{ index + 1 }} (相关性: {{ result.relevance }}%)</strong>
      <ul>
        <li v-for="(item, idx) in result.items" :key="idx">{{ item }}</li>
      </ul>
    </li>
  </ul>
</div>
<div v-else>
  <p v-if="!searchKeyword">请输入关键词以开始搜索</p>
  <p v-else>没有找到相关结果</p>
</div>
  </div>
</template>

<script>
export default {
  name: 'textSearch',
  data() {
    return {
      searchKeyword: '',
      searchResults: []
    };
  },
 methods: {
  handleSearch() {
    if (!this.searchKeyword.trim()) {
      this.searchResults = [];
      return;
    }

    // 模拟搜索逻辑（可根据关键词匹配返回不同结果）
    const keyword = this.searchKeyword.toLowerCase();
    const mockResults = [
      { relevance: 95, items: ['涉及金额超过500万元的案件处理要点', '跨境资金流动证据收集规范'] },
      { relevance: 85, items: ['电子数据取证流程规范', '证人证言与电子证据关联分析方法'] },
      { relevance: 75, items: ['主犯/从犯量刑差异分析', '退赃减刑幅度计算模型'] }
    ];

    // 简单模糊匹配 item 内容是否包含关键词
    const filteredResults = mockResults.filter(result =>
      result.items.some(item => item.toLowerCase().includes(keyword))
    );

    this.searchResults = filteredResults;
  }
}
};
</script>

<style scoped>
.text-search-container {
  padding: 20px;
  font-family: Arial, sans-serif;
}

h2 {
  margin-bottom: 20px;
}

h3 {
  margin-top: 30px;
  margin-bottom: 10px;
}

ul {
  list-style-type: disc;
  padding-left: 20px;
}

ul ul {
  list-style-type: circle;
  padding-left: 20px;
}

strong {
  display: block;
  margin-bottom: 5px;
}
</style>