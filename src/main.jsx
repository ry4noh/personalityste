import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, BatteryCharging, Check,
  Clock3, Compass, Heart, LockKeyhole, MessageCircle, School,
  Sparkles, Star, Target, Zap
} from 'lucide-react';
import './styles.css';

const questions = [
  { question: 'I am always prepared.', emoji: '🎒' },
  { question: 'I pay attention to details.', emoji: '🔎' },
  { question: 'I get chores done right away.', emoji: '✨' },
  { question: 'I follow a schedule.', emoji: '📅' },
  { question: 'I shirk my duties.', emoji: '🙈', reverse: true },
];

const responseOptions = [
  { label: 'Very much like me', short: 'Definitely', emoji: '🤩', value: 4 },
  { label: 'Mostly like me', short: 'Mostly', emoji: '🙂', value: 3 },
  { label: 'Somewhat like me', short: 'Sometimes', emoji: '😐', value: 2 },
  { label: 'Not really like me', short: 'Not really', emoji: '🤔', value: 1 },
  { label: 'Not like me at all', short: 'Not at all', emoji: '🙅', value: 0 },
];

const profiles = [
  {
    max: 6,
    name: 'The Spark Chaser',
    label: 'Spontaneous starter',
    copy: 'You move through energy and inspiration. When something clicks, you can fly — your next level is making momentum last.',
    color: '#ff7b61',
    soft: '#fff0eb',
    strengths: ['Creative under pressure', 'Quick to adapt'],
    growth: ['Create tiny starting rituals', 'Make progress visible'],
    icon: Zap,
    score: 34,
  },
  {
    max: 13,
    name: 'The Momentum Maker',
    label: 'Flexible achiever',
    copy: 'You balance structure with freedom. You get important things done, especially when the goal feels meaningful and clear.',
    color: '#6c5ce7',
    soft: '#eeebff',
    strengths: ['Flexible problem-solver', 'Reliable when it matters'],
    growth: ['Start before motivation arrives', 'Protect your focus time'],
    icon: BatteryCharging,
    score: 67,
  },
  {
    max: 20,
    name: 'The Steady Builder',
    label: 'Consistent finisher',
    copy: 'You trust the process. Plans, routines, and small wins help you turn big ideas into things that actually happen.',
    color: '#08a88a',
    soft: '#e5faf4',
    strengths: ['Consistent and dependable', 'Strong follow-through'],
    growth: ['Leave room for spontaneity', 'Rest without feeling guilty'],
    icon: Target,
    score: 91,
  },
];

const traits = [
  ['Openness', Compass],
  ['Social energy', MessageCircle],
  ['Agreeableness', Heart],
  ['Emotional style', Sparkles],
];

