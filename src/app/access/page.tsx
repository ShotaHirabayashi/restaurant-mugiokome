import type { Metadata } from "next";
import { store } from "@/data/store";

export const metadata: Metadata = {
  title: "アクセス",
  description: `${store.name}へのアクセス方法。${store.address}。お車・電車でのアクセス方法をご案内します。`,
};

export default function AccessPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-800 text-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-primary-200 text-sm tracking-[0.2em] mb-2">
            Access
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wider">
            アクセス
          </h1>
          <div className="mt-4 w-12 h-0.5 bg-primary-300 mx-auto" />
        </div>
      </section>

      {/* Map */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="rounded-2xl overflow-hidden shadow-lg mb-12">
            <iframe
              src={`https://maps.google.com/maps?q=${store.lat},${store.lng}&z=16&output=embed`}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="麦と米の地図"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Store info */}
            <div>
              <h2 className="text-2xl font-bold text-stone-800 mb-6">
                店舗情報
              </h2>

              <dl className="space-y-5">
                <div>
                  <dt className="text-sm font-bold text-stone-500 mb-1">
                    住所
                  </dt>
                  <dd className="text-stone-800">
                    {store.postalCode}
                    <br />
                    {store.address}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-stone-500 mb-1">
                    電話番号
                  </dt>
                  <dd>
                    <a
                      href={store.phoneHref}
                      className="text-primary-600 text-lg font-bold hover:underline"
                    >
                      {store.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-stone-500 mb-1">
                    営業時間
                  </dt>
                  <dd>
                    <table className="text-sm">
                      <tbody>
                        {store.businessHours.map((bh) => (
                          <tr key={bh.day}>
                            <td className="pr-4 py-1 text-stone-600">
                              {bh.day}
                            </td>
                            <td
                              className={`py-1 ${bh.closed ? "text-red-500" : "text-stone-800"}`}
                            >
                              {bh.hours}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </dd>
                </div>
              </dl>

              <a
                href={store.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 px-6 py-3 bg-primary-600 text-white font-medium rounded-full hover:bg-primary-700 transition-colors text-sm"
              >
                Google Maps で見る
              </a>
            </div>

            {/* Access routes */}
            <div>
              <h2 className="text-2xl font-bold text-stone-800 mb-6">
                交通アクセス
              </h2>

              <div className="space-y-8">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7h8m-8 4h4m6 0l2-2-2-2M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <h3 className="font-bold text-stone-800">電車でお越しの方</h3>
                  </div>
                  <div className="ml-[52px] text-stone-600 text-sm leading-relaxed space-y-2">
                    <p>
                      JR両毛線「前橋駅」より車で約10分
                    </p>
                    <p>
                      上毛電気鉄道「中央前橋駅」より車で約8分
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <h3 className="font-bold text-stone-800">
                      お車でお越しの方
                    </h3>
                  </div>
                  <div className="ml-[52px] text-stone-600 text-sm leading-relaxed space-y-2">
                    <p>
                      関越自動車道「前橋IC」より約15分
                    </p>
                    <p>駐車場あり（店舗前）</p>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <h3 className="font-bold text-stone-800">周辺の目印</h3>
                  </div>
                  <div className="ml-[52px] text-stone-600 text-sm leading-relaxed">
                    <p>利根川沿い、石倉町エリアに位置しています。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
