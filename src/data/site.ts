// 站点内容数据 —— 老板改这里就行，不用动组件代码。
// 服务、联系方式等可变内容都集中在这个文件。

export const site = {
  // 一句话定位
  hero: {
    identity: '独立全栈开发者',
    tagline: '专注 AI 应用开发与技术文档，帮有想法的团队和个人把需求变成能用的软件、把技术讲清楚。',
    subtitle: '承接：AI 应用开发 / Web 应用 / 小程序工具 / 技术文档外包',
  },

  // 服务清单 —— 分两桶
  services: [
    {
      category: '软件开发',
      items: [
        {
          name: 'AI 应用开发',
          desc: '基于大模型的应用开发、图像处理、算法开发',
          audience: '适合需要 AI 能力但没算法团队的团队',
          deliverable: '源码 + 部署',
        },
        {
          name: 'Web 应用开发',
          desc: '从需求到上线的完整 Web 应用',
          audience: '适合有想法缺人手的创业团队',
          deliverable: '源码 + 部署',
        },
        {
          name: '小程序 / 工具开发',
          desc: '小程序、内部工具、自动化脚本',
          audience: '适合需要提效的中小企业',
          deliverable: '可部署系统',
        },
        {
          name: '各类软件开发',
          desc: '来者不拒，有时间有精力就接',
          audience: '适合有零散开发需求的个人或团队',
          deliverable: '按需交付',
        },
      ],
    },
    {
      category: '文档撰写',
      items: [
        {
          name: '技术文档撰写',
          desc: 'API 文档、技术文档整理与撰写',
          audience: '适合有代码没文档的团队',
          deliverable: 'Markdown / 在线文档',
        },
        {
          name: '学术语言优化',
          desc: '计算机相关毕业论文语言润色与格式优化',
          audience: '适合需要提升论文表达质量的毕业生',
          deliverable: '修改稿',
        },
        {
          name: '软著申请材料撰写',
          desc: '软件著作权申请文档撰写',
          audience: '适合需要申请软著的开发者或公司',
          deliverable: '申请材料',
        },
        {
          name: '技术内容代写',
          desc: '技术博客、公众号文章代写',
          audience: '适合需要技术品牌曝光的团队',
          deliverable: '成稿',
        },
      ],
    },
  ],

  // 能力说明
  capabilities: {
    techStack: ['Node.js', 'Python', '深度学习算法', '大模型'],
    docSkills: ['API 文档', '技术文档', '软著材料', '技术内容'],
    workflow: [
      { step: '需求确认', detail: '先聊清楚你要什么，不合适直接说，不浪费彼此时间' },
      { step: '开发 / 撰写', detail: '按约定推进，关键节点同步进度' },
      { step: '交付', detail: '源码 / 文档 / 部署，按约定形式交付' },
      { step: '售后', detail: '交付后合理范围内免费调整，不做一锤子买卖' },
    ],
  },

  // 联系方式
  contact: {
    primary: '微信扫码加我，聊一下再说',
    wechatQrHint: '扫码加微信',
    extra: '也可通过闲鱼担保交易',
    formSpreeEndpoint: 'https://formspree.io/f/mpqgqlbe', // 部署后替换
  },

  // 页脚
  footer: {
    name: '独立全栈开发者',
    note: '承接 AI 应用开发与技术文档外包',
  },
};
