//引入依赖及组件
import Vue from "vue";
import Router from "vue-router"; //引入vue-router
Vue.use(Router); //注册vue-router

import ChatWindow from "../components/ChatWindow";
import dashBoard from "@/components/dashBoard.vue";
import textAnalyse from "@/components/textAnalyse.vue";
import textManage from "@/components/textManage.vue";
import textSearch from "@/components/textSearch.vue";
import CaseManager from "@/components/caseManager.vue";
import caseDetail from "@/components/caseDetail.vue";
import calculateSentencing from "@/components/calculateSentencing.vue";
import evidenceReview from "@/components/evidenceReview.vue";
import legalReasoning from "@/components/legalReasoning.vue";
export default new Router({
  routes: [
    {
      path: "/dashBoard",
      name: "dashBoard",
      component: dashBoard,
    },
    {
      path: "/",
      name: "dashBoard",
      component: dashBoard,
    },
    {
      path: "/ChatWindow",
      name: "ChatWindow",
      component: ChatWindow,
    },
    {
      path: "/textAnalyse",
      name: "textAnalyse",
      component: textAnalyse,
    },
    {
      path: "/textManage",
      name: "textManage",
      component: textManage,
    },
    {
      path: "/textSearch",
      name: "textSearch",
      component: textSearch,
    },
    {
      path: "/calculateSentencing",
      name: "calculateSentencing",
      component: calculateSentencing,
    },
    {
      path: "/evidenceReview",
      name: "evidenceReview",
      component: evidenceReview,
    },
    {
      path: "/legalReasoning",
      name: "legalReasoning",
      component: legalReasoning,
    },
    {
      path: "/caseManager",
      name: "caseManager",
      component: CaseManager,
    },
    {
      path: "/caseDetail/:id",
      name: "caseDetail",
      component: caseDetail,
    },
  ],
});
