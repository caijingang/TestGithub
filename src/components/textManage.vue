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
    <button @click="showAddDocumentModal = true">新增文书</button>

    <!-- 弹窗组件 -->
    <div v-if="showAddDocumentModal" class="add-document-modal">
      <div class="modal-content">
        <div class="modal-header">
          <span class="modal-title">新增文书</span>
          <span class="close" @click="showAddDocumentModal = false">&times;</span>
        </div>
        <div class="modal-body">
          <form @submit.prevent="submitNewDocument">
            <div class="form-group">
              <label for="documentTitle">文书标题：</label>
              <input type="text" id="documentTitle" v-model="newDocument.title" required>
            </div>
            <div class="form-group">
              <label for="documentType">文书类型：</label>
              <input type="text" id="documentType" v-model="newDocument.type" required>
            </div>
            <div class="form-group">
              <label for="documentContent">文书内容：</label>
              <textarea id="documentContent" v-model="newDocument.content" required></textarea>
            </div>
            <div class="form-group">
              <label for="documentFile">文件：</label>
              <input type="file" id="documentFile" @change="handleFileChange">
            </div>
            <div class="modal-footer">
              <button type="button" @click="showAddDocumentModal = false">取消</button>
              <button type="submit">添加</button>
            </div>
          </form>
        </div>
      </div>
    </div>
       <!-- 生成文书按钮 -->
    <button @click="showGenerateDocumentModal = true">生成文书</button>

    <!-- 生成文书弹窗组件 -->
    <div v-if="showGenerateDocumentModal" class="generate-document-modal">
      <div class="modal-content">
        <div class="modal-header">
          <span class="modal-title">生成文书</span>
          <span class="close" @click="showGenerateDocumentModal = false">&times;</span>
        </div>
        <div class="modal-body">
          <form @submit.prevent="generateNewDocument">
            <div class="form-group">
              <label for="documentTitle">文书标题：</label>
              <input type="text" id="documentTitle" v-model="generateDocument.title" required>
            </div>
            <div class="form-group">
              <label for="documentType">文书类型：</label>
              <input type="text" id="documentType" v-model="generateDocument.type" required>
            </div>
            <div class="form-group">
              <label for="caseId">案件Id：</label>
              <input type="text" id="caseId" v-model="generateDocument.caseId" required>
            </div>
            <div class="modal-footer">
              <button type="button" @click="showGenerateDocumentModal = false">取消</button>
              <button type="submit">生成</button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- 生成文书成功提示 -->
    <div v-if="showSuccessMessage" class="success-message">
      <p>生成文书成功！</p>
    </div>
    <!-- 编辑文书弹窗组件 -->
    <div v-if="showEditDocumentModal" class="edit-document-modal">
      <div class="modal-content">
        <div class="modal-header">
          <span class="modal-title">编辑文书</span>
          <span class="close" @click="showEditDocumentModal = false">&times;</span>
        </div>
        <div class="modal-body">
          <form @submit.prevent="updateDocument">
            <div class="form-group">
              <label for="editDocumentTitle">文书标题：</label>
              <input type="text" id="editDocumentTitle" v-model="editDocumentContent.name" required>
            </div>
            <div class="form-group">
              <label for="editDocumentType">文书类型：</label>
              <input type="text" id="editDocumentType" v-model="editDocumentContent.type" required>
            </div>
            <div class="form-group">
              <label for="editDocumentContent">文书内容：</label>
              <textarea id="editDocumentContent" v-model="editDocumentContent.content" required></textarea>
            </div>
            <div class="form-group">
              <label for="editDocumentFile">文件：</label>
              <input type="file" id="editDocumentFile" @change="handleEditFileChange">
            </div>
            <div class="modal-footer">
              <button type="button" @click="showEditDocumentModal = false">取消</button>
              <button type="submit">保存</button>
            </div>
          </form>
        </div>
      </div>
    </div>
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
          status: '已审核',
          type: '判决书',
          content: '这是一份关于001案件的判决书',
        },
        {
          id: 2,
          name: '刑事起诉书1',
          createTime: '2023-07-14 15:45:00',
          status: '待审核',
          type: '起诉书',
          content: '这是一份关于002案件的起诉书',
        }
      ],
      showAddDocumentModal: false, // 控制弹窗显示与隐藏
      newDocument: {
        title: '',
        type: '',
        content: '',
        file: null
      },
      showGenerateDocumentModal: false, // 控制生成文书弹窗显示与隐藏
      generateDocument: {
        title: '',
        type: '',
        caseId: ''
      },
      showSuccessMessage: false, // 控制生成文书成功提示的显示与隐藏
      showEditDocumentModal: false, // 控制编辑文书弹窗显示与隐藏
      editDocumentContent: {
          id: '',
          name: '',
          createTime: '',
          status: '',
          type: '',
          content: '',
      }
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
      this.showEditDocumentModal = true;
      this.editDocumentContent = document;


    },
    // 删除文书
    deleteDocument(document) {
      console.log('删除文书:', document);
      // 这里可以添加删除确认和实际删除的逻辑
      if (confirm(`确定要删除文书 "${document.name}" 吗？`)) {
        this.documents = this.documents.filter(doc => doc.id !== document.id);
      }
    },
    
    // 生成文书

     handleFileChange(event) {
      this.newDocument.file = event.target.files[0];
    },
    //生成唯一id
     generateId() {
      const timestamp = Date.now();
      const random = Math.floor(Math.random() * 10000);
      return `${timestamp}-${random}`;
    },
    // 提交新增文书
    submitNewDocument() {
      // 这里可以添加实际的提交逻辑，例如发送请求到服务器
      console.log('提交新增文书:', this.newDocument);

      // 示例：将新文书添加到 documents 数组中
      this.documents.push({
        id: this.generateId(),
        name: this.newDocument.title,
        createTime: new Date().toISOString(),
        status: '待审核'
      });

      // 重置表单
      this.newDocument = {
        title: '',
        type: '',
        content: '',
        file: null
      };

      // 关闭弹窗
      this.showAddDocumentModal = false;
    },
    //更新文书保存按钮
    updateDocument(){
       console.log('更新文书:', this.editDocumentContent);

      // 更新 documents 数组中的对应文书
      const index = this.documents.findIndex(doc => doc.id === this.editDocumentContent.id);
      if (index !== -1) {
        this.$set(this.documents, index, { ...this.editDocumentContent });
        }
        console.log(this.documents[0]);
        

      // 关闭弹窗
      this.showEditDocumentModal = false;

      // 重置 editDocumentContent
      // this.editDocumentContent = {
      //   id: '',
      //   name: '',
      //   createTime: '',
      //   status: '',
      //   type: '',
      //   content: ''
      // };
    },

      // 生成新文书
    generateNewDocument() {
      // 这里可以添加实际的生成逻辑，例如发送请求到服务器
      console.log('生成新文书:', this.generateDocument);

      // 示例：显示生成文书成功提示
      this.showSuccessMessage = true;
      const fileContent = '这是要下载的文件内容\n可以是多行文本';
      
      // 2. 创建 Blob 对象
      const blob = new Blob([fileContent], { type: 'text/plain' });
      
      // 3. 创建下载链接
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      
      // 4. 设置下载文件名
      a.download = 'example.txt'; // 可以设置任意扩展名
      
      // 5. 触发点击事件
      document.body.appendChild(a);
      a.click();
      
      // 6. 清理
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      // 重置表单
      this.generateDocument = {
        title: '',
        type: '',
        caseId: ''
      };

      // 关闭弹窗
      this.showGenerateDocumentModal = false;

      // 可以设置一个定时器，让成功提示在几秒后自动消失
      setTimeout(() => {
        this.showSuccessMessage = false;
      }, 1000);
    },
     handleEditFileChange(event) {
      this.editDocumentContent.file = event.target.files[0];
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
.add-document-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: white;
  padding: 20px;
  border-radius: 8px;
  width: 80%;
  max-width: 600px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.modal-title {
  font-size: 18px;
  font-weight: bold;
}

.close {
  cursor: pointer;
  font-size: 24px;
}

.modal-body .form-group {
  margin-bottom: 15px;
}

.modal-body label {
  display: block;
  margin-bottom: 5px;
}

.modal-body input,
.modal-body textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.modal-footer {
  text-align: right;
}

.modal-footer button {
  padding: 6px 12px;
  margin-left: 8px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.modal-footer button:first-child {
  background-color: #ccc;
  color: black;
}

.modal-footer button:hover {
  background-color: #0056b3;
}

.modal-footer button:first-child:hover {
  background-color: #aaa;
}
.generate-document-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.success-message {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #dff0d8;
  padding: 20px;
  border-radius: 8px;
  z-index: 1000;
  text-align: center;
}
.edit-document-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
</style>