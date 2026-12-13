'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { trackComponentAccess } from '../utils/analytics';
import { GK_WORKBOOK_TOPICS, type WorkbookActivity, type WorkbookTopic } from '../utils/gkWorkbookData';
import './GKWorkbook.css';

/* ============ helpers: sound, speech, confetti ============ */
const STARS_KEY = 'gk-workbook-stars';
type Stars = Record<string, number>;
const loadStars = (): Stars => {
  try { return JSON.parse(localStorage.getItem(STARS_KEY) || '{}'); } catch { return {}; }
};
const starListeners = new Set<() => void>();
const saveStars = (v: Stars) => {
  try { localStorage.setItem(STARS_KEY, JSON.stringify(v)); } catch { /* ignore */ }
  starListeners.forEach((l) => l());
};
const subscribeStars = (l: () => void) => {
  starListeners.add(l);
  window.addEventListener('storage', l);
  return () => { starListeners.delete(l); window.removeEventListener('storage', l); };
};
const readStarsRaw = () => {
  try { return localStorage.getItem(STARS_KEY) || '{}'; } catch { return '{}'; }
};
const useStars = (): Stars => {
  const raw = useSyncExternalStore(subscribeStars, readStarsRaw, () => '{}');
  try { return JSON.parse(raw); } catch { return {}; }
};

let actx: AudioContext | null = null;
const tone = (freqs: number[], dur = 0.12, type: OscillatorType = 'sine') => {
  try {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    actx = actx || new Ctx();
    const ctx = actx;
    freqs.forEach((f, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.value = f;
      const t = ctx.currentTime + i * dur;
      g.gain.setValueAtTime(0.18, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur * 1.6);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + dur * 1.8);
    });
  } catch { /* audio unavailable */ }
};
const yay = () => tone([660, 880, 1100], 0.09);
const oops = () => tone([220, 180], 0.14, 'triangle');
const fanfare = () => tone([523, 659, 784, 1047, 784, 1047], 0.12);
const speak = (t: string) => {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t.replace(/____/g, 'blank'));
    u.rate = 0.9;
    speechSynthesis.speak(u);
  } catch { /* speech unavailable */ }
};
const CHEERS = ['Great job! 🎉', 'Super! ⭐', 'Well done! 👏', 'You got it! 🌟', 'Awesome! 🚀', 'Brilliant! 💯'];
const cheer = () => CHEERS[Math.floor(Math.random() * CHEERS.length)];

const burst = (x: number, y: number, n = 14) => {
  const em = ['⭐', '🎉', '✨', '🌟', '🎈', '💜'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('div');
    s.className = 'gkw-burst';
    s.textContent = em[i % em.length];
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    s.style.setProperty('--dx', Math.random() * 300 - 150 + 'px');
    s.style.setProperty('--dy', Math.random() * -260 - 40 + 'px');
    s.style.setProperty('--r', Math.random() * 360 + 'deg');
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 1300);
  }
};
const burstAt = (el: Element | null, n = 8) => {
  if (!el) return;
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, n);
};
const retrigger = (el: Element | null | undefined, cls: string) => {
  if (!el) return;
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth;
  el.classList.add(cls);
};

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const activitySize = (a: WorkbookActivity) =>
  a.type === 'mcq' ? a.qs.length : a.type === 'match' ? a.pairs.length : a.type === 'sort' ? a.items.length : a.sets.length;

/* ============ shared activity chrome ============ */
interface ActivityProps<T extends WorkbookActivity> {
  act: T;
  onPoint: () => void;
  onDone: () => void;
}

interface Feedback { text: string; ok: boolean }

const Footer = ({ fb, prog, ready, label = 'Next ➜', onNext }: {
  fb: Feedback | null; prog: string; ready: boolean; label?: string; onNext: () => void;
}) => (
  <>
    <div className="gkw-feedback" style={{ color: fb?.ok ? 'var(--gkw-ok)' : 'var(--gkw-bad)' }}>{fb?.text}</div>
    <div className="gkw-nav">
      <span className="gkw-pill">{prog}</span>
      <button className={`gkw-btn ${ready ? 'gkw-pop' : ''}`} disabled={!ready} onClick={onNext}>{label}</button>
    </div>
  </>
);

