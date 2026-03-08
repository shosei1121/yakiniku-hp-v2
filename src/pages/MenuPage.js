import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import '../styles/menupage.css';

const menuData = {
  '特選': [
    { name: '特選和牛カルビ', price: '2,480', desc: 'A5ランク黒毛和牛の霜降りカルビ', badge: '人気No.1' },
    { name: 'シャトーブリアン', price: '4,980', desc: 'ヒレの中心部、最も柔らかい希少部位', badge: '希少' },
    { name: '特選和牛サーロイン', price: '3,280', desc: 'きめ細かい霜降りの最高級サーロイン' },
    { name: '炙りユッケ', price: '1,680', desc: '表面を軽く炙った特製ユッケ', badge: 'おすすめ' },
    { name: '特選ミスジ', price: '2,180', desc: '一頭から少量しか取れない希少部位' },
    { name: '特選ザブトン', price: '2,380', desc: '肩ロースの芯、濃厚な旨味' },
  ],
  '定番焼肉': [
    { name: '上カルビ', price: '1,580', desc: '程よい脂の上質カルビ' },
    { name: '上ロース', price: '1,480', desc: 'さっぱりとした赤身の旨味' },
    { name: 'ハラミ', price: '1,280', desc: 'ジューシーで柔らかい人気部位', badge: '人気' },
    { name: 'タン塩', price: '1,380', desc: 'レモンで味わうさっぱりタン' },
    { name: '中落ちカルビ', price: '1,180', desc: '骨周りの旨味が凝縮' },
    { name: 'トモサンカク', price: '1,480', desc: 'モモの中で最も霜降りの部位' },
  ],
  'ホルモン': [
    { name: '上ミノ', price: '980', desc: 'コリコリ食感の第一胃' },
    { name: 'マルチョウ', price: '880', desc: 'プリプリの小腸、脂が甘い', badge: 'おすすめ' },
    { name: 'シマチョウ', price: '880', desc: '噛むほどに旨味が広がる大腸' },
    { name: 'ハツ', price: '780', desc: 'あっさり食感の心臓' },
    { name: 'レバー', price: '780', desc: '鮮度抜群、とろける食感' },
  ],
  'サイド・ご飯': [
    { name: '石焼ビビンバ', price: '980', desc: 'おこげが香ばしい定番' },
    { name: '特製冷麺', price: '1,080', desc: 'もちもち麺にさっぱりスープ', badge: '人気' },
    { name: 'ナムル盛り合わせ', price: '680', desc: '5種の野菜ナムル' },
    { name: '特製キムチ', price: '480', desc: '自家製の本格キムチ' },
    { name: 'ユッケジャンスープ', price: '780', desc: '辛さと旨味のハーモニー' },
    { name: 'ライス', price: '300', desc: '新潟県産コシヒカリ' },
  ],
  'ドリンク': [
    { name: '生ビール（プレミアムモルツ）', price: '650' },
    { name: 'ハイボール', price: '550' },
    { name: 'マッコリ', price: '580' },
    { name: '焼酎（芋/麦）', price: '600' },
    { name: '日本酒（厳選3種）', price: '700〜' },
    { name: 'ワイン（グラス）', price: '800〜' },
    { name: 'ソフトドリンク各種', price: '350' },
  ],
};

export default function MenuPage() {
  const categories = Object.keys(menuData);
  const [active, setActive] = useState(categories[0]);

  return (
    <>
      <PageHero
        title="メニュー"
        subtitle="MENU"
        image="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80"
      />
      <section className="menu-section">
        <div className="container">
          <div className="menu-tabs">
            {categories.map(cat => (
              <button
                key={cat}
                className={`menu-tab ${active === cat ? 'active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="menu-grid">
            {menuData[active].map((item, i) => (
              <div key={i} className="menu-card">
                <div className="menu-card-top">
                  <h4>{item.name}</h4>
                  {item.badge && <span className="menu-badge">{item.badge}</span>}
                </div>
                {item.desc && <p className="menu-desc">{item.desc}</p>}
                <span className="menu-price">¥{item.price}</span>
              </div>
            ))}
          </div>
          <p className="menu-note">※ 価格は全て税込です。仕入れ状況により内容・価格が変更になる場合がございます。</p>
        </div>
      </section>
    </>
  );
}
