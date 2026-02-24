export const store = {
  name: "麦と米",
  nameEn: "Mugi to Kome",
  category: "レストラン",
  description:
    "群馬県前橋市の「麦と米」は、厳選した素材で丁寧に仕上げる料理が自慢のレストランです。ランチからディナーまで、心温まるひとときをお過ごしください。",
  phone: "027-253-8930",
  phoneHref: "tel:027-253-8930",
  postalCode: "〒371-0841",
  address: "群馬県前橋市石倉町３丁目６−２４",
  googleMapsUrl:
    "https://maps.google.com/?cid=1995707684585000740&g_mp=Cidnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLlNlYXJjaFRleHQQAhgEIAA",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3212.5!2d139.0537147!3d36.3875064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x601ef3a0a0a0a0a1%3A0x1bb5e2a0e4e4e4a4!2z6bqm44Go57Gz!5e0!3m2!1sja!2sjp!4v1700000000000",
  rating: 3.7,
  reviewCount: 391,
  lat: 36.3875064,
  lng: 139.0537147,
  businessHours: [
    { day: "月曜日", hours: "定休日", closed: true },
    {
      day: "火曜日",
      hours: "11:00〜15:00 / 18:00〜21:00",
      closed: false,
    },
    {
      day: "水曜日",
      hours: "11:00〜15:00 / 18:00〜21:00",
      closed: false,
    },
    { day: "木曜日", hours: "11:00〜15:00", closed: false },
    {
      day: "金曜日",
      hours: "11:00〜15:00 / 18:00〜21:00",
      closed: false,
    },
    {
      day: "土曜日",
      hours: "11:00〜15:00 / 18:00〜21:00",
      closed: false,
    },
    {
      day: "日曜日",
      hours: "11:00〜15:00 / 18:00〜21:00",
      closed: false,
    },
  ],
} as const;