function Character({ profile, small = false }) {
  const Icon = profile?.icon || Star;
  const color = profile?.color || '#6c5ce7';
  return (
    <div className={`character ${small ? 'character-small' : ''}`} style={{ '--char': color }} aria-hidden="true">
      <motion.div className="orbit orbit-one" animate={{ rotate: 360 }} transition={{ duration: 12, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="orbit orbit-two" animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="char-body" animate={{ y: [0, -7, 0], rotate: [-1, 1, -1] }} transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}>
        <span className="char-shine" />
        <Icon size={small ? 26 : 42} strokeWidth={2.6} />
        <div className="face"><i /><i /></div>
      </motion.div>
      <span className="spark spark-a">✦</span><span className="spark spark-b">●</span><span className="spark spark-c">✦</span>
    </div>
  );
}

function Shell({ children, className = '' }) {
  return <main className={`app-shell ${className}`}><div className="noise" />{children}</main>;
}

function Landing({ onStart }) {
  return (
    <Shell className="landing">
      <header className="brand"><span className="brand-mark"><Sparkles size={17} /></span> spark</header>
      <section className="hero-content">
        <div className="pill"><span>✦</span> Discover how you’re wired</div>
        <Character small />
        <h1>Everyone has a unique <em>personality pattern.</em></h1>
        <p className="intro-lead">It shapes how you think, relate to people, handle emotions, and get things done.</p>
        <div className="intro-card">
          <div className="intro-icon"><Compass size={20} /></div>
          <div><b>Why am I doing this survey?</b><p>I’m exploring how different people naturally approach life. This quick survey reveals one part of your personality—your follow-through style—and gives us something meaningful to talk about.</p></div>
        </div>
        <p className="no-boxes"><Check size={14} /> No right answers. No labels or boxes. Just be yourself.</p>
      </section>
      <footer className="bottom-action">
        <button className="primary" onClick={onStart}>Discover my style <ArrowRight size={20} /></button>
        <div className="time-note"><Clock3 size={15} /> 5 quick taps · about 60 seconds</div>
      </footer>
    </Shell>
  );
}

function Quiz({ index, answers, onAnswer, onBack }) {
  const item = questions[index];
  return (
    <Shell className="quiz">
      <header className="quiz-header">
        <button className="icon-button" onClick={onBack} aria-label="Go back"><ArrowLeft size={22} /></button>
        <div className="progress-wrap">
          <div className="progress-copy"><span>Question {index + 1} of {questions.length}</span><b>{Math.round(((index + 1) / questions.length) * 100)}%</b></div>
          <div className="progress-track"><motion.div className="progress-fill" animate={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
        </div>
      </header>
      <motion.section className="question-card" key={index} initial={{ opacity: 0, x: 35 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -35 }}>
        <span className="question-emoji">{item.emoji}</span>
        <div className="eyebrow">How much does this sound like you?</div>
        <h2>{item.question}</h2>
        <div className="answers">
          {responseOptions.map(({ label, short, emoji, value }) => {
            const score = item.reverse ? 4 - value : value;
            return (
            <motion.button
              whileTap={{ scale: .985 }}
              className={`answer ${answers[index] === score ? 'selected' : ''}`}
              key={label}
              onClick={() => onAnswer(score)}
            >
              <span className="answer-emoji">{emoji}</span>
              <span><b>{short}</b><small>{label}</small></span>
              <span className="answer-tap"><Check size={17} /></span>
            </motion.button>
          )})}
        </div>
      </motion.section>
    </Shell>
  );
}

function Result({ profile, onInterested, onDecline, onRetake }) {
  const Icon = profile.icon;
  return (
    <Shell className="result scroll-screen">
      <header className="result-header"><span className="brand"><span className="brand-mark"><Sparkles size={17} /></span> spark</span><span className="result-badge">Your result</span></header>
      <section className="result-hero" style={{ '--accent': profile.color, '--soft': profile.soft }}>
        <div className="confetti">✦ <i>●</i> + <b>✦</b></div>
        <Character profile={profile} small />
        <div className="eyebrow">Your productivity style is</div>
        <h1>{profile.name}</h1>
        <div className="profile-label"><Icon size={15} /> {profile.label}</div>
        <p>{profile.copy}</p>
        <div className="score-row">
          <div className="score-ring" style={{ '--score': `${profile.score * 3.6}deg` }}><span><b>{profile.score}</b><small>/100</small></span></div>
          <div><b>Your follow-through style</b><span>How you handle plans, details & responsibilities</span></div>
        </div>
      </section>
      <section className="insights-grid">
        <article><div className="insight-title green"><Star size={17} /> Your strengths</div>{profile.strengths.map(x => <p key={x}><Check size={15} />{x}</p>)}</article>
        <article><div className="insight-title orange"><Zap size={17} /> Growth edges</div>{profile.growth.map(x => <p key={x}><ArrowRight size={15} />{x}</p>)}</article>
      </section>
      <section className="conversation-card">
        <div className="conversation-label"><MessageCircle size={16} /> Conversation guide</div>
        <h3>Pause here and talk about it.</h3>
        <p className="say-this"><span>Say</span> “This result shows your natural approach to getting things done. It isn’t a grade—and every style has strengths.”</p>
        <div className="prompt-list">
          <p><span>1</span> What part of this sounds most like you?</p>
          <p><span>2</span> Is there anything that doesn’t quite fit?</p>
          <p><span>3</span> Where does this show up most—in school, home, or friendships?</p>
        </div>
      </section>
      <section className="locked-card">
        <div className="locked-head"><span><LockKeyhole size={18} /></span><div><h3>This is only one part of you.</h3><p>Four more traits shape your full personality.</p></div></div>
        <div className="trait-list">{traits.map(([name, TraitIcon]) => <div key={name}><span><TraitIcon size={17} />{name}</span><LockKeyhole size={14} /></div>)}</div>
        <p className="profile-bridge">Together, these can reveal how you make decisions, relate to people, respond to stress, and find motivation.</p>
        <div className="interest-question">Would you like to explore the rest of your profile?</div>
        <button className="primary" onClick={onInterested}>Yes, I’m interested <ArrowRight size={20} /></button>
        <button className="decline-button" onClick={onDecline}>Not right now</button>
        <button className="text-button" onClick={onRetake}>Retake the quiz</button>
      </section>
    </Shell>
  );
}

function Contact({ profile, onBack, onSubmit }) {
  const [form, setForm] = useState({ name: '', contact: '', age: '', school: '', growth: '', conversation: '', consent: false });
  const [error, setError] = useState('');
  const update = (key, value) => setForm(f => ({ ...f, [key]: value }));
  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.age || !form.consent) return setError('Complete the highlighted fields to continue.');
    onSubmit(form);
  };
  return (
    <Shell className="contact scroll-screen">
      <header className="quiz-header contact-nav"><button className="icon-button" onClick={onBack} aria-label="Go back"><ArrowLeft size={22} /></button><span className="brand">spark</span><span className="step-chip">Final step</span></header>
      <section className="contact-intro">
        <Character profile={profile} small />
        <div><div className="eyebrow">Your full profile is next</div><h1>Where should we send it?</h1><p>Join the early access list. We’ll only message you about your personality profile.</p></div>
      </section>
      <form className="contact-form" onSubmit={submit} noValidate>
        <label>Your name <span>*</span><input value={form.name} onChange={e => update('name', e.target.value)} placeholder="What should we call you?" /></label>
        <label>Telegram or phone <span>*</span><div className="input-icon"><MessageCircle size={18} /><input value={form.contact} onChange={e => update('contact', e.target.value)} placeholder="@username or +65..." /></div></label>
        <label>Age range <span>*</span><div className="choice-row age-row">{['13–15','16–18','19–22','23+'].map(x => <button type="button" className={form.age === x ? 'active' : ''} onClick={() => update('age', x)} key={x}>{x}</button>)}</div></label>
        <label>School / organisation <small>optional</small><div className="input-icon"><School size={18} /><input value={form.school} onChange={e => update('school', e.target.value)} placeholder="e.g. NUS, TP, working" /></div></label>
        <fieldset><legend>Interested in personal growth? <small>optional</small></legend><div className="choice-row">{['Yes!','Maybe','Not now'].map(x => <button type="button" className={form.growth === x ? 'active' : ''} onClick={() => update('growth', x)} key={x}>{x}</button>)}</div></fieldset>
        <fieldset><legend>Open to conversations about purpose, faith or the Bible? <small>optional</small></legend><div className="choice-row">{['Yes','Curious','Prefer not'].map(x => <button type="button" className={form.conversation === x ? 'active' : ''} onClick={() => update('conversation', x)} key={x}>{x}</button>)}</div></fieldset>
        <label className="consent"><input type="checkbox" checked={form.consent} onChange={e => update('consent', e.target.checked)} /><span className="checkmark"><Check size={15} /></span><span>I agree to receive the full assessment link and occasional updates. I can opt out anytime. <b>*</b></span></label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary" type="submit">Save my spot <Sparkles size={19} /></button>
        <p className="privacy"><LockKeyhole size={13} /> Your details stay private. No spam, ever.</p>
      </form>
    </Shell>
  );
}

