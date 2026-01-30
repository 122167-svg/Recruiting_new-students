
import React, { useState, useEffect } from 'react';

type SectionID = 'home' | 'philosophy' | 'overview' | 'results' | 'activities' | 'camps' | 'voices' | 'faq' | 'join';

interface SectionData {
  id: SectionID;
  title: string;
  icon: string;
  summary: string;
  image?: string; // ここに画像のURLを指定
  details: {
    catch: string;
    desc: string;
    features: string[];
    specs?: { label: string; value: string }[];
  };
}

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<SectionID>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSection]);

  const sections: SectionData[] = [
    {
      id: 'philosophy',
      title: '理念・雰囲気',
      icon: 'fa-heart',
      summary: '「将棋を楽しむ」を第一に。伝統とアットホームな絆。',
      image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=800', // サンプル画像：将棋の駒
      details: {
        catch: '駒の響きに、絆をのせて。',
        desc: '巣鴨学園将棋班では、勝利だけを追い求めるのではなく、「将棋を通じて仲間と高め合うこと」を最優先にしています。学年を超えた指導対局や、放課後の和室での語らいが、私たちの伝統です。',
        features: [
          '勝利至上主義ではなく、楽しむことが第一',
          '上下関係が緩やかで、質問しやすい環境',
          'OBが頻繁に訪れる、世代を超えた繋がり',
          '礼儀作法もしっかり身につく'
        ]
      }
    },
    {
      id: 'overview',
      title: '活動概要',
      icon: 'fa-calendar-alt',
      summary: '東校舎3階 和室大広間。週3日の自由な活動。',
      details: {
        catch: '自分のペースで、強くなる。',
        desc: '活動は週3回行っていますが、出席は自由です。兼部している班員も多く、勉強や他の活動との両立を全面的にサポートしています。',
        features: [
          '毎週 火・木・金曜日に活動',
          '東校舎3階の広大な和室（50畳以上）',
          '兼部OK、塾優先OKの自由な文化',
          '道具の持ち込み不要'
        ],
        specs: [
          { label: '活動日', value: '毎週 火・木・金曜日' },
          { label: '場所', value: '東校舎3階 和室大広間' },
          { label: '部費', value: 'なし（合宿費のみ実費）' }
        ]
      }
    },
    {
      id: 'results',
      title: '主な実績',
      icon: 'fa-trophy',
      summary: '2024年度文部科学大臣杯予選優勝など、輝かしい戦績。',
      details: {
        catch: '文武両道の精神で、頂点を目指す。',
        desc: '自由な雰囲気の中でも、研鑽を怠りません。近年は東京都予選や全国大会レベルでの活躍も増えており、互いに刺激し合う環境があります。',
        features: [
          '2024年度 文部科学大臣杯 東京予選 優勝',
          '東京都中学校将棋選手権 団体戦 準優勝',
          '高校将棋選手権 東京都ベスト8',
          '関東大会への複数回出場実績'
        ]
      }
    },
    {
      id: 'activities',
      title: '活動内容',
      icon: 'fa-chess-board',
      summary: '対局、AI解析、OB指導。自分に合った強くなり方を。',
      details: {
        catch: '伝統的な対局と、最新のAI解析。',
        desc: '和室での実戦対局はもちろん、最新の将棋ソフト（水匠、dlshogi等）を用いた検討や、大学生OBによる指導対局など、多角的なアプローチで棋力を高めます。',
        features: [
          '班員同士のリーグ戦・トーナメント',
          '高性能PCによるAI形勢判断・最善手解析',
          '大学将棋部で活躍するOBによる定跡レクチャー',
          '詰将棋や次の一手問題の共同研究'
        ]
      }
    },
    {
      id: 'camps',
      title: '年間合宿',
      icon: 'fa-mountain',
      summary: '年3回の楽しい合宿。将棋とレクリエーション。',
      image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&q=80&w=800', // サンプル画像：キャンプ
      details: {
        catch: '一生忘れない、青春の3日間。',
        desc: '春・夏・冬の長期休暇を利用して合宿を行います。将棋漬けになる時間もあれば、夜通しカードゲームをしたり、夏には海や花火を楽しむ時間もあり、班員の仲が最も深まる機会です。',
        features: [
          '年3回（春・夏・冬）の2泊3日',
          '合宿限定の昇級・昇段リーグ',
          'バーベキュー、花火、海などのレジャー',
          '夜の自由時間は班員交流のメイン'
        ],
        specs: [
          { label: '頻度', value: '年3回（長期休暇中）' },
          { label: '内容', value: '将棋大会 ＋ レクリエーション' },
          { label: '期間', value: '2泊3日' }
        ]
      }
    },
    {
      id: 'voices',
      title: '班員の声',
      icon: 'fa-comments',
      summary: '「先輩が優しくて安心した」新入生のリアルな声。',
      details: {
        catch: '等身大の僕たちの声。',
        desc: '入班を迷っている君へ、現役班員からのメッセージです。将棋班は単なる競技の場ではなく、放課後の居場所でもあります。',
        features: [
          '「駒の動かし方すら知らなかった僕でも、半年で初段になれました」',
          '「兼部しているけど、無理なく続けられるのが嬉しい」',
          '「和室の畳の匂いと、駒のパチリという音が最高に落ち着きます」',
          '「先輩と後輩が同じ盤を囲んで笑える、そんな場所です」'
        ]
      }
    },
    {
      id: 'faq',
      title: 'よくある質問',
      icon: 'fa-question-circle',
      summary: '初心者歓迎？兼部は？不安を解消。',
      details: {
        catch: '気になること、全部答えます。',
        desc: '新入生からよく寄せられる質問をまとめました。不安なことがあれば、いつでも和室へ聞きに来てください。',
        features: [
          '初心者大歓迎！駒の動かし方からマンツーマンで教えます',
          '兼部も全然OK！運動部と両立している人もいます',
          '道具の購入不要！和室に高級な盤と駒が揃っています',
          '見学はいつでも自由。予約もいりません'
        ]
      }
    },
    {
      id: 'join',
      title: '入班・見学案内',
      icon: 'fa-door-open',
      summary: '東校舎3階 和室大広間でお待ちしています。',
      details: {
        catch: '君の最初の一手を、和室で。',
        desc: '少しでも興味があれば、東校舎3階の和室を覗いてみてください。私たちが温かく迎えます。入班届も和室にあります。',
        features: [
          '東校舎3階、つきあたりの和室へ',
          'まずは対局を見学するだけでもOK',
          '入班時期はいつでも大丈夫（中途入班も多いです）',
          '班長：秀村紘嗣 までお気軽に！'
        ]
      }
    }
  ];

  const currentData = sections.find(s => s.id === currentSection);

  const NavigationMenu = () => (
    <div className={`fixed inset-0 z-[110] bg-blue-950/98 flex flex-col items-center justify-center space-y-8 transition-all duration-500 ease-in-out ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-10 text-white text-5xl hover:rotate-90 transition-transform p-4">
        <i className="fas fa-times"></i>
      </button>
      <div className="flex flex-col items-center space-y-6">
        <button onClick={() => { setCurrentSection('home'); setIsMenuOpen(false); }} className="text-white text-4xl font-black hover:text-cyan-400 transition-colors">HOME</button>
        <div className="w-12 h-0.5 bg-blue-600"></div>
        {sections.map(s => (
          <button 
            key={s.id} 
            onClick={() => { setCurrentSection(s.id); setIsMenuOpen(false); }}
            className={`text-white text-xl font-bold hover:text-cyan-400 transition-all ${currentSection === s.id ? 'text-cyan-400 scale-110' : 'opacity-70'}`}
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen relative flex flex-col">
      <div className="bg-grid"></div>
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>

      {/* Header */}
      <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'glass py-4 shadow-xl' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setCurrentSection('home')}>
            <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
              <i className="fas fa-chess-knight text-2xl"></i>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tighter text-blue-950 flex items-center gap-2">
                巣鴨学園 <span className="text-blue-600">将棋班</span>
              </h1>
              <p className="text-[10px] text-blue-400 font-black -mt-1 uppercase tracking-[0.2em] opacity-80">Sugamo High School Shogi Club</p>
            </div>
          </div>

          <div className="flex items-center gap-10">
            <nav className="hidden lg:flex gap-10 text-sm font-black text-blue-900 tracking-widest uppercase">
              <button onClick={() => setCurrentSection('home')} className="hover:text-blue-600 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 after:transition-all hover:after:w-full">Home</button>
              <button onClick={() => setCurrentSection('philosophy')} className="hover:text-blue-600 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 after:transition-all hover:after:w-full">Philosophy</button>
              <button onClick={() => setCurrentSection('join')} className="hover:text-blue-600 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 after:transition-all hover:after:w-full">Join Us</button>
            </nav>
            <button onClick={() => setIsMenuOpen(true)} className="w-14 h-14 bg-white/50 hover:bg-white rounded-2xl flex flex-col items-center justify-center gap-1.5 transition-all shadow-sm border border-white/40">
              <span className="w-7 h-1 bg-blue-900 rounded-full"></span>
              <span className="w-7 h-1 bg-blue-600 rounded-full"></span>
              <span className="w-5 h-1 bg-blue-400 rounded-full self-start ml-3.5"></span>
            </button>
          </div>
        </div>
      </header>

      <NavigationMenu />

      {/* Main Content Area */}
      <main className="flex-grow pt-40 pb-24 px-6 relative z-10">
        {currentSection === 'home' ? (
          <div className="max-w-6xl mx-auto space-y-32">
            {/* Hero Section */}
            <section className="text-center space-y-10 page-transition">
              <div className="inline-flex items-center gap-2 px-6 py-2 bg-white/60 backdrop-blur-md text-blue-600 rounded-full font-black text-xs shadow-sm border border-blue-100 animate-bounce">
                <i className="fas fa-sparkles"></i> 2025年度 新入生勧誘実施中
              </div>
              <div className="relative inline-block">
                <h2 className="text-5xl md:text-8xl font-black text-blue-950 leading-[1] tracking-tighter">
                  将棋という枠を<br />超えた<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 bg-[length:200%_auto] animate-gradient">数多くの“青春”を。</span>
                </h2>
                <div className="hidden md:block absolute -top-10 -right-20 text-6xl text-blue-600 opacity-10 font-serif select-none">歩</div>
                <div className="hidden md:block absolute -bottom-10 -left-20 text-8xl text-blue-600 opacity-5 font-serif select-none">王</div>
              </div>
              <p className="max-w-3xl mx-auto text-xl md:text-2xl text-slate-600 leading-relaxed font-medium">
                合格おめでとうございます！巣鴨学園将棋班は、<br />
                ただ指すだけの場所ではありません。一生モノの絆を築き、<br />
                和室に漂う静寂と情熱を、僕たちと共に分かち合いませんか？
              </p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-6">
                <button onClick={() => setCurrentSection('join')} className="group bg-blue-600 text-white px-12 py-5 rounded-3xl font-black text-lg hover:bg-blue-700 shadow-[0_20px_40px_rgba(37,99,235,0.3)] hover:-translate-y-1 transition-all flex items-center gap-3">
                  和室を見学する <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
                </button>
                <button onClick={() => setCurrentSection('overview')} className="px-12 py-5 bg-white text-blue-600 border-2 border-blue-50 rounded-3xl font-black text-lg hover:bg-blue-50 transition-all">
                  活動内容を知る
                </button>
              </div>
            </section>

            {/* Content Cards Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {sections.map((s, idx) => (
                <div 
                  key={s.id} 
                  className="stagger-item group bg-white p-10 rounded-[2.5rem] shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col border border-slate-50 relative overflow-hidden"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="absolute top-0 right-0 p-6 text-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <i className={`fas ${s.icon} text-6xl`}></i>
                  </div>
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-8 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
                    <i className={`fas ${s.icon} text-2xl`}></i>
                  </div>
                  <h3 className="text-2xl font-black mb-4 text-blue-950 tracking-tight">{s.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-10 flex-grow">{s.summary}</p>
                  <button 
                    onClick={() => setCurrentSection(s.id)}
                    className="btn-magnetic w-full py-4 bg-slate-900 text-white font-black rounded-2xl flex items-center justify-center gap-3"
                  >
                    詳しく見る <i className="fas fa-chevron-right text-xs"></i>
                  </button>
                </div>
              ))}
            </section>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto page-transition">
            {/* Detail Content Layer */}
            <div className="mb-12 flex justify-between items-center">
              <button 
                onClick={() => setCurrentSection('home')}
                className="group flex items-center gap-4 text-blue-600 font-black text-lg hover:gap-6 transition-all"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md border border-blue-50 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <i className="fas fa-arrow-left"></i>
                </div>
                ホームに戻る
              </button>
              <div className="text-slate-300 font-black text-sm tracking-[0.3em] uppercase hidden md:block">Details View</div>
            </div>
            
            <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-100">
              {/* Detail Header Image / Banner */}
              <div className="relative h-[400px] overflow-hidden">
                <img 
                  src={currentData?.image || `https://images.unsplash.com/photo-1544081285-d72986326084?auto=format&fit=crop&q=80&w=1200`} 
                  alt={currentData?.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-[2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/40 to-transparent"></div>
                <div className="absolute bottom-16 left-16 right-16 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-cyan-400 text-blue-950 px-4 py-1 rounded-full text-xs font-black tracking-widest uppercase shadow-lg">Section</span>
                    <div className="h-0.5 w-12 bg-white/30"></div>
                  </div>
                  <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">{currentData?.title}</h2>
                  <p className="text-2xl md:text-3xl font-light italic opacity-90 text-cyan-200">"{currentData?.details.catch}"</p>
                </div>
              </div>

              <div className="p-12 md:p-20 grid lg:grid-cols-12 gap-16">
                <div className="lg:col-span-7 space-y-12">
                  <div className="space-y-6">
                    <h4 className="text-xs font-black text-blue-600 uppercase tracking-[0.4em] flex items-center gap-4">
                      <span className="w-8 h-1 bg-blue-600"></span> Introduction
                    </h4>
                    <p className="text-xl text-slate-700 leading-loose font-medium">{currentData?.details.desc}</p>
                  </div>

                  <div className="space-y-8">
                    <h4 className="text-xs font-black text-blue-600 uppercase tracking-[0.4em] flex items-center gap-4">
                      <span className="w-8 h-1 bg-blue-600"></span> Highlights
                    </h4>
                    <div className="grid gap-4">
                      {currentData?.details.features.map((f, i) => (
                        <div key={i} className="flex items-center gap-6 p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-blue-200 hover:bg-white transition-all group">
                          <div className="w-12 h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center shrink-0 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                            <i className="fas fa-check font-black"></i>
                          </div>
                          <span className="text-lg font-bold text-slate-800">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-12">
                  {currentData?.details.specs && (
                    <div className="space-y-8">
                      <h4 className="text-xs font-black text-blue-600 uppercase tracking-[0.4em] flex items-center gap-4">
                        <span className="w-8 h-1 bg-blue-600"></span> Information
                      </h4>
                      <div className="bg-blue-950 rounded-[3rem] p-10 text-white shadow-xl relative overflow-hidden">
                        <div className="absolute top-[-20%] right-[-20%] w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
                        <div className="relative z-10 space-y-8">
                          {currentData.details.specs.map((s, i) => (
                            <div key={i} className="space-y-2 border-b border-white/10 pb-6 last:border-0 last:pb-0">
                              <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{s.label}</span>
                              <p className="text-xl font-bold">{s.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="p-10 bg-cyan-50 rounded-[3rem] border border-cyan-100 text-center space-y-6">
                    <i className="fas fa-paper-plane text-4xl text-cyan-500 mb-2"></i>
                    <h5 className="text-xl font-black text-blue-950">興味が湧きましたか？</h5>
                    <p className="text-sm text-slate-600 leading-relaxed">まずは一度、和室の空気を感じに来てください。見学・体験はいつでも歓迎です。</p>
                    <button onClick={() => setCurrentSection('join')} className="w-full py-4 bg-cyan-500 text-white font-black rounded-2xl hover:bg-cyan-600 shadow-lg transition-all">見学の相談をする</button>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 p-10 text-center border-t border-slate-100">
                 <button onClick={() => setCurrentSection('home')} className="text-slate-400 font-bold hover:text-blue-600 transition-colors">
                    ← 他のメニューも見る
                 </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-blue-950 text-white py-24 px-6 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-800/10 rounded-full blur-[100px] -mr-40 -mb-40"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-20 mb-20">
            <div className="col-span-2 space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                  <i className="fas fa-chess-knight text-2xl text-blue-400"></i>
                </div>
                <h3 className="text-3xl font-black italic tracking-tighter">SUGAMO SHOGI</h3>
              </div>
              <p className="text-blue-200/50 text-lg max-w-md leading-loose font-medium">
                「将棋を楽しむ」ことを原点に、学園での6年間を<br />
                最高の仲間と共に駆け抜ける。それが巣鴨将棋班です。<br />
                君の最初の一手を、東校舎3階で待っています。
              </p>
              <div className="flex gap-6 text-4xl opacity-40">
                <i className="fab fa-x-twitter hover:text-white hover:opacity-100 cursor-pointer transition-all"></i>
                <i className="fas fa-envelope hover:text-white hover:opacity-100 cursor-pointer transition-all"></i>
                <i className="fab fa-github hover:text-white hover:opacity-100 cursor-pointer transition-all"></i>
              </div>
            </div>
            
            <div className="space-y-8">
              <h4 className="text-sm font-black text-cyan-400 tracking-[0.4em] uppercase">Navigation</h4>
              <div className="flex flex-col gap-4 text-blue-100/60 font-bold text-lg">
                <button onClick={() => setCurrentSection('home')} className="hover:text-white transition-colors text-left w-fit">Home</button>
                <button onClick={() => setCurrentSection('philosophy')} className="hover:text-white transition-colors text-left w-fit">Philosophy</button>
                <button onClick={() => setCurrentSection('overview')} className="hover:text-white transition-colors text-left w-fit">Overview</button>
                <button onClick={() => setCurrentSection('faq')} className="hover:text-white transition-colors text-left w-fit">FAQ</button>
              </div>
            </div>

            <div className="space-y-8">
              <h4 className="text-sm font-black text-cyan-400 tracking-[0.4em] uppercase">Location</h4>
              <div className="text-blue-100/60 font-bold space-y-2">
                <p>東京都豊島区上池袋 1-21-1</p>
                <p>巣鴨学園 東校舎3階 和室</p>
                <div className="pt-4 flex items-center gap-2 text-white">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm">火・木・金 活動中</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-xs text-blue-200/20 font-bold tracking-widest uppercase">
              © 2025 Sugamo Gakuen Shogi Club. Produced for New Students.
            </div>
            <div className="flex flex-col items-center md:items-end">
              <div className="text-xl font-black text-white italic tracking-tight mb-1 flex items-center gap-2">
                <span className="text-xs font-normal not-italic opacity-40">Site Design & Dev</span> 秀村 紘嗣
              </div>
              <p className="text-[10px] text-cyan-400 font-black tracking-widest uppercase opacity-60">Sugamo Shogi Club Captain</p>
              <p className="text-[9px] text-blue-200/20 mt-2">※このサイトは班長が班活の一環として自作したものです。</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