/* ============ drag engine (mouse + touch + tap) ============ */
const Chip = ({ id, label, selected, onTap, onDrop }: {
  id: string;
  label: string;
  selected: boolean;
  onTap: () => void;
  onDrop: (dropKey: string) => void;
}) => {
  const start = useRef<{ x: number; y: number } | null>(null);
  const moved = useRef(false);
  const hot = useRef<Element | null>(null);
  const [ghost, setGhost] = useState<{ x: number; y: number } | null>(null);

  const clearHot = () => { hot.current?.classList.remove('gkw-hot'); hot.current = null; };

  return (
    <>
      <div
        className={`gkw-chip ${selected ? 'gkw-sel' : ''} ${ghost ? 'gkw-lifted' : ''}`}
        data-chip={id}
        onPointerDown={(e) => {
          if (e.button > 0) return;
          start.current = { x: e.clientX, y: e.clientY };
          moved.current = false;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!start.current) return;
          if (!moved.current && Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) < 8) return;
          moved.current = true;
          setGhost({ x: e.clientX, y: e.clientY });
          const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-drop]') ?? null;
          if (t !== hot.current) {
            hot.current?.classList.remove('gkw-hot');
            hot.current = t;
            t?.classList.add('gkw-hot');
          }
        }}
        onPointerUp={() => {
          if (!start.current) return;
          start.current = null;
          if (moved.current) {
            const target = hot.current as HTMLElement | null;
            clearHot();
            setGhost(null);
            if (target?.dataset.drop) onDrop(target.dataset.drop);
          } else {
            onTap();
          }
        }}
        onPointerCancel={() => { start.current = null; clearHot(); setGhost(null); }}
      >
        {label}
      </div>
      {ghost && createPortal(
        <div className="gkw-chip gkw-ghost" style={{ left: ghost.x, top: ghost.y }}>{label}</div>,
        document.body,
      )}
    </>
  );
};

/* ============ MCQ ============ */
const MCQ = ({ act, onPoint, onDone }: ActivityProps<Extract<WorkbookActivity, { type: 'mcq' }>>) => {
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [fb, setFb] = useState<Feedback | null>(null);
  const q = act.qs[qi];
  const last = qi === act.qs.length - 1;

  const pick = (i: number, e: React.MouseEvent) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.a) { yay(); burst(e.clientX, e.clientY); onPoint(); setFb({ text: cheer(), ok: true }); }
    else { oops(); setFb({ text: `Oops! The answer is "${q.opts[q.a]}"`, ok: false }); }
  };

  return (
    <>
      {act.passage && (
        <details className="gkw-passage" open>
          <summary>📖 Read the story (tap to hide or show)</summary>
          {act.passage.map((para) => <p key={para}>{para}</p>)}
          <button className="gkw-say" onClick={() => speak(act.passage!.join(' '))}>🔊 Read to me</button>
        </details>
      )}
      <div className="gkw-qemoji">{q.e}</div>
      <div className="gkw-qtext">
        {q.q}{' '}
        <button className="gkw-say" title="Read aloud" onClick={() => speak(q.q + '. ' + q.opts.join(', or '))}>🔊</button>
      </div>
      <div className="gkw-opts">
        {q.opts.map((t, i) => {
          let cls = 'gkw-opt';
          if (picked !== null) {
            if (i === q.a) cls += ' gkw-ok';
            else if (i === picked) cls += ' gkw-bad gkw-shake';
            else cls += ' gkw-dim';
          }
          return <button key={`${qi}-${i}`} className={cls} disabled={picked !== null} onClick={(e) => pick(i, e)}>{t}</button>;
        })}
      </div>
      {picked !== null && q.why && <div className="gkw-why">💡 {q.why}</div>}
      <Footer
        fb={fb}
        prog={`Question ${qi + 1} of ${act.qs.length}`}
        ready={picked !== null}
        label={last ? 'Done ➜' : 'Next ➜'}
        onNext={() => {
          if (last) { onDone(); return; }
          setQi(qi + 1); setPicked(null); setFb(null);
        }}
      />
    </>
  );
};

