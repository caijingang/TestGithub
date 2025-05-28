<template>
  <div class="text-search-container">
    <!-- 标题 -->
    <h2>AI文书搜索</h2>

    <!-- 输入框和搜索按钮 -->
    <el-input v-model="searchKeyword" placeholder="请输入搜索关键词" style="width: 100%; margin-bottom: 10px;"></el-input>
    <el-button type="primary" @click="handleSearch">搜索</el-button>

    <!-- 搜索结果 -->
    <div v-if="hasSearched && searchResults.length > 0">
      <h3>搜索结果</h3>
      <p>找到 {{ searchResults.length }} 个结果:</p>
      <ul>
        <li v-for="(result, index) in searchResults" :key="index">
          <span>
              <strong>文档 {{ index + 1 }} (相关性: {{ result.relevance }}%)</strong>
            <button @click="viewDetails(result)">查看详情</button>
          </span>
         
          <ul>
            <li v-for="(item, idx) in result.items" :key="idx">{{ item }}</li>
          </ul>
        </li>
      </ul>
    </div>
    <div v-else-if="hasSearched && searchResults.length === 0">
      <p>没有找到相关结果</p>
    </div>
    <div v-else>
      <p>请输入关键词并点击搜索按钮开始搜索</p>
    </div>
  </div>
</template>
<script>
export default {
  name: 'textSearch',
  data() {
    return {
      searchKeyword: '',
      searchResults: [],
      hasSearched: false // 添加一个标志位来跟踪是否已执行搜索
    };
  },
  methods: {
    handleSearch() {
      this.hasSearched = false; // 初始化 hasSearched 为 false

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
      this.hasSearched = true; // 设置 hasSearched 为 true，表示已执行搜索
    },
    viewDetails(result) {
      // 这里可以添加查看详细信息的逻辑
      console.log('查看详细信息:', result);
      this.$router.push({ name: 'textAnalyse', params: { id: result.id } });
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
  display: inline-block;
  margin-bottom: 5px;
}

button {
  margin-left: 10px;
  background-color: #409EFF; /* 设置背景颜色为蓝色 */
  color: white; /* 设置文字颜色为白色 */
  border: none; /* 移除边框 */
  border-radius: 4px; /* 添加圆角 */
  padding: 4px 8px; /* 调整内边距 */
  cursor: pointer; /* 鼠标悬停时显示指针 */
}

button:hover {
  background-color: #66B1FF; /* 鼠标悬停时的背景颜色 */
}
</style>