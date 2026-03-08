import React from 'react';
import PageHero from '../components/PageHero';
import '../styles/newspage.css';

const newsItems = [
  { date: '2026.03.01', tag: 'お知らせ', title: '春の特別コースが始まりました', body: '桜の季節に合わせた限定コース「春爛漫コース」（¥10,000）をご用意しました。春野菜と厳選和牛のコラボレーションをお楽しみください。3月1日〜4月30日までの期間限定です。' },
  { date: '2026.02.15', tag: '限定', title: '宮崎牛フェア開催中（3月末まで）', body: '宮崎県産の最高級黒毛和牛を特別価格でご提供中！A5ランクの希少部位を含む特別メニューをお楽しみいただけます。なくなり次第終了となりますので、お早めにどうぞ。' },
  { date: '2026.02.01', tag: '営業', title: '2月の定休日のご案内', body: '2月は毎週月曜日が定休日となります。ただし、2月11日（祝日）は営業し、翌12日（火）を振替休業とさせていただきます。' },
  { date: '2026.01.20', tag: 'メディア', title: 'テレビ東京「アド街ック天国」に紹介されました', body: '1月18日放送の「出没！アド街ック天国」の原宿特集にて当店が紹介されました。ご来店いただいたお客様、誠にありがとうございます。' },
  { date: '2026.01.10', tag: 'お知らせ', title: '年始のご挨拶', body: '新年あけましておめでとうございます。本年も焼肉炎舞をどうぞよろしくお願いいたします。1月2日より通常営業しております。' },
  { date: '2025.12.20', tag: '限定', title: '年末年始の特別メニューのご案内', body: '12月28日〜1月3日は年末年始特別メニューでの営業となります。おせち焼肉セット（¥12,000）など、特別メニューをご用意しております。' },
  { date: '2025.12.01', tag: '営業', title: '年末年始の営業時間のお知らせ', body: '12月31日は15:00まで、1月1日は休業、1月2日より通常営業いたします。忘年会・新年会のご予約はお早めにどうぞ。' },
  { date: '2025.11.15', tag: 'お知らせ', title: 'ランチメニューをリニューアルしました', body: 'ランチメニューを一新しました。新たに「焼肉御膳」（¥1,500）、「炎舞ランチ」（¥2,000）を追加。ランチタイム限定のお得なセットメニューです。' },
];

export default function NewsPage() {
  return (
    <>
      <PageHero title="お知らせ" subtitle="NEWS" image="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600&q=80" />

      <section className="news-section">
        <div className="container">
          <div className="news-list-page">
            {newsItems.map((item, i) => (
              <article key={i} className="news-article">
                <div className="news-meta">
                  <span className="news-date">{item.date}</span>
                  <span className={`news-tag tag-${item.tag}`}>{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
