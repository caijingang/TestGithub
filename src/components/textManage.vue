<template>
  <div class="text-manage">
    <!-- 文书核查标题 -->
    <h2>文书列表</h2>

    <!-- 文书列表 -->
    <div v-if="documents.length > 0" class="document-list">
      <table>
        <thead>
          <tr>
            <th>文书名称</th>
            <th>创建时间</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(doc, index) in documents" :key="index">
            <td>{{ doc.name }}</td>
            <td>{{ doc.createTime }}</td>
            <td>{{ doc.status }}</td>
            <td>
              <button @click="viewDocument(doc)">查看</button>
              <button @click="editDocument(doc)">编辑</button>
              <button @click="deleteDocument(doc)">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 没有文书时的提示信息 -->
    <div v-else class="no-documents">
      <p>暂无文书记录</p>
    </div>

    <!-- 添加文书按钮 -->
    <button @click="addNewDocument">新增文书</button>
    <!-- 生成文书按钮 -->
    <button @click="generateDocument">生成文书</button>
  </div>
</template>

<script>
export default {
  name: 'textCheck',
  data() {
    return {
      // 文书列表数据
      documents: [
        {
          id: 1,
          name: '民事判决书1',
          createTime: '2023-07-15 10:30:00',
          status: '已审核'
        },
        {
          id: 2,
          name: '刑事起诉书1',
          createTime: '2023-07-14 15:45:00',
          status: '待审核'
        }
      ]
    };
  },
  methods: {
    // 查看文书
    viewDocument(document) {
      console.log('查看文书:', document);
      // 这里可以添加跳转到查看页面的逻辑
      this.$router.push({ name: 'textAnalyse', params: { id: document.id } });
    },
    // 编辑文书
    editDocument(document) {
      console.log('编辑文书:', document);
      // 这里可以添加跳转到编辑页面的逻辑
    },
    // 删除文书
    deleteDocument(document) {
      console.log('删除文书:', document);
      // 这里可以添加删除确认和实际删除的逻辑
      if (confirm(`确定要删除文书 "${document.name}" 吗？`)) {
        this.documents = this.documents.filter(doc => doc.id !== document.id);
      }
    },
    // 新增文书
    addNewDocument() {
      console.log('新增文书');
      // 这里可以添加跳转到新增页面的逻辑
    },
    // 生成文书
    generateDocument() {
      console.log('生成文书');
      // 这里可以添加跳转到生成文书页面的逻辑
    }
  }
};
</script>

<style scoped>
.text-manage {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

thead {
  background-color: #f2f2f2;
}

th,
td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

th {
  font-weight: bold;
}

tr:hover {
  background-color: #f5f5f5;
}

button {
  padding: 6px 12px;
  margin-right: 8px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #0056b3;
}

.no-documents {
  padding: 20px;
  text-align: center;
  color: #666;
}
</style>