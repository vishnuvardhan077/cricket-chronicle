import React, { useState } from 'react';
import { Award, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { PLAYERS } from '../data/players.js';
import { QUIZ_QUESTIONS } from '../data/quizData.js';

export default function CricketQuizView({ onSelectPlayer }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [runs, setRuns] = useState(0);
  const [wickets, setWickets] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);

  const isFinished = currentIdx >= QUIZ_QUESTIONS.length;
  const q = QUIZ_QUESTIONS[currentIdx];

  const handleAnswer = (optIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optIdx);
    const correct = optIdx === q.answerIndex;

    if (correct) {
      const gained = streak >= 2 ? 6 : 4; // Boundary 4, or Six for streak!
      setRuns((r) => r + gained);
      setStreak((s) => s + 1);
    } else {
      setWickets((w) => w + 1);
      setStreak(0);
    }

    setHistory((prev) => [
      ...prev,
      {
        question: q.question,
        correct,
        chosen: q.options[optIdx],
        rightAnswer: q.options[q.answerIndex],
        playerId: q.playerId,
      },
    ]);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setCurrentIdx((i) => i + 1);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setRuns(0);
    setWickets(0);
    setStreak(0);
    setHistory([]);
  };

  const correctCount = history.filter((h) => h.correct).length;
  const strikeRate = history.length > 0 ? ((runs / history.length) * 100).toFixed(1) : '0.0';

  return (
    <div className="container main-content">
      <div className="section-header">
        <div>
          <h1 className="section-title">Cricket Records &amp; Legends Quiz Arena</h1>
          <p className="section-desc">
            Face a 12-ball over of all-time cricket trivia. Every right answer hits a 4 (or a 6 on
            a streak); wrong answers cost a wicket!
          </p>
        </div>

        <button type="button" className="btn-secondary" onClick={handleRestart}>
          <RotateCcw size={15} />
          <span>New Innings</span>
        </button>
      </div>

      {/* Live Match Scorecard Bar */}
      <div
        className="surface-card"
        style={{
          padding: 18,
          marginBottom: 24,
          background: 'var(--bg-header)',
          color: '#f8f5ea',
          border: '2px solid var(--accent-gold)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: 14,
        }}
      >
        <div>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#b7c9be' }}>Match Score</div>
          <div className="font-mono" style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-gold-bright)' }}>
            {runs}/{wickets}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#b7c9be' }}>Balls Faced</div>
          <div className="font-mono" style={{ fontSize: '1.6rem', fontWeight: 800 }}>
            {Math.min(history.length, QUIZ_QUESTIONS.length)} / {QUIZ_QUESTIONS.length}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#b7c9be' }}>Strike Rate</div>
          <div className="font-mono" style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>
            {strikeRate}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#b7c9be' }}>Current Streak</div>
          <div className="font-mono" style={{ fontSize: '1.6rem', fontWeight: 800 }}>
            {streak} {streak >= 2 ? '🔥 SIXES!' : ''}
          </div>
        </div>
      </div>

      {isFinished ? (
        <div className="surface-card" style={{ padding: 28 }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <Trophy size={44} color="var(--accent-gold)" style={{ marginBottom: 8 }} />
            <h2 className="font-display" style={{ margin: '0 0 6px', fontSize: '1.9rem' }}>
              Innings Complete — {runs}/{wickets}
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
              You answered <strong>{correctCount}</strong> out of <strong>{QUIZ_QUESTIONS.length}</strong>{' '}
              correctly ({strikeRate} Strike Rate).{' '}
              {correctCount >= 10
                ? 'Wisden Hall of Fame Verdict!'
                : correctCount >= 7
                  ? 'Match-Winning Knock!'
                  : 'Time for a net session in the Records Vault!'}
            </p>
            <button type="button" className="btn-primary" style={{ marginTop: 16 }} onClick={handleRestart}>
              <RotateCcw size={16} />
              <span>Play Another Innings</span>
            </button>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Ball</th>
                  <th>Question</th>
                  <th>Result</th>
                  <th>Correct Answer</th>
                </tr>
              </thead>
              <tbody>
                {history.map((item, i) => {
                  const p = item.playerId ? PLAYERS.find((pl) => pl.id === item.playerId) : null;
                  return (
                    <tr key={i}>
                      <td className="font-mono">#{i + 1}</td>
                      <td>{item.question}</td>
                      <td>
                        {item.correct ? (
                          <span className="badge badge-active">Boundary</span>
                        ) : (
                          <span className="badge badge-crimson">Out ({item.chosen})</span>
                        )}
                      </td>
                      <td>
                        {p ? (
                          <button
                            type="button"
                            onClick={() => onSelectPlayer(p)}
                            style={{
                              background: 'none',
                              border: 'none',
                              padding: 0,
                              color: 'var(--accent-emerald)',
                              fontWeight: 700,
                              cursor: 'pointer',
                              textDecoration: 'underline',
                            }}
                          >
                            {item.rightAnswer}
                          </button>
                        ) : (
                          item.rightAnswer
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="surface-card" style={{ padding: 28, maxWidth: 820, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span className="badge badge-era">Ball {currentIdx + 1} of {QUIZ_QUESTIONS.length}</span>
            <span className="badge badge-format">{q.format}</span>
          </div>

          <h2 className="font-display" style={{ margin: '0 0 20px', fontSize: '1.45rem', lineHeight: 1.35 }}>
            {q.question}
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {q.options.map((opt, idx) => {
              const revealed = selectedOption !== null;
              const isCorrect = idx === q.answerIndex;
              const isSelected = idx === selectedOption;
              let cls = 'quiz-option';
              if (revealed && isCorrect) cls += ' correct';
              else if (revealed && isSelected && !isCorrect) cls += ' wrong';

              return (
                <button
                  key={opt}
                  type="button"
                  className={cls}
                  disabled={revealed}
                  onClick={() => handleAnswer(idx)}
                >
                  <span>
                    <strong className="font-mono" style={{ marginRight: 10 }}>
                      {String.fromCharCode(65 + idx)}.
                    </strong>
                    {opt}
                  </span>
                  {revealed && isCorrect && <CheckCircle2 size={18} />}
                  {revealed && isSelected && !isCorrect && <XCircle size={18} />}
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div
              className="info-box"
              style={{
                marginTop: 20,
                borderLeft: `4px solid ${
                  selectedOption === q.answerIndex ? 'var(--accent-emerald)' : 'var(--accent-crimson)'
                }`,
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Award size={16} color="var(--accent-gold)" />
                {selectedOption === q.answerIndex
                  ? streak >= 3
                    ? 'SIX! Cracking shot!'
                    : 'FOUR! Cleanly struck!'
                  : 'CLEAN BOWLED!'}
              </div>
              <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {q.explanation}
              </p>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                <button type="button" className="btn-primary" onClick={handleNext}>
                  {currentIdx + 1 >= QUIZ_QUESTIONS.length ? 'View Match Summary' : 'Next Delivery →'}
                </button>
                {q.playerId && (
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      const p = PLAYERS.find((pl) => pl.id === q.playerId);
                      if (p) onSelectPlayer(p);
                    }}
                  >
                    Inspect Player Dossier
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
