import type { Metadata } from "next";
import { store } from "@/data/store";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: `${store.name}へのお問い合わせ・ご予約は、お電話（${store.phone}）にて承っております。`,
};

export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-800 text-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-primary-200 text-sm tracking-[0.2em] mb-2">
            Contact
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wider">
            お問い合わせ
          </h1>
          <div className="mt-4 w-12 h-0.5 bg-primary-300 mx-auto" />
        </div>
      </section>

      {/* Contact content */}
      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4">
          {/* Phone CTA */}
          <div className="bg-white rounded-2xl shadow-md p-8 md:p-12 text-center mb-12">
            <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-stone-800 mb-2">
              お電話でのご予約・お問い合わせ
            </h2>
            <p className="text-stone-500 text-sm mb-6">
              ご予約やご質問がございましたら、お気軽にお電話ください。
            </p>
            <a
              href={store.phoneHref}
              className="inline-block text-3xl md:text-4xl font-bold text-primary-600 hover:text-primary-700 transition-colors tracking-wider"
            >
              {store.phone}
            </a>
            <p className="mt-3 text-stone-400 text-sm">
              受付時間: 営業時間内
            </p>
          </div>

          {/* Business hours */}
          <div className="bg-white rounded-2xl shadow-md p-8 md:p-12 mb-12">
            <h2 className="text-xl font-bold text-stone-800 mb-6 text-center">
              営業時間
            </h2>
            <table className="w-full text-sm">
              <tbody>
                {store.businessHours.map((bh) => (
                  <tr key={bh.day} className="border-b border-stone-100">
                    <td className="py-3 pr-4 font-medium text-stone-700 w-24">
                      {bh.day}
                    </td>
                    <td
                      className={`py-3 ${bh.closed ? "text-red-500 font-medium" : "text-stone-800"}`}
                    >
                      {bh.hours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-stone-400 text-xs">
              ※ 臨時休業の場合もございます。お電話にてご確認ください。
            </p>
          </div>

          {/* Reservation info */}
          <div className="bg-white rounded-2xl shadow-md p-8 md:p-12">
            <h2 className="text-xl font-bold text-stone-800 mb-6 text-center">
              ご予約について
            </h2>
            <div className="space-y-4 text-stone-600 text-sm leading-relaxed">
              <p>
                ご予約はお電話にて承っております。お気軽にご連絡ください。
              </p>
              <div className="bg-warm-50 rounded-xl p-5">
                <h3 className="font-bold text-stone-700 mb-2">
                  ご予約時にお伝えいただきたいこと
                </h3>
                <ul className="space-y-1.5 text-stone-600">
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 mt-0.5">&#9679;</span>
                    <span>ご来店日時</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 mt-0.5">&#9679;</span>
                    <span>ご来店人数</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 mt-0.5">&#9679;</span>
                    <span>お名前</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 mt-0.5">&#9679;</span>
                    <span>ご連絡先（お電話番号）</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary-500 mt-0.5">&#9679;</span>
                    <span>
                      アレルギーや苦手な食材がございましたらお知らせください
                    </span>
                  </li>
                </ul>
              </div>
              <p className="text-stone-400 text-xs">
                ※
                当日のご予約状況によっては、お席をご用意できない場合がございます。お早めのご予約をおすすめいたします。
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
