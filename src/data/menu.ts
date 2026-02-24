export type MenuItem = {
  name: string;
  price: number;
  description: string;
};

export type MenuCategory = {
  name: string;
  items: MenuItem[];
};

export const menuData: MenuCategory[] = [
  {
    name: "ランチセット",
    items: [
      {
        name: "麦と米の日替わり定食",
        price: 1000,
        description: "日替わりのメイン料理に、ご飯・味噌汁・小鉢・漬物付き",
      },
      {
        name: "特製ハンバーグ定食",
        price: 1200,
        description: "自家製デミグラスソースで仕上げたジューシーなハンバーグ",
      },
      {
        name: "チキン南蛮定食",
        price: 1100,
        description: "自家製タルタルソースたっぷりのチキン南蛮",
      },
      {
        name: "焼き魚定食",
        price: 1000,
        description: "旬の魚を丁寧に焼き上げた定食",
      },
    ],
  },
  {
    name: "麺類",
    items: [
      {
        name: "手打ちうどん",
        price: 800,
        description: "群馬県産小麦を使用した自慢の手打ちうどん",
      },
      {
        name: "天ぷらうどん",
        price: 1050,
        description: "季節の野菜天ぷらを添えた手打ちうどん",
      },
      {
        name: "肉汁つけうどん",
        price: 950,
        description: "豚バラ肉の旨みが溶け込んだ濃厚つけ汁",
      },
      {
        name: "カレーうどん",
        price: 950,
        description: "特製だしとスパイスが効いた和風カレーうどん",
      },
    ],
  },
  {
    name: "ご飯もの",
    items: [
      {
        name: "カツ丼",
        price: 1000,
        description: "サクサクのとんかつを卵でとじた定番カツ丼",
      },
      {
        name: "親子丼",
        price: 900,
        description: "ふわとろ卵と鶏肉の親子丼",
      },
      {
        name: "海鮮丼",
        price: 1400,
        description: "新鮮な刺身を贅沢に盛り付けた海鮮丼",
      },
    ],
  },
  {
    name: "一品料理",
    items: [
      {
        name: "だし巻き卵",
        price: 500,
        description: "丁寧に巻き上げたふわふわのだし巻き卵",
      },
      {
        name: "冷奴",
        price: 350,
        description: "地元の豆腐屋さんから仕入れる絹ごし豆腐",
      },
      {
        name: "鶏の唐揚げ",
        price: 650,
        description: "秘伝のタレに漬け込んだジューシーな唐揚げ",
      },
      {
        name: "枝豆",
        price: 350,
        description: "塩茹でした旬の枝豆",
      },
      {
        name: "ポテトサラダ",
        price: 400,
        description: "手作りのほくほくポテトサラダ",
      },
    ],
  },
  {
    name: "ドリンク",
    items: [
      {
        name: "生ビール",
        price: 550,
        description: "キンキンに冷えた生ビール",
      },
      {
        name: "日本酒（一合）",
        price: 600,
        description: "群馬の地酒を中心に取り揃えております",
      },
      {
        name: "ソフトドリンク",
        price: 250,
        description: "ウーロン茶・コーラ・オレンジジュースなど",
      },
    ],
  },
];
