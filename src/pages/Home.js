import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home.css';

export default function Home() {
  const features = [
    { icon: '🥩', title: '厳選素材', desc: 'A5ランク黒毛和牛を中心に、産地直送の最高級肉をご用意。' },
    { icon: '🔥', title: '炭火焼き', desc: '備長炭の遠赤外線で、肉本来の旨味を最大限に引き出します。' },
    { icon: '🍶', title: '厳選のお酒', desc: '焼肉に合う日本酒・ワインをソムリエがペアリング。' },
    { icon: '✨', title: '上質な空間', desc: '和モダンの個室で、特別なひとときをお過ごしください。' },
  ];

  const news = [
    { date: '2026.03.01', tag: 'お知らせ', title: '春の特別コースが始まりました' },
    { date: '2026.02.15', tag: '限定', title: '宮崎牛フェア開催中（3月末まで）' },
    { date: '2026.02.01', tag: '営業', title: '2月の定休日のご案内' },
  ];

  return (
    <>
      {/* ヒーロー */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-sub">極上の肉、至福のひととき</p>
          <h1 className="hero-title">焼肉 炎舞</h1>
          <p className="hero-tagline">-ENBU-</p>
          <p className="hero-desc">厳選されたA5黒毛和牛を、炭火の香りとともに</p>
          <div className="hero-btns">
            <Link to="/reserve" className="hero-btn primary">ご予約はこちら</Link>
            <Link to="/menu" className="hero-btn secondary">メニューを見る</Link>
          </div>
        </div>
      </section>

      {/* コンセプト */}
      <section className="concept">
        <div className="container">
          <div className="concept-inner">
            <div className="concept-text">
              <h2 className="section-label">CONCEPT</h2>
              <h3 className="section-title-jp">炎と肉の饗宴</h3>
              <p>炎舞では「最高の一切れ」をお届けするために、仕入れから提供まで一切の妥協を許しません。</p>
              <p>全国の牧場から厳選したA5黒毛和牛、備長炭で焼き上げる至極の味わい。特別な日にも、何気ない日常にも、心に残る食体験をお約束いたします。</p>
            </div>
            <div className="concept-image">
              <img src="https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80" alt="焼肉イメージ" />
            </div>
          </div>
        </div>
      </section>

      {/* こだわり */}
      <section className="features">
        <div className="container">
          <h2 className="section-label">FEATURES</h2>
          <h3 className="section-title-jp">四つのこだわり</h3>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* メニューピックアップ */}
      <section className="pickup">
        <div className="container">
          <h2 className="section-label">PICKUP MENU</h2>
          <h3 className="section-title-jp">おすすめメニュー</h3>
          <div className="pickup-grid">
            {[
              { name: '特選和牛カルビ', price: '¥2,480', img: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&q=80', badge: '人気No.1' },
              { name: 'シャトーブリアン', price: '¥4,980', img: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80', badge: '希少部位' },
              { name: '特選タン塩', price: '¥1,680', img: 'https://images.unsplash.com/photo-1432139509613-5c4255a1d014?w=400&q=80', badge: '定番' },
            ].map((item, i) => (
              <div key={i} className="pickup-card">
                <div className="pickup-img" style={{ backgroundImage: `url(${item.img})` }}>
                  <span className="pickup-badge">{item.badge}</span>
                </div>
                <div className="pickup-info">
                  <h4>{item.name}</h4>
                  <span className="pickup-price">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/menu" className="btn-outline">メニュー一覧を見る →</Link>
          </div>
        </div>
      </section>

      {/* お知らせ */}
      <section className="home-news">
        <div className="container">
          <h2 className="section-label">NEWS</h2>
          <h3 className="section-title-jp">お知らせ</h3>
          <ul className="news-list">
            {news.map((n, i) => (
              <li key={i}>
                <span className="news-date">{n.date}</span>
                <span className={`news-tag tag-${n.tag}`}>{n.tag}</span>
                <span className="news-title">{n.title}</span>
              </li>
            ))}
          </ul>
          <div className="section-cta">
            <Link to="/news" className="btn-outline">お知らせ一覧 →</Link>
          </div>
        </div>
      </section>

      {/* 予約CTA */}
      <section className="home-cta">
        <div className="container">
          <h2>ご予約・お問い合わせ</h2>
          <p>お電話またはWebからご予約いただけます</p>
          <div className="cta-btns">
            <a href="tel:03-1234-5678" className="cta-tel">📞 03-1234-5678</a>
            <Link to="/reserve" className="cta-web">Webで予約する</Link>
          </div>
        </div>
      </section>
    </>
  );
}
