import React from 'react';
import PageHero from '../components/PageHero';
import '../styles/accesspage.css';

export default function AccessPage() {
  return (
    <>
      <PageHero title="アクセス・店舗情報" subtitle="ACCESS" image="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80" />

      <section className="access-section">
        <div className="container">
          <div className="access-grid">
            <div className="access-info">
              <h3>店舗情報</h3>
              <table className="info-table">
                <tbody>
                  <tr><th>店名</th><td>焼肉 炎舞 -ENBU-</td></tr>
                  <tr><th>住所</th><td>〒150-0001<br />東京都渋谷区神宮前1-2-3 炎舞ビル 2F</td></tr>
                  <tr><th>電話</th><td><a href="tel:03-1234-5678">03-1234-5678</a></td></tr>
                  <tr>
                    <th>営業時間</th>
                    <td>
                      ランチ 11:30〜14:00（L.O. 13:30）<br />
                      ディナー 17:00〜23:00（L.O. 22:00）<br />
                      <span className="note">※ 金・土は24:00まで営業</span>
                    </td>
                  </tr>
                  <tr><th>定休日</th><td>毎週月曜日（祝日の場合は翌火曜日）</td></tr>
                  <tr><th>席数</th><td>全48席（カウンター8席 / テーブル24席 / 個室16席）</td></tr>
                  <tr><th>個室</th><td>あり（2名〜最大16名）※ 要予約</td></tr>
                  <tr><th>喫煙</th><td>全席禁煙（喫煙スペースあり）</td></tr>
                  <tr><th>お支払い</th><td>現金 / クレジットカード / 電子マネー / QRコード決済</td></tr>
                </tbody>
              </table>
            </div>

            <div className="access-map">
              <div className="map-placeholder">
                <span>📍</span>
                <p>Google Maps</p>
                <p className="map-note">※ 実装時にGoogle Maps Embed APIを設置します</p>
              </div>
            </div>
          </div>

          <div className="access-directions">
            <h3>アクセス方法</h3>
            <div className="directions-grid">
              <div className="direction-card">
                <h4>🚃 電車でお越しの方</h4>
                <ul>
                  <li>JR山手線 原宿駅 竹下口 徒歩3分</li>
                  <li>東京メトロ千代田線・副都心線 明治神宮前駅 5番出口 徒歩1分</li>
                  <li>東京メトロ銀座線 表参道駅 A2出口 徒歩8分</li>
                </ul>
              </div>
              <div className="direction-card">
                <h4>🚗 お車でお越しの方</h4>
                <ul>
                  <li>首都高速4号新宿線 外苑出口より約10分</li>
                  <li>専用駐車場はございません</li>
                  <li>近隣のコインパーキングをご利用ください</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="gallery">
            <h3>店内の様子</h3>
            <div className="gallery-grid">
              {[
                { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80', label: 'テーブル席' },
                { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80', label: '個室' },
                { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&q=80', label: 'カウンター席' },
                { src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=400&q=80', label: 'エントランス' },
              ].map((img, i) => (
                <div key={i} className="gallery-item">
                  <img src={img.src} alt={img.label} />
                  <span>{img.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
