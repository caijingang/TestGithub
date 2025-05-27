<template>
  <div class="chat-container">
    <!-- 顶部欢迎信息 -->
    <div class="welcome-section">
      <h2>您好！我是小A，请问有什么可以帮您？</h2>
    </div>

    <iframe
        src="http://127.0.0.1:7002/chatbot/OZ0r1QpOHspylrgm"
        style="width: 100%; height: 80%;border: 0;"
        allow="microphone"
      ></iframe>
    <!-- 聊天区域 -->
    <!-- <div class="chat-box" ref="chatBox">
      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="message"
        :class="{
          'user-message': msg.sender === '用户',
          'ai-message': msg.sender === 'AI助手',
        }"
      >
        <div class="message-content">
          <strong>{{ msg.sender }}:</strong> {{ msg.text }}
        </div>
      </div>
    </div> -->

    <!-- 输入框 -->
    <!-- <form @submit.prevent="sendMessage" class="chat-form">
      <input
        v-model="userInput"
        class="chat-input"
        placeholder="请输入您的问题"
        required
      />
      <button type="submit" class="send-button">发送</button>
    </form> -->
  </div>
</template>

<script>
export default {
  name: "ChatWindow",
  data() {
    return {
      messages: [], // 存储聊天记录
      userInput: "", // 用户输入内容
      // features: [         // 功能模块数据
      //   {
      //     icon: require('@/assets/feature1.png'),
      //     title: '獬豸办案',
      //     description: '数字智能优化办案'
      //   },
      //   {
      //     icon: require('@/assets/feature2.png'),
      //     title: '獬豸阅读',
      //     description: '智能阅读精准推送'
      //   },
      //   {
      //     icon: require('@/assets/feature3.png'),
      //     title: '獬豸问答',
      //     description: '智能问答一键解惑'
      //   },
      //   {
      //     icon: require('@/assets/feature4.png'),
      //     title: '獬豸懂法',
      //     description: '智能懂法精准解读'
      //   },
      //   {
      //     icon: require('@/assets/feature5.png'),
      //     title: '獬豸识别',
      //     description: '精准识别瞬间即达'
      //   }
      // ]
    };
  },
  methods: {
    appendMessage(sender, text) {
      this.messages.push({ sender, text });
      this.$nextTick(() => {
        this.scrollToBottom(); // 发送新消息后自动滚动到底部
      });
    },
    sendMessage() {
      const message = this.userInput.trim();
      if (message === "") return;

      this.appendMessage("用户", message);
      this.userInput = "";

      // 模拟 AI 回复
      setTimeout(() => {
        this.appendMessage("AI助手", `${message}`);
      }, 500);
    },
    scrollToBottom() {
      const chatBox = this.$refs.chatBox;
      chatBox.scrollTop = chatBox.scrollHeight;
    },
  },
};
</script>

<style scoped>
.chat-container {
  width: 100%;
  height: 100vh;
  background-color: #f0f8ff;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;
}

.welcome-section {
  text-align: center;
  margin-bottom: 20px;
}

.features-section {
  width: 100%;
  max-width: 800px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 20px;
}

.features {
  display: flex;
  justify-content: space-between;
}

.feature-item {
  width: 18%;
  background-color: #e6f7ff;
  border-radius: 8px;
  padding: 10px;
  text-align: center;
}

.feature-icon img {
  width: 40px;
  height: 40px;
}

.feature-content h4 {
  margin: 10px 0;
}

.chat-box {
  flex: 1;
  width: 100%;
  max-width: 600px;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  padding: 15px;
  overflow-y: auto;
  margin-bottom: 10px;
  display: flex;
  flex-direction: column;
}

.message {
  margin-bottom: 10px;
  display: flex;
}
.user-message {
  justify-content: flex-end;
}

.user-message .message-content {
  background-color: #e6f7ff;
  border-radius: 8px;
  padding: 10px;
}

.user-message .message-content {
  background-color: #e6f7ff;
  border-radius: 8px;
  padding: 10px;
  justify-content: flex-end;
}

.ai-message .message-content {
  background-color: #ffffff;
  border-radius: 8px;
  padding: 10px;
  justify-content: flex-start;
}

.message-content strong {
  color: #007bff;
}

.chat-form {
  width: 100%;
  max-width: 600px;
  display: flex;
  padding: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  border-radius: 8px;
}

.chat-input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-right: 10px;
}

.send-button {
  padding: 10px 20px;
  border: none;
  background-color: #007bff;
  color: white;
  border-radius: 4px;
  cursor: pointer;
}

.send-button:hover {
  background-color: #0056b3;
}
</style>
