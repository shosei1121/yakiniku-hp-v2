import React, { useState } from 'react';
import PageHero from '../components/PageHero';
import '../styles/reservepage.css';

export default function ReservePage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero title="ご予約" subtitle="RESERVATION" image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80" />

      <section className="reserve-section">
        <div className="container">
          <div className="reserve-grid">
            <div className="reserve-phone-section">
              <h3>お電話でのご予約</h3>
              <a href="tel:03-1234-5678" className="reserve-tel">📞 03-1234-5678</a>
              <p className="reserve-hours">受付時間: 10:00〜22:00</p>

              <div className="reserve-info-box">
                <h4>ご予約に関して</h4>
                <ul>
                  <li>当日のご予約はお電話にて承ります</li>
                  <li>コースのご予約は前日までにお願いいたします</li>
                  <li>個室のご利用は2名様〜（要予約）</li>
                  <li>15名様以上の貸切も承ります</li>
                  <li>キャンセルは前日の18:00までにご連絡ください</li>
                </ul>
              </div>
            </div>

            <div className="reserve-form-section">
              <h3>Webからのご予約</h3>
              {submitted ? (
                <div className="reserve-success">
                  <span>🎉</span>
                  <h4>ご予約リクエストを受け付けました</h4>
                  <p>確認のお電話を差し上げますので、しばらくお待ちください。</p>
                  <button onClick={() => setSubmitted(false)} className="btn-reset">もう一件予約する</button>
                </div>
              ) : (
                <form className="reserve-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>お名前 <span className="required">必須</span></label>
                    <input type="text" placeholder="山田 太郎" required />
                  </div>
                  <div className="form-group">
                    <label>電話番号 <span className="required">必須</span></label>
                    <input type="tel" placeholder="090-1234-5678" required />
                  </div>
                  <div className="form-group">
                    <label>メールアドレス</label>
                    <input type="email" placeholder="example@email.com" />
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>ご来店日 <span className="required">必須</span></label>
                      <input type="date" required />
                    </div>
                    <div className="form-group">
                      <label>ご来店時間 <span className="required">必須</span></label>
                      <select required defaultValue="">
                        <option value="" disabled>選択してください</option>
                        <option>11:30</option><option>12:00</option><option>12:30</option><option>13:00</option>
                        <option>17:00</option><option>17:30</option><option>18:00</option><option>18:30</option>
                        <option>19:00</option><option>19:30</option><option>20:00</option><option>20:30</option><option>21:00</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>人数 <span className="required">必須</span></label>
                      <select required defaultValue="2">
                        {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n}名</option>)}
                        <option value="11">11名以上（備考欄にご記入ください）</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>席の希望</label>
                      <select defaultValue="">
                        <option value="">指定なし</option>
                        <option>カウンター</option>
                        <option>テーブル</option>
                        <option>個室</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>コース</label>
                    <select defaultValue="">
                      <option value="">アラカルト（コースなし）</option>
                      <option>炎コース（¥5,500）</option>
                      <option>舞コース（¥8,800）</option>
                      <option>極コース（¥15,000）</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>ご要望・備考</label>
                    <textarea rows="4" placeholder="アレルギー、お祝い、個室希望など、お気軽にご記入ください"></textarea>
                  </div>
                  <button type="submit" className="form-submit">予約リクエストを送信</button>
                  <p className="form-note">※ デモのため実際には送信されません</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
