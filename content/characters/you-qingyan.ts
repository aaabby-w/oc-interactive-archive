import type { Character } from "./types";

export const youQingyan: Character = {
  slug: "you-qingyan",
  displayName: { zh: "游清晏", en: "YOU QINGYAN" },
  title: { zh: "知还堂第三代", en: "ZHI HUAN TANG" },
  summary: {
    zh: "十岁给知还堂写了记账程序。二十六岁回杭州，她想接外婆的铺子。",
    en: "ZHI HUAN TANG",
  },
  media: {},
  profile: {
    callout: "在家里，她有三个小名。",
    quote: "叫我晏就行。",
    facts: [
      { label: "出生", labelEn: "ORIGIN", value: "1987 年 1 月，临安" },
      { label: "家里怎么叫", labelEn: "AT HOME", value: "外婆叫小囡囡，爸妈叫阿晏。小锦鲤是舅舅起的，全家都叫。" },
      { label: "在美国", labelEn: "GIVEN NAME", value: "晏 / Yan" },
      { label: "身高", labelEn: "HEIGHT", value: "168 cm" },
      { label: "身份", labelEn: "ROLE", value: "知还堂第三代，皖南基地复合班总教官" },
      { label: "口味", labelEn: "AT THE TABLE", value: "爱吃外婆的酱鸭。在美国最馋片儿川，不吃香菜。" },
    ],
    appearance: [
      { label: "眼睛", value: "杏眼，虹膜天生是银灰色。暗处颜色深，到了太阳底下又浅得近乎透明。她怕强光，出门常戴墨镜。" },
      { label: "面貌", value: "脸颊还有一点软，嘴唇小而薄。垂下眼睛的时候，侧光把鼻梁和下颌的轮廓照得很清楚。" },
    ],
  },
  archive: {
    lede: "《知还》从临安一家古玩铺写起。游清晏小时候在柜台底下听大人做生意，十四岁那年，一个人去了美国。",
    sections: [
      {
        title: "外婆的看货簿",
        paragraphs: ["小时候跟着外婆看货，她记得住东西，也算得一手好账。九岁自学编程，十岁就给铺子写了记账程序。十一岁参加省赛选拔，漏掉一个零，差了四分。第二年她又去了，拿了省赛第一。"],
      },
      {
        title: "在美国叫晏",
        paragraphs: ["十四岁拿全奖赴美。英文技术文档她早就看得懂，开口说话却还生硬。为了教同学念对自己的名字，她拿日元的 yen 打比方。米格尔索性管她叫“钱”。", "寄宿家的沃尔特带她第一次去靶场，十五岁那年她进了学校步枪队。读书和打比赛的那几年，她每晚喝两杯牛奶，还惦记着自己有没有机会长到一米七。"],
      },
      {
        title: "倦飞而知还",
        paragraphs: ["十八岁硕士毕业，她去了亚利桑那。后来从苏格兰的红隼计划出营，随哈尔伯德在海外工作，也在亚丁湾给商船护过航。等她回苏格兰当教官时，已经是红隼第四期了。", "二〇一三年四月，她回到杭州。外婆八十多岁了，她本来打算留下接铺子。九月受聘去皖南，她管复合班的课程、考核和学员去留，没有军衔。"],
      },
      {
        title: "《游鱼妄归》里的秦予",
        eyebrow: "《破云》《吞海》同人 IF 线",
        paragraphs: ["在这条故事线里，杭州清河坊也有一家知还堂。十岁那年，一场大火烧了游家。后来出现在建宁的人叫秦予。“予”字是她自己挑的，在古文里就是“我”。"],
      },
    ],
  },
  modules: { archive: true, quotes: true, story: true },
};
