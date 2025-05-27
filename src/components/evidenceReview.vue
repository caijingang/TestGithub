<template>
  <div class="evidence-review">
    <h2>证据链审查</h2>

    <div class="evidence-chain-analysis">
      <!-- 案件ID输入 -->
      <div class="case-id-input">
        <div class="input-group">
          <label for="caseId">案件ID:</label>
          <input type="text" id="caseId" v-model="caseId" placeholder="请输入案件ID">
          <button @click="loadEvidenceChain">加载证据链</button>
        </div>
        <div class="input-hint">
          提示：请输入有效的案件ID，例如：2023-CR-00123
        </div>
      </div>

      <!-- 证据节点展示 -->
      <div v-if="showEvidenceNodes" class="evidence-nodes">
        <h4>证据节点:</h4>
        <ul>
          <li v-for="node in evidenceNodes" :key="node.id"
            :class="['evidence-node', analysisResult && analysisResult.riskPoints.some(rp => rp.nodeId === node.id) ? 'risk-node' : '']">
            <div class="node-type">{{ node.type }}</div>
            <div class="node-content">{{ node.content }}</div>
          </li>
        </ul>
      </div>

      <!-- 分析按钮 -->
      <el-button @click="handleAnalyze" :disabled="!showEvidenceNodes" class="analyze-button">
        分析证据链
      </el-button>

      <!-- 分析结果展示 -->
      <div v-if="analysisResult" class="analysis-result">
        <h4>分析结果</h4>

        <!-- 风险点 -->
        <div v-if="analysisResult.riskPoints.length > 0" class="risk-points">
          <h5>风险点:</h5>
          <ul>
            <li v-for="(riskPoint, index) in analysisResult.riskPoints" :key="index">
              {{ riskPoint.message }}
            </li>
          </ul>
        </div>

        <!-- 建议 -->
        <div v-if="analysisResult.suggestions.length > 0" class="suggestions">
          <h5>建议:</h5>
          <ul>
            <li v-for="(suggestion, index) in analysisResult.suggestions" :key="index">
              {{ suggestion }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'evidenceReview',
  data() {
    return {
      caseId: '', // 存储用户输入的案件ID
      showEvidenceNodes: false, // 控制是否显示证据节点
      evidenceNodes: [
        { id: 1, type: '证人证言', content: '证人A的证词' },
        { id: 2, type: '物证', content: '涉案电脑一台' },
        { id: 3, type: '银行流水', content: '资金流向记录' }
      ],
      analysisResult: null // 存储分析结果
    };
  },
  methods: {
    // 加载证据链
    loadEvidenceChain() {
      if (this.caseId.trim() === '') {
        alert('请输入案件ID');
        return;
      }

      // 这里可以添加实际的API调用或数据加载逻辑
      // 模拟延迟加载
      setTimeout(() => {
        this.showEvidenceNodes = true; // 显示证据节点
        this.analysisResult = null; // 清空之前的分析结果
      }, 500);
    },
    // 分析证据链
    handleAnalyze() {
      if (!this.showEvidenceNodes) {
        return; // 如果未加载证据链，不执行分析
      }

      // 模拟证据链分析过程
      setTimeout(() => {
        this.analysisResult = {
          riskPoints: [
            { nodeId: 2, message: '物证缺失关联性说明' },
            { nodeId: 3, message: '银行流水未与证人证言核对' }
          ],
          suggestions: [
            '建议补充物证与案件的关联性说明',
            '建议将银行流水与证人证言进行交叉验证'
          ]
        };
      }, 1000);
    }
  }
};
</script>

<style scoped>
.evidence-review {
  padding: 20px;
}

.evidence-nodes ul {
  list-style-type: none;
  padding-left: 0;
}

.evidence-node {
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 10px;
  margin-bottom: 10px;
  transition: all 0.3s ease;
}

.evidence-node:hover {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.risk-node {
  border-color: #ff9999;
  background-color: #ffe6e6;
}

.node-type {
  font-weight: bold;
  margin-bottom: 5px;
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

.analysis-result {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.risk-points h5 {
  color: #d9534f;
}

.suggestions h5 {
  color: #5cb85c;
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

.analyze-button {
  margin-top: 20px;
  width: 100%;
  max-width: 300px;
  padding: 10px 16px;
  font-size: 16px;
  font-weight: bold;
  transition: all 0.3s ease;
}
</style>