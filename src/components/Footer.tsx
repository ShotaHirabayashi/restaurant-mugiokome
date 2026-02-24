import Link from "next/link";
import { store } from "@/data/store";

export default function Footer() {
  return (
    <footer className="bg-stone-800 text-stone-300">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Store info */}
          <div>
            <h3 className="text-xl font-bold text-white mb-1">{store.name}</h3>
            <p className="text-[10px] text-stone-500 tracking-[0.25em] uppercase mb-4">
              {store.nameEn}
            </p>
            <p className="text-sm leading-relaxed">
              {store.postalCode}
              <br />
              {store.address}
            </p>
            <p className="mt-2 text-sm">
              <a
                href={store.phoneHref}
                className="hover:text-primary-400 transition-colors"
              >
                TEL: {store.phone}
              </a>
            </p>
          </div>

          {/* Business hours */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">営業時間</h3>
            <dl className="space-y-1 text-sm">
              {store.businessHours.map((bh) => (
                <div key={bh.day} className="flex gap-3">
                  <dt className="w-16 shrink-0">{bh.day}</dt>
                  <dd className={bh.closed ? "text-red-400" : ""}>
                    {bh.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold text-white mb-4">メニュー</h3>
            <nav className="flex flex-col gap-2 text-sm">
              <Link
                href="/"
                className="hover:text-primary-400 transition-colors"
              >
                ホーム
              </Link>
              <Link
                href="/menu"
                className="hover:text-primary-400 transition-colors"
              >
                メニュー
              </Link>
              <Link
                href="/access"
                className="hover:text-primary-400 transition-colors"
              >
                アクセス
              </Link>
              <Link
                href="/contact"
                className="hover:text-primary-400 transition-colors"
              >
                お問い合わせ
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-stone-700 text-center text-xs text-stone-500">
          &copy; {new Date().getFullYear()} {store.name} All rights reserved.
        </div>
      </div>
    </footer>
  );
}
