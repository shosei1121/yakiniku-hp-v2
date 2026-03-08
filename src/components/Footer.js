import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-logo">🔥 焼肉 炎舞 -ENBU-</span>
          <p>〒150-0001 東京都渋谷区神宮前1-2-3</p>
          <p>TEL: <a href="tel:03-1234-5678">03-1234-5678</a></p>
        </div>
        <div className="footer-nav">
          <h4>ページ</h4>
          <Link to="/">ホーム</Link>
          <Link to="/menu">メニュー</Link>
          <Link to="/course">コース</Link>
          <Link to="/news">お知らせ</Link>
          <Link to="/access">アクセス</Link>
          <Link to="/reserve">ご予約</Link>
        </div>
        <div className="footer-hours">
          <h4>営業時間</h4>
          <p>ランチ 11:30〜14:00</p>
          <p>ディナー 17:00〜23:00</p>
          <p className="footer-closed">定休日: 毎週月曜日</p>
        </div>
        <div className="footer-social">
          <h4>SNS</h4>
          <div className="social-icons">
            <a href="#!" title="Instagram">📷</a>
            <a href="#!" title="X">🐦</a>
            <a href="#!" title="LINE">💬</a>
            <a href="#!" title="食べログ">🍽️</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 焼肉 炎舞 -ENBU- All Rights Reserved.</p>
      </div>
    </footer>
  );
}
