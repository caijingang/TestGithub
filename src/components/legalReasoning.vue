<template>
  <div class="legal-reasoning">
    <h2>法律适用推演</h2>

    <!-- 案件ID输入 -->
    <div class="case-id-input">
      <div class="input-group">
        <label for="caseId">案件ID:</label>
        <input type="text" id="caseId" v-model="caseId" placeholder="请输入案件ID">
        <button @click="loadLegalReasoning">加载推演内容</button>
      </div>
      <div class="input-hint">
        提示：请输入有效的案件ID，例如：2023-CR-00123
      </div>
    </div>

    <!-- 案件特征输入 -->
    <div v-if="showCaseDetails" class="case-details">
      <h4>案件特征:</h4>
      <div class="detail-form">
        <label>
          罪名类型:
          <input type="text" v-model="caseDetails.crimeType" />
        </label>
        <label>
          涉案金额:
          <input type="text" v-model="caseDetails.amount" />
        </label>
        <label>
          角色:
          <select v-model="caseDetails.role">
            <option value="">请选择</option>
            <option value="主犯">主犯</option>
            <option value="从犯">从犯</option>
          </select>
        </label>
      </div>
    </div>

    <!-- 分析按钮 -->
    <el-button @click="handleAnalyze" :disabled="!showCaseDetails" class="analyze-button">
      分析法律适用
    </el-button>

    <div v-if="analysisResult" class="analysis-result">
      <h4>分析结果</h4>

      <div class="relevant-laws">
        <h5>相关法律:</h5>
        <ul>
          <li v-for="(law, index) in analysisResult.relevantLaws" :key="index">
            {{ `${law.law}: ${law.description}` }}
          </li>
        </ul>
      </div>

      <div class="similar-cases">
        <h5>相似案例:</h5>
        <ul>
          <li v-for="(cse, index) in analysisResult.similarCases" :key="index">
            {{ `${cse.id} (${(cse.relevance * 100).toFixed(0)}%相关): ${cse.summary}` }}
          </li>
        </ul>
      </div>

      <div v-if="analysisResult.deviationWarning" class="deviation-warning">
        <h5>偏差预警:</h5>
        <p>{{ analysisResult.deviationWarning }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'legalReasoning',
  data() {
    return {
      caseId: '', // 存储用户输入的案件ID
      showCaseDetails: false, // 控制是否显示案件特征输入区域
      caseDetails: {
        crimeType: '',
        amount: '',
        role: ''
      },
      analysisResult: null // 存储分析结果
    };
  },
  methods: {
    // 加载法律适用推演内容
    loadLegalReasoning() {
      if (this.caseId.trim() === '') {
        alert('请输入案件ID');
        return;
      }

      // 这里可以添加实际的API调用或数据加载逻辑
      // 模拟延迟加载
      setTimeout(() => {
        this.showCaseDetails = true; // 显示案件特征输入区域
        this.analysisResult = null; // 清空之前的分析结果
      }, 500);
    },
    // 分析法律适用
    handleAnalyze() {
      if (!this.showCaseDetails) {
        return; // 如果未加载案件特征，不执行分析
      }

      // 模拟法律适用推演过程
      setTimeout(() => {
        this.analysisResult = {
          relevantLaws: [
            { law: '刑法第191条', description: '洗钱罪认定标准' },
            { law: '刑法第264条', description: '盗窃罪认定标准' }
          ],
          similarCases: [
            { id: '2022京0101刑初123号', relevance: 0.85, summary: '相似金额的经济犯罪案件判决' },
            { id: '2021沪0115刑初456号', relevance: 0.75, summary: '涉及相同罪名的案件判决' }
          ],
          deviationWarning: '注意主犯/从犯认定可能存在偏差，建议复核证据链完整性'
        };
      }, 1000);
    }
  }
};
</script>

<style scoped>
.legal-reasoning {
  padding: 20px;
}

.case-id-input {
  margin-bottom: 20px;
}

.input-group {
  display: flex;
  align-items: center;
  background-color: #f8f9fa;
  border-radius: 4px;
  padding: 10px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.input-group:hover {
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.input-group label {
  font-weight: 600;
  margin-right: 10px;
  color: #333;
}

.input-group input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
  transition: border-color 0.3s ease;
}

.input-group input:focus {
  border-color: #007bff;
  outline: none;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.input-group button {
  margin-left: 10px;
  padding: 8px 16px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.input-group button:hover {
  background-color: #218838;
}

.input-hint {
  margin-top: 8px;
  font-size: 12px;
  color: #6c757d;
  padding-left: 6px;
}

.case-details {
  margin-bottom: 20px;
}

.detail-form {
  display: flex;
  flex-direction: column;
  margin-top: 10px;
}

.detail-form label {
  margin-bottom: 10px;
}

.detail-form input,
.detail-form select {
  padding: 8px 12px;
  margin-top: 5px;
  border-radius: 4px;
  border: 1px solid #b8c2cc;
  transition: all 0.3s ease;
}

.detail-form input:focus,
.detail-form select:focus {
  border-color: #007bff;
  outline: none;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

button {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #0056b3;
}

.analyze-button {
  margin-top: 20px;
  width: 100%;
  max-width: 300px;
  padding: 10px 16px;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.analysis-result {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.relevant-laws ul,
.similar-cases ul {
  list-style-type: none;
  padding-left: 0;
}

.relevant-laws li,
.similar-cases li {
  padding: 5px 0;
}

.deviation-warning {
  margin-top: 20px;
  padding: 15px;
  background-color: #fff3cd;
  border: 1px solid #ffeeba;
  border-radius: 4px;
}
</style>