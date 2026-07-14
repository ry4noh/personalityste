import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft, ArrowRight, BatteryCharging, Check,
  CalendarDays, Clock3, Compass, GraduationCap, Heart, LockKeyhole, MessageCircle,
  Phone, UserRound,
  Star, Target, Zap
} from 'lucide-react';
import config from './config.json';
import { isSupabaseConfigured, supabase } from './supabase';
import './styles.css';

const iconMap = {
  ArrowLeft,
  ArrowRight,
  BatteryCharging,
  Check,
  CalendarDays,
  Clock3,
  Compass,
  GraduationCap,
  Heart,
  LockKeyhole,
  MessageCircle,
  Phone,
  Star,
  Target,
  UserRound,
  Zap,
};

const questions = config.questions;
const responseOptions = config.responseOptions;
const profiles = config.profiles.map(profile => ({ ...profile, icon: iconMap[profile.icon] || Star }));
const traits = config.traits.map(([name, iconName]) => [name, iconMap[iconName] || Star]);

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
      <span className="character-accent accent-a">✦</span><span className="character-accent accent-b">●</span><span className="character-accent accent-c">✦</span>
    </div>
  );
}

function Shell({ children, className = '' }) {
  return <main className={`app-shell ${className}`}><div className="noise" />{children}</main>;
}

