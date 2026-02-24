import Link from "next/link";
import { store } from "@/data/store";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary-700 via-primary-800 to-stone-800 text-white overflow-hidden">
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 py-24 md:py-36 text-center">
          <p className="text-primary-200 text-sm tracking-[0.3em] mb-4 uppercase">
            Restaurant
          </p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-wider mb-4">
            {store.name}
          </h1>
          <p className="text-primary-200/80 text-xs tracking-[0.3em] mb-8 uppercase">
            {store.nameEn}
          </p>
          <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto leading-relaxed mb-10">
            厳選した素材で丁寧に仕上げる
            <br className="hidden md:block" />
            心温まる料理をお届けします
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/menu"
              className="inline-block px-8 py-3 bg-white text-primary-700 font-bold rounded-full hover:bg-primary-50 transition-colors text-sm tracking-wide"
            >
              メニューを見る
            </Link>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 border-2 border-white/60 text-white font-medium rounded-full hover:bg-white/10 transition-colors text-sm tracking-wide"
            >
              ご予約・お問い合わせ
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-primary-500 text-sm tracking-[0.2em] mb-2">
              About
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
              麦と米について
            </h2>
            <div className="mt-4 w-12 h-0.5 bg-primary-400 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image placeholder */}
            <div className="bg-gradient-to-br from-warm-200 to-warm-300 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <div className="text-center text-warm-600">
                <svg
                  className="w-16 h-16 mx-auto mb-3 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <p className="text-sm">店舗写真</p>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-stone-800 mb-6">
                素材の味を大切に、
                <br />
                丁寧に仕上げる料理
              </h3>
              <p className="text-stone-600 leading-relaxed mb-4">
                「麦と米」は群馬県前橋市にあるレストランです。店名の通り、麦（うどん）と米（ごはん）を中心に、群馬の豊かな食材を活かした料理をお届けしています。
              </p>
              <p className="text-stone-600 leading-relaxed mb-4">
                ランチタイムには日替わり定食や手打ちうどんが人気。ディナータイムには一品料理とともに、群馬の地酒もお楽しみいただけます。
              </p>
              <p className="text-stone-600 leading-relaxed">
                ご家族連れから、お友達同士、お一人様まで、どなたでもお気軽にお越しください。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-primary-500 text-sm tracking-[0.2em] mb-2">
              Features
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
              当店のこだわり
            </h2>
            <div className="mt-4 w-12 h-0.5 bg-primary-400 mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "群馬県産の素材",
                desc: "地元群馬の新鮮な食材を中心に、厳選した素材を使用しています。",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                ),
              },
              {
                title: "手打ちうどん",
                desc: "群馬県産小麦を使用し、毎日店内で手打ちするうどんは当店一番の自慢です。",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7"
                  />
                ),
              },
              {
                title: "くつろぎの空間",
                desc: "落ち着いた店内で、ゆっくりとお食事をお楽しみいただけます。",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                ),
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="text-center p-8 rounded-2xl bg-warm-50 hover:shadow-md transition-shadow"
              >
                <div className="w-14 h-14 mx-auto mb-5 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {feature.icon}
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-stone-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Access preview */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-primary-500 text-sm tracking-[0.2em] mb-2">
              Access
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800">
              アクセス
            </h2>
            <div className="mt-4 w-12 h-0.5 bg-primary-400 mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-md">
              <iframe
                src={`https://maps.google.com/maps?q=${store.lat},${store.lng}&z=16&output=embed`}
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="麦と米の地図"
              />
            </div>

            <div className="flex flex-col justify-center">
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-bold text-stone-800 mb-1">住所</dt>
                  <dd className="text-stone-600">
                    {store.postalCode} {store.address}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-stone-800 mb-1">電話番号</dt>
                  <dd>
                    <a
                      href={store.phoneHref}
                      className="text-primary-600 hover:underline"
                    >
                      {store.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-stone-800 mb-1">定休日</dt>
                  <dd className="text-stone-600">月曜日</dd>
                </div>
              </dl>

              <Link
                href="/access"
                className="inline-block mt-8 px-6 py-3 bg-primary-600 text-white font-medium rounded-full hover:bg-primary-700 transition-colors text-sm text-center w-fit"
              >
                詳しいアクセス情報
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            ご来店をお待ちしております
          </h2>
          <p className="text-primary-100 mb-8 text-sm">
            お電話でのご予約・お問い合わせはお気軽にどうぞ
          </p>
          <a
            href={store.phoneHref}
            className="inline-block px-8 py-3 bg-white text-primary-700 font-bold rounded-full hover:bg-primary-50 transition-colors text-lg tracking-wider"
          >
            {store.phone}
          </a>
        </div>
      </section>
    </>
  );
}