/* ============ MATCH / SORT share a drop handler shape ============ */
const useDropGame = (root: RefObject<HTMLDivElement | null>, total: number, onPoint: () => void) => {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [selected, setSelected] = useState<string | null>(null);
  const [fb, setFb] = useState<Feedback | null>(null);
  const wrong = useRef(new Set<string>());

  const attempt = (chipId: string, dropKey: string, correct: boolean, finishMsg: string, wrongMsg: string) => {
    setSelected(null);
    const chipEl = root.current?.querySelector(`[data-chip="${chipId}"]`);
    const dropEl = root.current?.querySelector(`[data-drop="${dropKey}"]`);
    if (correct) {
      if (!wrong.current.has(chipId)) onPoint();
      yay(); burstAt(dropEl ?? null);
      const next = new Set(done).add(chipId);
      setDone(next);
      if (next.size === total) { setFb({ text: finishMsg, ok: true }); fanfare(); }
      else setFb({ text: cheer(), ok: true });
    } else {
      wrong.current.add(chipId);
      oops(); setFb({ text: wrongMsg, ok: false });
      retrigger(chipEl, 'gkw-shake'); retrigger(dropEl, 'gkw-shake');
    }
  };

  const tap = (chipId: string, label: string) => {
    if (selected === chipId) setSelected(null);
    else { setSelected(chipId); speak(label); }
  };

  return { done, selected, fb, attempt, tap, complete: done.size === total };
};

const Match = ({ act, onPoint, onDone }: ActivityProps<Extract<WorkbookActivity, { type: 'match' }>>) => {
  const [pool] = useState(() => shuffle(act.pairs.map((p, i) => ({ id: String(i), label: p[1] }))));
  const root = useRef<HTMLDivElement>(null);
  const g = useDropGame(root, act.pairs.length, onPoint);
  const drop = (chipId: string, slot: string) => {
    if (g.done.has(slot)) return;
    g.attempt(chipId, slot, chipId === slot, 'All matched! 🎉', 'Not quite — try again!');
  };

  return (
    <div ref={root}>
      <div className="gkw-match">
        {act.pairs.map(([left, right], i) => {
          const key = String(i);
          const isDone = g.done.has(key);
          return (
            <div className="gkw-row" key={key}>
              <div className="gkw-left"><span className="gkw-n">{i + 1}</span><span>{left}</span></div>
              <div
                className={`gkw-slot ${isDone ? 'gkw-done gkw-pop' : ''}`}
                data-drop={key}
                onClick={() => { if (g.selected) drop(g.selected, key); }}
              >
                {isDone ? right : 'drop here'}
              </div>
            </div>
          );
        })}
      </div>
      {!g.complete && (
        <div className="gkw-pool">
          {pool.filter((c) => !g.done.has(c.id)).map((c) => (
            <Chip key={c.id} id={c.id} label={c.label} selected={g.selected === c.id}
              onTap={() => g.tap(c.id, c.label)} onDrop={(k) => drop(c.id, k)} />
          ))}
        </div>
      )}
      <Footer fb={g.fb} prog={`${g.done.size} of ${act.pairs.length} matched`} ready={g.complete} onNext={onDone} />
    </div>
  );
};

