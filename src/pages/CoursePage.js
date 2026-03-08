import React from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import '../styles/coursepage.css';

const courses = [
  {
    name: '炎コース',
    price: '5,500',
    desc: '気軽に楽しむスタンダードコース',
    items: ['前菜3種盛り', '本日のサラダ', 'カルビ', 'ロース', 'ハラミ', 'ナムル盛り合わせ', 'ご飯 or ビビンバ', 'わかめスープ', 'デザート'],
    note: '飲み放題付き +2,000円',
    color: '#e74c3c',
  },
  {
    name: '舞コース',
    price: '8,800',
    desc: '特選肉を堪能するプレミアムコース',
    items: ['前菜5種盛り', '季節のサラダ', '特選カルビ', '特選ロース', 'タン塩', 'ハラミ', 'ホルモン盛り合わせ', '石焼ビビンバ', '冷麺', 'デザート盛り合わせ'],
    note: '飲み放題付き +2,000円',
    color: '#f39c12',
    recommended: true,
  },
  {
    name: '極コース',
    price: '15,000',
    desc: '最高峰の贅を尽くした至極のコース',
    items: ['前菜7種盛り', 'シャトーブリアン', '特選サーロイン', '炙りユッケ', '特選タン', '特選ハラミ', 'ミスジ', '〆のお食事（選べる3種）', 'デザート盛り合わせ', '食後のお飲み物'],
    note: 'プレミアム飲み放題付き +3,500円',
    color: '#8e44ad',
  },
];

const options = [
  { name: '飲み放題（2時間）', price: '2,000', items: ['ビール', 'ハイボール', 'サワー各種', '焼酎', 'マッコリ', 'ソフトドリンク'] },
  { name: 'プレミアム飲み放題（2時間）', price: '3,500', items: ['上記に加え：日本酒', 'ワイン（赤白）', 'プレミアムビール', 'スパークリング'] },
];

export default function CoursePage() {
  return (
    <>
      <PageHero title="コース" subtitle="COURSE" image="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600&q=80" />

      <section className="course-section">
        <div className="container">
          <p className="course-intro">大切な方とのお食事、接待、記念日に。<br/>お客様のシーンに合わせた3つのコースをご用意しております。</p>

          <div className="course-grid">
            {courses.map((c, i) => (
              <div key={i} className={`course-card ${c.recommended ? 'recommended' : ''}`}>
                {c.recommended && <div className="course-rec-badge">おすすめ</div>}
                <div className="course-header" style={{ borderTopColor: c.color }}>
                  <h3>{c.name}</h3>
                  <div className="course-price">¥{c.price}<span> /お一人様（税込）</span></div>
                  <p className="course-desc">{c.desc}</p>
                </div>
                <ul className="course-items">
                  {c.items.map((item, ii) => <li key={ii}>{item}</li>)}
                </ul>
                <p className="course-option-note">{c.note}</p>
                <Link to="/reserve" className="course-btn" style={{ backgroundColor: c.color }}>このコースを予約</Link>
              </div>
            ))}
          </div>

          <div className="drink-options">
            <h3 className="section-title-jp">飲み放題オプション</h3>
            <div className="drink-grid">
              {options.map((opt, i) => (
                <div key={i} className="drink-card">
                  <h4>{opt.name}</h4>
                  <span className="drink-price">¥{opt.price}</span>
                  <ul>{opt.items.map((item, ii) => <li key={ii}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>

          <div className="course-notes">
            <h4>ご予約について</h4>
            <ul>
              <li>コースは2名様よりご注文いただけます</li>
              <li>前日までのご予約をお願いいたします</li>
              <li>アレルギーをお持ちの方はご予約時にお申し付けください</li>
              <li>仕入れ状況により内容が変更になる場合がございます</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
