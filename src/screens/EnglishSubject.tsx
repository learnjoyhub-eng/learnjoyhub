'use client';

import { useRouter } from 'next/navigation';
import { useSettings } from '../hooks/useSettings';
import { trackComponentAccess } from '../utils/analytics';
import './EnglishSubject.css';

const EnglishSubject = () => {
  const router = useRouter();
  const { settings } = useSettings();

  return (
    <div className="english-subject-container">
      <div className="english-subject-content">
        <button className="back-button-english" onClick={() => router.push('/subjects')}>
          ← Back to Subjects
        </button>

        <div className="subject-header">
          <h1>📝 English - Spelling</h1>
          <p>Master the art of correct spelling with guided practice and audio support</p>
        </div>

        <div className="english-options">
          <div className="option-card" onClick={() => {
            trackComponentAccess('English Subject', 'Spelling Game');
            router.push('/english/play');
          }}>
            <div className="option-icon">🎮</div>
            <h2>Spelling Game</h2>
            <p>Practice spelling through an interactive game with audio pronunciation and hints</p>
            <div className="option-features">
              <span className="feature">🎵 Audio Support</span>
              <span className="feature">💡 Smart Hints</span>
              <span className="feature">⭐ Earn Stars</span>
            </div>
            <button className="start-button">Start Learning →</button>
          </div>

          {settings.grade === 'grade3' && (
            <div className="option-card" onClick={() => {
              trackComponentAccess('English Subject', 'Pooh Gets into a Tight Hole');
              router.push('/english/pooh');
            }}>
              <div className="option-icon">🍯</div>
              <h2>Pooh Gets into a Tight Hole</h2>
              <p>Comprehension, grammar and composition for 3rd Standard. Just tap and drag, no typing!</p>
              <div className="option-features">
                <span className="feature">📖 Stories</span>
                <span className="feature">🌈 Grammar</span>
                <span className="feature">✏️ Composition</span>
              </div>
              <button className="start-button">Start Learning →</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnglishSubject;
