<template>
  <div class="calculation-container">
    <!-- 标题 -->
    <h2>⚖️ 量刑建议测算</h2>

    <!-- 案件ID输入区域 -->
    <div class="input-section card">
      <h3>🔍 请输入案件ID以查看详情和量刑建议</h3>
      <div>
        <label for="caseId">🔖 案件ID:</label>
        <input type="text" v-model="caseId" id="caseId" placeholder="请输入案件ID">
      </div>
      <el-button @click="fetchCaseDetailsAndCalculateSentence" type="primary">🔎 查询并计算量刑建议</el-button>
    </div>

    <!-- 输入区域 -->
    <div v-if="showInputForm" class="input-section card">
      <div>
        <label for="crimeType">犯罪类型:</label>
        <input type="text" v-model="crimeType" id="crimeType" placeholder="请输入犯罪类型">
      </div>

      <!-- 角色选择 -->
      <div>
        <label for="role">角色:</label>
        <select v-model="role" id="role">
          <option value="main">主犯</option>
          <option value="accomplice">从犯</option>
        </select>
      </div>

      <!-- 金额输入 -->
      <div>
        <label for="amount">金额 (万元):</label>
        <input type="number" v-model="amount" id="amount" placeholder="请输入金额">
      </div>

      <!-- 其他因素 -->
      <div>
        <label for="otherFactors">其他因素:</label>
        <select v-model="otherFactors" id="otherFactors">
          <option value="none">无加重或减轻情节</option>
          <option value="aggravating">有加重情节</option>
          <option value="mitigating">有减轻情节</option>
        </select>
      </div>
    </div>


    <!-- 结果显示区域 -->
    <div v-if="sentenceResult" class="result-section">
      <h3>量刑建议</h3>
      <p>建议量刑区间: {{ sentenceResult.sentenceRange }}</p>
      <h4>计算依据:</h4>
      <ul>
        <li v-for="(basis, index) in sentenceResult.basis" :key="index">{{ basis }}</li>
      </ul>
      <p><strong>说明:</strong> 根据《最高人民法院关于常见犯罪的量刑指导意见》，综合考虑案件特征计算得出。</p>
    </div>

    <!-- 案件详情显示区域 -->
    <div v-if="caseDetails" class="case-details-section">
      <h3>案件详情</h3>
      <p><strong>案件编号:</strong> {{ caseDetails.id }}</p>
      <p><strong>犯罪类型:</strong> {{ crimeType }}</p>
      <p><strong>角色:</strong> {{ role === 'main' ? '主犯' : '从犯' }}</p>
      <p><strong>金额:</strong> {{ amount }} 万元</p>
      <p><strong>其他因素:</strong> {{ otherFactorsDescription }}</p>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      caseId: '',
      showInputForm: false,
      crimeType: '',
      role: 'main', // 角色，默认为主犯
      amount: 0, // 金额，默认为0
      otherFactors: 'none', // 其他因素，默认为无加重或减轻情节
      sentenceResult: null, // 量刑建议结果
      caseDetails: null // 案件详情
    };
  },
  computed: {
    otherFactorsDescription() {
      switch (this.otherFactors) {
        case 'none':
          return '无加重或减轻情节';
        case 'aggravating':
          return '有加重情节';
        case 'mitigating':
          return '有减轻情节';
        default:
          return '';
      }
    }
  },
  methods: {
    fetchCaseDetailsAndCalculateSentence() {
      // 这里应该调用API来获取真实的案件详情
      // 下面是模拟数据
      this.caseDetails = {
        id: this.caseId,
        // 假设这里是从服务器获取的数据
        crimeType: '盗窃',
        role: 'main',
        amount: 600,
        otherFactors: 'aggravating'
      };

      // 使用案件详情填充表单字段
      this.crimeType = this.caseDetails.crimeType;
      this.role = this.caseDetails.role;
      this.amount = this.caseDetails.amount;
      this.otherFactors = this.caseDetails.otherFactors;

      // 显示输入表单以便用户可以进行调整
      this.showInputForm = true;

      // 然后调用计算方法
      this.calculateSentence();
    },
    name: 'calculateSentencing',
    calculateSentence() {
      // 初始化基准刑（假设基准刑为1年）
      let baseSentence = 1;

      // 根据角色调整基准刑
      if (this.role === 'main') {
        baseSentence *= 1.5; // 主犯增加50%基准刑
      } else if (this.role === 'accomplice') {
        baseSentence *= 0.5; // 从犯减少50%基准刑
      }

      // 根据金额调整基准刑
      if (this.amount > 500) {
        baseSentence *= 1.2; // 金额超过500万元，增加20%基准刑
      }

      // 根据其他因素调整基准刑（这里简化处理）
      if (this.otherFactors === 'aggravating') {
        baseSentence *= 1.2; // 有加重情节，增加20%基准刑
      } else if (this.otherFactors === 'mitigating') {
        baseSentence *= 0.8; // 有减轻情节，减少20%基准刑
      }

      // 确定量刑区间（简化为基准刑的上下浮动20%）
      const minSentence = Math.ceil(baseSentence * 0.8);
      const maxSentence = Math.floor(baseSentence * 1.2);

      // 构建量刑建议结果
      this.sentenceResult = {
        sentenceRange: `${minSentence} - ${maxSentence}年`,
        basis: [
          `角色影响: ${this.role === 'main' ? '主犯增加50%基准刑' : '从犯减少50%基准刑'}`,
          `金额影响: ${this.amount > 500 ? '金额超过500万元，增加20%基准刑' : '金额未超过500万元'}`,
          `其他因素: ${this.otherFactors === 'none' ? '无加重或减轻情节' : this.otherFactors === 'aggravating' ? '有加重情节' : '有减轻情节'}`
        ]
      };
    }
  }
};
</script>

<style scoped>
.calculation-container {
  padding: 30px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f8f9fa;
}

.card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 20px;
}

h2 {
  color: #343a40;
  margin-bottom: 20px;
}

h3 {
  color: #495057;
  margin-bottom: 15px;
}

label {
  display: block;
  margin-bottom: 5px;
  color: #6c757d;
}

select,
input {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 1rem;
}

button {
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

ul {
  list-style-type: disc;
  padding-left: 20px;
}

.result-section p {
  font-size: 1.1rem;
}
</style>