const Sort = ({ act, onPoint, onDone }: ActivityProps<Extract<WorkbookActivity, { type: 'sort' }>>) => {
  const [pool] = useState(() => shuffle(act.items.map(([label, bucket], i) => ({ id: String(i), label, bucket }))));
  const root = useRef<HTMLDivElement>(null);
  const g = useDropGame(root, act.items.length, onPoint);
  const drop = (chipId: string, bucketKey: string) => {
    const item = act.items[Number(chipId)];
    g.attempt(chipId, bucketKey, String(item[1]) === bucketKey, 'All sorted! 🎉', 'Hmm, not that one — try another!');
  };

  return (
    <div ref={root}>
      <div className="gkw-buckets">
        {act.buckets.map((b, i) => {
          const key = String(i);
          return (
            <div className="gkw-bucket" key={key} data-drop={key} onClick={() => { if (g.selected) drop(g.selected, key); }}>
              <h3>{b}</h3>
              <div className="gkw-in">
                {pool.filter((c) => c.bucket === i && g.done.has(c.id)).map((c) => (
                  <span key={c.id} className="gkw-pop">{c.label}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {!g.complete && (
        <div className="gkw-pool">
          {pool.filter((c) => !g.done.has(c.id)).map((c) => (
            <Chip key={c.id} id={c.id} label={c.label} selected={g.selected === c.id}
              onTap={() => g.tap(c.id, c.label)} onDrop={(k) => drop(c.id, k)} />
          ))}
        </div>
      )}
      <Footer fb={g.fb} prog={`${g.done.size} of ${act.items.length} sorted`} ready={g.complete} onNext={onDone} />
    </div>
  );
};

/* ============ ABC order ============ */
const OrderSet = ({ set, index, tryAgain, onSolved, onFb }: {
  set: string[]; index: number; tryAgain: string; onSolved: (clean: boolean) => void; onFb: (f: Feedback) => void;
}) => {
  const [words] = useState(() => shuffle(set));
  const [n, setN] = useState(0);
  const mistake = useRef(false);
  return (
    <div className="gkw-oset">
      <div className="gkw-lbl">Set {index + 1}</div>
      <div className="gkw-owords">
        {words.map((word) => {
          const pos = set.indexOf(word);
          const ok = pos < n;
          return (
            <button
              key={word}
              className={`gkw-chip gkw-oword ${ok ? 'gkw-ook gkw-pop' : ''}`}
              onClick={(e) => {
                if (ok) return;
                if (word === set[n]) {
                  yay();
                  const next = n + 1;
                  setN(next);
                  if (next === set.length) onSolved(!mistake.current);
                } else {
                  mistake.current = true;
                  oops();
                  retrigger(e.currentTarget, 'gkw-shake');
                  onFb({ text: tryAgain, ok: false });
                }
              }}
            >
              {word}
              {ok && <span className="gkw-badge">{pos + 1}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const Order = ({ act, onPoint, onDone }: ActivityProps<Extract<WorkbookActivity, { type: 'order' }>>) => {
  const [solved, setSolved] = useState(0);
  const solvedRef = useRef(0);
  const [fb, setFb] = useState<Feedback | null>(null);
  const complete = solved === act.sets.length;
  return (
    <>
      {act.sets.map((set, si) => (
        <OrderSet key={si} set={set} index={si} tryAgain={act.tryAgain ?? 'Look at the first letters again!'} onFb={setFb} onSolved={(clean) => {
          if (clean) onPoint();
          solvedRef.current += 1;
          setSolved(solvedRef.current);
          if (solvedRef.current === act.sets.length) { setFb({ text: act.allDone ?? 'All in ABC order! 🎉', ok: true }); fanfare(); }
          else setFb({ text: cheer(), ok: true });
        }} />
      ))}
      <Footer fb={fb} prog={`${solved} of ${act.sets.length} done`} ready={complete} onNext={onDone} />
    </>
  );
};

/* ============ main ============ */
const KIND: Record<WorkbookActivity['type'], [string, string]> = {
  mcq: ['Choose', '#7c3aed'],
  match: ['Match', '#2563eb'],
  sort: ['Drag & Drop', '#db2777'],
  order: ['ABC Order', '#0d9488'],
};

type SessionAct = WorkbookActivity & { topic: WorkbookTopic };
interface Session { idx: number[]; acts: SessionAct[]; ai: number; score: number; total: number }

interface GKWorkbookProps {
  topics?: WorkbookTopic[];
  title?: string;
  trackName?: string;
  backHref?: string;
}

const GKWorkbook = ({ topics = GK_WORKBOOK_TOPICS, title = '🌟 My GK Quiz', trackName = 'GK Workbook', backHref = '/knowledge' }: GKWorkbookProps) => {
  const router = useRouter();
  const stars = useStars();
  const [session, setSession] = useState<Session | null>(null);
  const [finished, setFinished] = useState(false);
  const scoreRef = useRef<HTMLSpanElement>(null);

  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [session?.ai, finished]);

  const start = (idx: number[]) => {
    const acts = idx.flatMap((i) => topics[i].acts.map((a) => ({ ...a, topic: topics[i] })));
    trackComponentAccess(trackName, idx.length > 1 ? 'All topics' : topics[idx[0]].name);
    setSession({ idx, acts, ai: 0, score: 0, total: acts.reduce((t, a) => t + activitySize(a), 0) });
    setFinished(false);
  };

  const goHome = () => { setSession(null); setFinished(false); };

  const addPoint = () => {
    setSession((s) => (s ? { ...s, score: s.score + 1 } : s));
    retrigger(scoreRef.current?.parentElement, 'gkw-pop');
  };

  const nextAct = () => {
    if (!session) return;
    if (session.ai + 1 >= session.acts.length) {
      const pct = session.total ? session.score / session.total : 0;
      const st = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct > 0 ? 1 : 0;
      if (session.idx.length === 1) {
        const all = loadStars();
        const id = topics[session.idx[0]].id;
        all[id] = Math.max(all[id] || 0, st);
        saveStars(all);
      }
      setFinished(true);
      fanfare();
      setTimeout(() => burst(innerWidth / 2, innerHeight / 3, 30), 100);
    } else {
      setSession({ ...session, ai: session.ai + 1 });
    }
  };

  /* ---- home ---- */
  if (!session) {
    return (
      <div className="gkw">
        <div className="gkw-wrap">
          <header className="gkw-top">
            <button className="gkw-btn gkw-ghostbtn" onClick={() => router.push(backHref)}>← Back</button>
            <h1>{title}</h1>
          </header>
          <div className="gkw-hello">
            <div className="gkw-big">🧒</div>
            <div><b>Hello, quiz champ!</b><p>Pick a topic to play. Tap the answers, or drag and drop to match.</p></div>
          </div>
          <div className="gkw-grid">
            {topics.map((t, i) => {
              const st = stars[t.id] || 0;
              return (
                <button key={t.id} className="gkw-topic" style={{ background: t.color }} onClick={() => start([i])}>
                  <div className="gkw-stars">{st ? '⭐'.repeat(st) + '☆'.repeat(3 - st) : ''}</div>
                  <div className="gkw-em">{t.em}</div>
                  <div className="gkw-name">{t.name}</div>
                  <div className="gkw-sub">{t.sub}</div>
                </button>
              );
            })}
          </div>
          <div className="gkw-all">
            <button className="gkw-btn" onClick={() => start(topics.map((_, i) => i))}>🏆 Play ALL topics</button>
          </div>
        </div>
      </div>
    );
  }

  /* ---- results ---- */
  if (finished) {
    const pct = session.total ? session.score / session.total : 0;
    const st = pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : pct > 0 ? 1 : 0;
    const msg = st === 3 ? 'Superstar! 🏆' : st === 2 ? 'Great work! 👏' : 'Good try! Keep practising 💪';
    return (
      <div className="gkw">
        <div className="gkw-wrap">
          <div className="gkw-card gkw-result">
            <div className="gkw-bigicon">{st === 3 ? '🏆' : st === 2 ? '🥈' : '🌱'}</div>
            <div className="gkw-starrow">{'⭐'.repeat(st)}{'☆'.repeat(3 - st)}</div>
            <div className="gkw-score">{session.score} / {session.total}</div>
            <p className="gkw-msg">{msg}</p>
            <div className="gkw-nav" style={{ justifyContent: 'center' }}>
              <button className="gkw-btn gkw-ghostbtn" onClick={() => start(session.idx)}>🔁 Play again</button>
              <button className="gkw-btn" onClick={goHome}>🏠 Topics</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ---- activity ---- */
  const a = session.acts[session.ai];
  const kind = KIND[a.type];
  const kindLabel = ((a.type === 'mcq' || a.type === 'order') && a.kind) || kind[0];
  const pct = Math.round((session.ai / session.acts.length) * 100);
  const props = { onPoint: addPoint, onDone: nextAct };
  const key = `${session.ai}-${session.acts.length}`;

  return (
    <div className="gkw">
      <div className="gkw-wrap">
        <header className="gkw-top">
          <button className="gkw-btn gkw-ghostbtn" onClick={goHome} aria-label="Topics">🏠</button>
          <h1>{a.topic.em} {session.idx.length > 1 ? 'All topics' : a.topic.name}</h1>
          <span className="gkw-pill">⭐ <span ref={scoreRef}>{session.score}</span></span>
        </header>
        <div className="gkw-bar"><i style={{ width: `${pct}%` }} /></div>
        <div className="gkw-card">
          <span className="gkw-kind" style={{ background: kind[1] }}>{kindLabel}</span>
          <h2>{a.title}</h2>
          <p className="gkw-hint">{a.hint}</p>
          {a.type === 'mcq' && <MCQ key={key} act={a} {...props} />}
          {a.type === 'match' && <Match key={key} act={a} {...props} />}
          {a.type === 'sort' && <Sort key={key} act={a} {...props} />}
          {a.type === 'order' && <Order key={key} act={a} {...props} />}
        </div>
      </div>
    </div>
  );
};

export default GKWorkbook;