function Success({ profile, onHome }) {
  return (
    <Shell className="success">
      <section>
        <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 180 }} className="success-check"><Check size={42} /></motion.div>
        <div className="eyebrow">You’re on the list</div>
        <h1>Your full personality adventure is coming.</h1>
        <p>We’ll send the assessment link when the next experience is ready. Your <b>{profile.name}</b> result is saved on this device.</p>
        <div className="mini-result"><Character profile={profile} small /><div><span>Current style</span><b>{profile.name}</b></div></div>
      </section>
      <footer className="bottom-action"><button className="primary" onClick={onHome}>Back to start <ArrowRight size={20} /></button></footer>
    </Shell>
  );
}

function Goodbye({ profile, onHome, onChangeMind }) {
  return (
    <Shell className="success goodbye">
      <section>
        <Character profile={profile} small />
        <div className="eyebrow">All done</div>
        <h1>Thanks for giving it a go.</h1>
        <p>Your result is yours to keep. No details have been collected, and there’s no pressure to continue.</p>
        <div className="mini-result"><Character profile={profile} small /><div><span>Your follow-through style</span><b>{profile.name}</b></div></div>
      </section>
      <footer className="bottom-action goodbye-actions">
        <button className="primary" onClick={onChangeMind}>Actually, I’d like to know more <ArrowRight size={20} /></button>
        <button className="decline-button" onClick={onHome}>Finish</button>
      </footer>
    </Shell>
  );
}

function App() {
  const [screen, setScreen] = useState('landing');
  const [question, setQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const total = answers.reduce((sum, x) => sum + (x ?? 0), 0);
  const profileBase = profiles.find(p => total <= p.max) || profiles[2];
  const profile = { ...profileBase, score: Math.round((total / 20) * 100) };
  const reset = () => { setAnswers([]); setQuestion(0); setScreen('landing'); window.scrollTo(0, 0); };
  const answer = (score) => {
    const next = [...answers]; next[question] = score; setAnswers(next);
    setTimeout(() => { if (question === questions.length - 1) setScreen('result'); else setQuestion(q => q + 1); }, 170);
  };
  const back = () => { if (question === 0) setScreen('landing'); else setQuestion(q => q - 1); };
  const go = (next) => { setScreen(next); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const save = (form) => {
    localStorage.setItem('spark-prototype-result', JSON.stringify({ form, answers, style: profile.name, createdAt: new Date().toISOString() }));
    go('success');
  };
  return <AnimatePresence mode="wait">
    <motion.div key={`${screen}-${screen === 'quiz' ? question : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}>
      {screen === 'landing' && <Landing onStart={() => setScreen('quiz')} />}
      {screen === 'quiz' && <Quiz index={question} answers={answers} onAnswer={answer} onBack={back} />}
      {screen === 'result' && <Result profile={profile} onInterested={() => go('contact')} onDecline={() => go('goodbye')} onRetake={reset} />}
      {screen === 'contact' && <Contact profile={profile} onBack={() => go('result')} onSubmit={save} />}
      {screen === 'success' && <Success profile={profile} onHome={reset} />}
      {screen === 'goodbye' && <Goodbye profile={profile} onHome={reset} onChangeMind={() => go('contact')} />}
    </motion.div>
  </AnimatePresence>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
