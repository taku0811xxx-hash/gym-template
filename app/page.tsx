'use client';

import React from 'react';
import Image from "next/image";

export default function Home() {
  // 公式LINEのURL（実際のIDに書き換えてください）
  const lineUrl = "https://line.me/R/ti/p/@your_id";

  const plans = [
    { title: "Standard", price: "20,000", count: "月4回" },
    { title: "Premium", price: "38,000", count: "月8回", recommend: true },
    { title: "Unlimited", price: "60,000", count: "通い放題" },
  ];

  return (
    <main className="bg-[#0A0A0A] text-white selection:bg-[#E63946] font-sans">
      
      {/* ===== Header ===== */}
      <header className="fixed top-0 w-full z-50 flex justify-between items-center px-8 py-5 bg-black/40 backdrop-blur-md border-b border-white/5">
        <div className="flex flex-col">
          <h1 className="text-xl md:text-2xl font-black tracking-tighter italic uppercase leading-none">
            SAMPLE <span className="text-[#E63946]">GYM</span>
          </h1>
          <span className="text-[8px] tracking-[0.3em] text-gray-500 uppercase mt-1 font-sans">Personal Training Studio</span>
        </div>
        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex gap-8 text-[10px] font-bold tracking-widest uppercase text-gray-400">
            <a href="#results" className="hover:text-white transition">Results</a>
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#trainer" className="hover:text-white transition">Trainer</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
            <a href="#access" className="hover:text-white transition">Access</a>
          </nav>
          <a 
            href={lineUrl} 
            target="_blank" 
            className="bg-[#E63946] hover:bg-white hover:text-black transition-all duration-500 px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg"
          >
            LINE予約
          </a>
        </div>
      </header>

      {/* ===== Hero Section ===== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/20 to-[#0A0A0A] z-10" />
          <Image
            src="/hero-gym.jpg" 
            alt="Gym Interior"
            fill
            priority
            className="object-cover scale-105"
          />
        </div>
        
        <div className="relative z-20 text-center px-6 max-w-5xl pt-20">
          <span className="text-[#E63946] font-black tracking-[0.6em] text-[10px] mb-8 block uppercase">
            Transform Your Life
          </span>
          <h2 className="text-6xl md:text-[110px] font-black italic uppercase leading-[0.85] tracking-tighter mb-10">
            3ヶ月で、<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 border-y border-white/10 inline-block py-4 mt-2">
              理想を現実に。
            </span>
          </h2>
          <p className="text-zinc-400 max-w-md mx-auto mb-12 text-xs md:text-sm leading-loose font-medium tracking-widest">
            科学的根拠に基づいたマンツーマン指導。<br />
            妥協のないトレーニング環境で、<br />
            あなたの身体を最高傑作へ導きます。
          </p>
          <a 
            href={lineUrl} 
            target="_blank"
            className="inline-block bg-[#E63946] px-12 py-5 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 hover:bg-white hover:text-black transition-all duration-500 shadow-[0_20px_50px_-10px_rgba(230,57,70,0.4)]"
          >
            LINEで無料体験を予約する
          </a>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
           <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[#E63946] to-transparent" />
           <span className="text-[8px] tracking-[0.5em] text-white/20 uppercase vertical-rl">Scroll</span>
        </div>
      </section>

      {/* ===== Results (Before After) ===== */}
      <section id="results" className="py-32 bg-black overflow-hidden">
        <div className="px-6 mb-20 text-center">
          <h3 className="text-4xl font-black italic uppercase tracking-tighter font-sans">Real <span className="text-[#E63946]">Results</span></h3>
          <p className="text-gray-500 text-[10px] tracking-[0.4em] uppercase mt-4 font-bold font-sans">実績が証明する確かな変化</p>
        </div>
        <div className="flex gap-8 px-6 overflow-x-auto pb-10 scrollbar-hide max-w-7xl mx-auto">
          {[
            { tag: "-12.5kg / 3ヶ月", name: "32歳 男性 / 会社員" },
            { tag: "体脂肪 -9% / 2ヶ月", name: "28歳 女性 / 看護師" },
            { tag: "筋肉量 +4kg / 4ヶ月", name: "45歳 男性 / 経営者" }
          ].map((item, i) => (
            <div key={i} className="min-w-[300px] md:min-w-[380px] bg-[#0F0F0F] border border-white/5 p-5 rounded-[2rem] group hover:border-[#E63946]/50 transition-all duration-500">
              <div className="relative aspect-[4/5] mb-6 overflow-hidden rounded-2xl">
                <Image
                  src={`/before${i+1}.jpg`}
                  alt="Transformation"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-1000"
                />
              </div>
              <div className="flex justify-between items-end px-2">
                <div>
                  <p className="text-[10px] text-gray-500 mb-1 font-sans">{item.name}</p>
                  <p className="font-black text-2xl italic tracking-tighter font-sans">{item.tag}</p>
                </div>
                <div className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-[#E63946] group-hover:bg-[#E63946] group-hover:text-white transition-all font-sans">
                  →
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Features ===== */}
      <section id="features" className="py-32 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
            <div className="max-w-xl">
              <span className="text-[#E63946] font-black tracking-widest text-xs uppercase block mb-4 font-sans">Why Sample Gym</span>
              <h3 className="text-5xl md:text-7xl font-black italic uppercase leading-[0.9] tracking-tighter font-sans">
                Break <br />
                Your <span className="text-[#E63946]">Limits</span>
              </h3>
            </div>
            <p className="text-zinc-500 text-sm max-w-sm font-sans leading-relaxed">
              私たちは単なるトレーニング施設ではありません。最新のスポーツ科学と徹底したホスピタリティで、あなたの理想を最速で実現します。
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {[
              { num: "01", title: "SCIENTIFIC", jp: "科学的プログラム", desc: "独自のアルゴリズムを用いたデータ解析により、個々の体質に合わせた最適なメニューを構築します。" },
              { num: "02", title: "NUTRITION", jp: "24時間食事サポート", desc: "専属栄養士が毎食の栄養バランスをチェック。ストレスのない食事管理でリバウンドを防ぎます。" },
              { num: "03", title: "EXCLUSIVE", jp: "完全個室の没入空間", desc: "トップアスリートも愛用する最新鋭の機材を完備。周囲を気にせずトレーニングに没頭できます。" }
            ].map((f, i) => (
              <div key={i} className="bg-[#0A0A0A] p-12 group hover:bg-[#E63946] transition-all duration-700 relative overflow-hidden h-[450px] flex flex-col justify-end">
                <span className="absolute -top-10 -right-10 text-[200px] font-black italic text-white/[0.02] group-hover:text-white/5 transition-all duration-700 leading-none select-none font-sans">
                  {f.num}
                </span>
                <div className="relative z-10">
                  <div className="w-12 h-[1px] bg-[#E63946] mb-8 group-hover:bg-white transition-colors" />
                  <span className="text-[10px] font-bold tracking-[0.4em] text-gray-500 group-hover:text-white/70 block mb-2 font-sans">{f.title}</span>
                  <h4 className="text-2xl font-black italic mb-6 group-hover:text-white tracking-tight font-sans">{f.jp}</h4>
                  <p className="text-sm text-zinc-500 leading-loose group-hover:text-white/90 transition-colors font-sans">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Trainer Section ===== */}
      <section id="trainer" className="py-32 px-6 bg-black relative">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/10">
            <Image
              src="/trainer.jpg"
              alt="Head Trainer"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <span className="text-[#E63946] font-black tracking-widest text-xs uppercase block mb-4 font-sans">Expert Trainer</span>
            <h3 className="text-5xl md:text-7xl font-black italic uppercase mb-8 tracking-tighter font-sans">
              Taro <br />Yamada
            </h3>
            <p className="text-zinc-400 text-sm md:text-base leading-loose mb-10 font-sans text-left">
              指導実績100名以上。自身もボディビル大会での入賞経験を持ち、解剖学に基づいた無駄のないアプローチを得意とします。<br /><br />
              「一生モノの体作り」をコンセプトに、運動初心者からアスリートまで、一人ひとりのライフスタイルに寄り添ったサポートをお約束します。
            </p>
            <div className="grid grid-cols-2 gap-6 border-t border-white/10 pt-10">
              <div className="text-left">
                <h5 className="text-[#E63946] font-bold text-xs uppercase mb-2 font-sans tracking-widest">資格</h5>
                <ul className="text-xs text-zinc-500 space-y-1 font-sans">
                  <li>NSCA-CPT 認定トレーナー</li>
                  <li>JATI-ATI 認定資格</li>
                </ul>
              </div>
              <div className="text-left">
                <h5 className="text-[#E63946] font-bold text-xs uppercase mb-2 font-sans tracking-widest">専門領域</h5>
                <ul className="text-xs text-zinc-500 space-y-1 font-sans">
                  <li>バルクアップ・筋肥大</li>
                  <li>姿勢改善・機能改善</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Pricing ===== */}
      <section id="pricing" className="py-32 px-6 bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto border border-white/5 rounded-[3rem] overflow-hidden bg-black/40">
          <div className="grid md:grid-cols-3">
            {plans.map((plan, i) => (
              <div key={i} className={`p-12 text-center flex flex-col justify-between ${plan.recommend ? 'bg-[#E63946]' : 'border-b md:border-b-0 md:border-r border-white/5'}`}>
                <div>
                  <h4 className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-10 font-sans ${plan.recommend ? 'text-white/70' : 'text-zinc-500'}`}>
                    {plan.title} Plan
                  </h4>
                  <div className="mb-8">
                    <span className="text-sm font-bold align-top mr-1 font-sans">¥</span>
                    <span className="text-6xl font-black italic tracking-tighter font-sans">{plan.price}</span>
                  </div>
                  <p className={`text-xs font-bold mb-12 font-sans tracking-widest ${plan.recommend ? 'text-white' : 'text-zinc-400'}`}>
                    トレーニング {plan.count} / 食事指導付
                  </p>
                </div>
                <a 
                  href={lineUrl}
                  target="_blank"
                  className={`w-full py-4 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 border ${plan.recommend ? 'bg-white text-black border-white hover:bg-black hover:text-white' : 'border-white/20 hover:bg-[#E63946] hover:border-[#E63946] hover:text-white'}`}
                >
                  予約する
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Access Section ===== */}
      <section id="access" className="py-40 px-6 bg-black">
        <div className="max-w-7xl mx-auto text-left">
          <div className="grid md:grid-cols-2 gap-16 lg:gap-32 items-center">
            <div>
              <span className="text-[#E63946] font-black tracking-widest text-xs uppercase block mb-4">Location</span>
              <h3 className="text-5xl md:text-7xl font-black italic uppercase mb-12 tracking-tighter leading-none">
                Access <br />
                <span className="text-zinc-800 font-sans">Information</span>
              </h3>
              <div className="space-y-8">
                <div>
                  <h5 className="text-white font-bold text-lg mb-2">SAMPLE GYM 仙川</h5>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    〒182-0002 東京都調布市仙川町 X-X-X<br />
                    京王線「仙川駅」から徒歩3分
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 border border-white/5 rounded-2xl">
                    <p className="text-[#E63946] text-[10px] font-black uppercase tracking-widest mb-2">Open</p>
                    <p className="text-sm font-bold">07:00 - 23:00</p>
                  </div>
                  <div className="p-6 border border-white/5 rounded-2xl">
                    <p className="text-[#E63946] text-[10px] font-black uppercase tracking-widest mb-2">Holiday</p>
                    <p className="text-sm font-bold">不定休</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-1 bg-[#E63946] rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative h-[450px] bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-white/10 flex items-center justify-center">
                <span className="text-zinc-700 text-[10px] font-black uppercase tracking-[0.5em]">Map Area</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Final CTA Section ===== */}
      <section className="relative py-48 text-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
            <Image 
              src="/gym-bg-footer.jpg" 
              alt="Gym Ambience" 
              fill 
              className="object-cover grayscale" 
            />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A] z-10" />

        <div className="relative z-20 px-6">
          <span className="text-[#E63946] font-black tracking-[0.5em] text-[10px] mb-6 block uppercase">
            Start Your Evolution
          </span>
          <h3 className="text-5xl md:text-8xl font-black italic uppercase mb-12 tracking-tighter leading-none font-sans">
            READY TO <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#E63946] to-white">CHANGE?</span>
          </h3>
          <div className="flex flex-col items-center gap-6">
            <a 
              href={lineUrl}
              target="_blank"
              className="inline-block bg-[#E63946] px-16 py-6 rounded-full text-sm md:text-lg font-black uppercase italic tracking-widest hover:scale-110 hover:bg-white hover:text-black transition-all duration-500 shadow-[0_0_50px_rgba(230,57,70,0.4)]"
            >
              無料体験を予約する
            </a>
            <p className="text-[10px] text-zinc-500 tracking-[0.3em] uppercase font-sans">
              Limited spots available for this month
            </p>
          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <footer className="py-20 border-t border-white/5 text-center bg-[#0A0A0A]">
        <h2 className="text-4xl font-black italic uppercase tracking-tighter mb-8 font-sans">
          SAMPLE <span className="text-[#E63946]">GYM</span>
        </h2>
        <div className="flex justify-center gap-8 text-[10px] font-bold tracking-widest uppercase text-gray-500 mb-12 font-sans">
          <a href="#" className="hover:text-white transition">Instagram</a>
          <a href="#" className="hover:text-white transition">Twitter</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>
        <p className="text-[9px] text-zinc-700 tracking-[0.5em] uppercase italic font-sans">
          © 2026 SAMPLE GYM PRODUCTION. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </main>
  );
}