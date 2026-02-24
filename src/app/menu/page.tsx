import type { Metadata } from "next";
import { menuData } from "@/data/menu";

export const metadata: Metadata = {
  title: "メニュー",
  description:
    "麦と米のメニュー一覧。日替わり定食、手打ちうどん、ご飯もの、一品料理など、こだわりの料理をご紹介します。",
};

export default function MenuPage() {
  return (
    <>
      {/* Page header */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-800 text-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-primary-200 text-sm tracking-[0.2em] mb-2">
            Menu
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-wider">
            メニュー
          </h1>
          <div className="mt-4 w-12 h-0.5 bg-primary-300 mx-auto" />
        </div>
      </section>

      {/* Menu content */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-center text-stone-500 text-sm mb-12">
            ※ 価格は全て税込みです。仕入れ状況により内容が変更になる場合があります。
          </p>

          <div className="space-y-16">
            {menuData.map((category) => (
              <div key={category.name}>
                <div className="flex items-center gap-4 mb-8">
                  <div className="h-px flex-1 bg-primary-200" />
                  <h2 className="text-2xl font-bold text-stone-800 tracking-wide">
                    {category.name}
                  </h2>
                  <div className="h-px flex-1 bg-primary-200" />
                </div>

                <div className="grid gap-4">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-start justify-between gap-4 p-5 bg-white rounded-xl hover:shadow-sm transition-shadow"
                    >
                      <div className="flex-1">
                        <h3 className="font-bold text-stone-800">
                          {item.name}
                        </h3>
                        <p className="text-stone-500 text-sm mt-1">
                          {item.description}
                        </p>
                      </div>
                      <span className="text-primary-600 font-bold text-lg whitespace-nowrap">
                        ¥{item.price.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