function Landing({ onStart }) {
  return (
    <Shell className="landing">
      <section className="hero-content">
        <div className="pill"><span>✦</span> Discover how you’re wired</div>
        <Character small />
        <h1>Everyone has a unique <em>personality pattern.</em></h1>
        <p className="intro-lead">It shapes how you think, relate to people, handle emotions, and get things done.</p>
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
  const options = item.options || responseOptions;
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
        <div className="eyebrow">{item.category || 'How much does this sound like you?'}</div>
        <h2>{item.question}</h2>
        <div className="answers">
          {options.map(({ label, short, emoji, value }) => {
            const score = item.scored === false ? 0 : item.reverse ? 4 - value : value;
            return (
            <motion.button
              whileTap={{ scale: .985 }}
              className={`answer ${answers[index]?.selection === value ? 'selected' : ''}`}
              key={label}
              onClick={() => onAnswer(value, score)}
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
      <header className="result-header"><span className="result-badge">Your result</span></header>
      <section className="result-hero" style={{ '--accent': profile.color, '--soft': profile.soft }}>
        <div className="confetti">✦ <i>●</i> + <b>✦</b></div>
        <Character profile={profile} small />
        <div className="eyebrow">Your productivity style is</div>
        <h1>{profile.name}</h1>
        <div className="profile-label"><Icon size={15} /> {profile.label}</div>
        <p>{profile.copy}</p>
      </section>
      <section className="insights-grid">
        <article><div className="insight-title green"><Star size={17} /> Your strengths</div>{profile.strengths.map(x => <p key={x}><Check size={15} />{x}</p>)}</article>
        <article><div className="insight-title orange"><Zap size={17} /> Growth edges</div>{profile.growth.map(x => <p key={x}><ArrowRight size={15} />{x}</p>)}</article>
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

function Details({ profile, onBack, onSubmit }) {
  const [form, setForm] = useState({ name: '', age: '', education: '', relationship: '', religion: '', phone: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const update = (key, value) => { setForm(current => ({ ...current, [key]: value })); setError(''); };
  const submit = async (event) => {
    event.preventDefault();
    if (Object.values(form).some(value => !String(value).trim())) {
      setError('Please complete all six fields.');
      return;
    }
    setSaving(true);
    try {
      await onSubmit(form);
    } catch (submitError) {
      setError(submitError.message || 'Unable to save right now. Please try again.');
      setSaving(false);
    }
  };
  return (
    <Shell className="details scroll-screen">
      <header className="details-nav"><button className="icon-button" onClick={onBack} aria-label="Go back"><ArrowLeft size={22} /></button><span className="result-badge">Interested to continue</span></header>
      <section className="details-intro">
        <Character profile={profile} small />
        <div><div className="eyebrow">Let’s keep in touch</div><h1>Tell me a little about yourself.</h1><p>These details will help me follow up with the next part of the personality experience.</p></div>
      </section>
      <form className="details-form" onSubmit={submit}>
        <label><span>Name</span><div className="field"><UserRound size={18} /><input value={form.name} onChange={e => update('name', e.target.value)} placeholder="Your name" autoComplete="name" /></div></label>
        <label><span>Age</span><div className="field"><CalendarDays size={18} /><input type="number" min="13" max="100" value={form.age} onChange={e => update('age', e.target.value)} placeholder="Your age" inputMode="numeric" /></div></label>
        <label><span>Education</span><div className="field"><GraduationCap size={18} /><select value={form.education} onChange={e => update('education', e.target.value)}><option value="">Select one</option><option>Secondary school</option><option>Junior college / MI</option><option>ITE</option><option>Polytechnic</option><option>University</option><option>Working</option><option>Other</option></select></div></label>
        <label><span>Relationship status</span><div className="field"><Heart size={18} /><select value={form.relationship} onChange={e => update('relationship', e.target.value)}><option value="">Select one</option><option>Single</option><option>Dating</option><option>In a relationship</option><option>Married</option><option>It’s complicated</option><option>Prefer not to say</option></select></div></label>
        <label><span>Religion</span><div className="field"><Compass size={18} /><select value={form.religion} onChange={e => update('religion', e.target.value)}><option value="">Select one</option><option>Christianity</option><option>Buddhism</option><option>Islam</option><option>Hinduism</option><option>Taoism / Chinese traditional beliefs</option><option>Another faith</option><option>No religion</option><option>Prefer not to say</option></select></div></label>
        <label><span>Phone number</span><div className="field"><Phone size={18} /><input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="e.g. 9123 4567" autoComplete="tel" inputMode="tel" /></div></label>
        <p className="contact-note"><LockKeyhole size={14} /> By submitting, you agree to be contacted about the follow-up personality experience.</p>
        {error && <p className="form-error">{error}</p>}
        <button className="primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save details'} {!saving && <Check size={20} />}</button>
      </form>
    </Shell>
  );
}

function Saved({ profile, onHome }) {
  return (
    <Shell className="success">
      <section>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} className="saved-check"><Check size={38} /></motion.div>
        <div className="eyebrow">Details saved</div>
        <h1>Thanks for your interest!</h1>
        <p>Your details have been noted for a personal follow-up about the full personality experience.</p>
        <div className="mini-result"><Character profile={profile} small /><div><span>Your follow-through style</span><b>{profile.name}</b></div></div>
      </section>
      <footer className="bottom-action"><button className="primary" onClick={onHome}>Finish <Check size={20} /></button></footer>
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
        <button className="primary" onClick={onChangeMind}>Back to my result <ArrowRight size={20} /></button>
        <button className="decline-button" onClick={onHome}>Finish</button>
      </footer>
    </Shell>
  );
}

function App() {
  const [screen, setScreen] = useState('landing');
  const [question, setQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const total = answers.reduce((sum, answerItem) => sum + (answerItem?.score ?? 0), 0);
  const profileBase = profiles.find(p => total <= p.max) || profiles[2];
  const profile = profileBase;
  const reset = () => { setAnswers([]); setQuestion(0); setScreen('landing'); window.scrollTo(0, 0); };
  const answer = (selection, score) => {
    const next = [...answers]; next[question] = { selection, score }; setAnswers(next);
    setTimeout(() => { if (question === questions.length - 1) setScreen('result'); else setQuestion(q => q + 1); }, 170);
  };
  const back = () => { if (question === 0) setScreen('landing'); else setQuestion(q => q - 1); };
  const go = (next) => { setScreen(next); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const saveDetails = async (form) => {
    if (!isSupabaseConfigured) throw new Error('Supabase is not configured yet. Add the project details to your .env file.');
    const { error } = await supabase.from('survey_leads').insert({
      name: form.name.trim(),
      age: Number(form.age),
      education: form.education,
      relationship_status: form.relationship,
      religion: form.religion,
      phone: form.phone.trim(),
      productivity_style: profile.name,
      assessment_score: total,
      contact_consent: true,
    });
    if (error) throw new Error('Unable to save right now. Please check the connection and try again.');
    go('saved');
  };
  return <AnimatePresence mode="wait">
    <motion.div key={`${screen}-${screen === 'quiz' ? question : ''}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .2 }}>
      {screen === 'landing' && <Landing onStart={() => setScreen('quiz')} />}
      {screen === 'quiz' && <Quiz index={question} answers={answers} onAnswer={answer} onBack={back} />}
      {screen === 'result' && <Result profile={profile} onInterested={() => go('details')} onDecline={() => go('goodbye')} onRetake={reset} />}
      {screen === 'details' && <Details profile={profile} onBack={() => go('result')} onSubmit={saveDetails} />}
      {screen === 'saved' && <Saved profile={profile} onHome={reset} />}
      {screen === 'goodbye' && <Goodbye profile={profile} onHome={reset} onChangeMind={() => go('result')} />}
    </motion.div>
  </AnimatePresence>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
