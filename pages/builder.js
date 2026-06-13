import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { CVDocument } from '../components/CVTemplates'

const BLANK = {
  name: '', title: '', email: '', phone: '', location: '', linkedin: '', summary: '',
  experience: [{ id: 1, company: '', role: '', start: '', end: '', current: false, desc: '' }],
  education: [{ id: 1, school: '', degree: '', field: '', year: '' }],
  skills: ['', '', '', '']
}

const STEPS = ['Personal', 'Experience', 'Education', 'Skills', 'Download']
const GUMROAD_URL = 'https://gumroad.com' // Replace with your real Gumroad product URL

export default function Builder() {
  const [cv, setCV] = useState(BLANK)
  const [step, setStep] = useState(0)
  const [template, setTemplate] = useState('modern')

  const up = (f, v) => setCV(p => ({ ...p, [f]: v }))
  const upX = (id, f, v) => setCV(p => ({ ...p, experience: p.experience.map(e => e.id === id ? { ...e, [f]: v } : e) }))
  const addX = () => setCV(p => ({ ...p, experience: [...p.experience, { id: Date.now(), company: '', role: '', start: '', end: '', current: false, desc: '' }] }))
  const rmX = (id) => setCV(p => ({ ...p, experience: p.experience.filter(e => e.id !== id) }))
  const upD = (id, f, v) => setCV(p => ({ ...p, education: p.education.map(e => e.id === id ? { ...e, [f]: v } : e) }))
  const addD = () => setCV(p => ({ ...p, education: [...p.education, { id: Date.now(), school: '', degree: '', field: '', year: '' }] }))
  const rmD = (id) => setCV(p => ({ ...p, education: p.education.filter(e => e.id !== id) }))
  const upSk = (i, v) => { const s = [...cv.skills]; s[i] = v; setCV(p => ({ ...p, skills: s })) }
  const addSk = () => setCV(p => ({ ...p, skills: [...p.skills, ''] }))
  const rmSk = (i) => setCV(p => ({ ...p, skills: p.skills.filter((_, j) => j !== i) }))

  const inp = { width: '100%', padding: '10px 12px', border: '3px solid #000', borderRadius: 0, fontSize: '13px', fontWeight: 700, background: '#fff', outline: 'none', boxShadow: '3px 3px 0 #000', fontFamily: "'Arial Black', Arial, sans-serif", transition: 'all .1s' }
  const lbl = { display: 'block', fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '5px' }
  const focus = (e) => { e.target.style.boxShadow = '5px 5px 0 #0066FF'; e.target.style.transform = 'translate(-1px,-1px)' }
  const blur = (e) => { e.target.style.boxShadow = '3px 3px 0 #000'; e.target.style.transform = 'translate(0,0)' }

  const TPLS = [{ k: 'modern', n: 'MODERN', c: '#0066FF', tc: '#fff' }, { k: 'classic', n: 'CLASSIC', c: '#FFDD00', tc: '#000' }, { k: 'minimal', n: 'MINIMAL', c: '#FF3F9A', tc: '#fff' }]
  const STEP_COLORS = ['#FFDD00', '#0066FF', '#00E676', '#FF3F9A', '#000']
  const STEP_TC = ['#000', '#fff', '#000', '#fff', '#FFDD00']

  return (
    <>
      <Head><title>Build Your CV — CVpro</title></Head>

      <div style={{ fontFamily: "'Arial Black', Arial, sans-serif", minHeight: '100vh', background: '#F5F0E8' }}>

        {/* NAV */}
        <nav style={{ background: '#000', height: '62px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', gap: '8px', position: 'sticky', top: 0, zIndex: 100 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <div style={{ fontSize: '18px', fontWeight: 900, letterSpacing: '-0.5px', cursor: 'pointer', color: '#fff', flexShrink: 0 }}>
              ✦ CV<span style={{ background: '#FFDD00', color: '#000', padding: '0 4px' }}>PRO</span>
            </div>
          </Link>
          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {STEPS.map((s, i) => (
              <button key={i} onClick={() => setStep(i)}
                className={`step-pill ${step === i ? 'step-active' : i < step ? 'step-done' : 'step-inactive'}`}>
                {i < step ? '✓ ' : ''}{s}
              </button>
            ))}
          </div>
          <div style={{ fontSize: '12px', fontWeight: 900, color: '#FFDD00', flexShrink: 0 }}>{step + 1}/5</div>
        </nav>

        {/* MAIN SPLIT */}
        <div className="split" style={{ display: 'flex' }}>

          {/* FORM PANEL */}
          <div className="form-panel" style={{ width: '45%', background: '#fff', borderRight: '3px solid #000', padding: '22px', overflowY: 'auto', height: 'calc(100vh - 62px)' }}>

            {/* Step header */}
            <div style={{ background: STEP_COLORS[step], color: STEP_TC[step], border: '3px solid #000', padding: '14px 16px', marginBottom: '20px', boxShadow: '4px 4px 0 #000' }}>
              <div style={{ fontSize: '20px', fontWeight: 900, letterSpacing: '-0.5px' }}>
                {['PERSONAL INFO', 'WORK EXPERIENCE', 'EDUCATION', 'SKILLS', 'DOWNLOAD YOUR CV'][step]}
              </div>
              <div style={{ fontSize: '12px', fontWeight: 700, opacity: 0.75 }}>
                {['Start here — edit anytime', 'Most recent job first', 'Degrees and certifications', 'Technical tools, languages, soft skills', 'One payment. Keep forever.'][step]}
              </div>
            </div>

            {/* STEP 0 */}
            {step === 0 && <>
              {[['name','Full Name','Ahmed Ben Ali'],['title','Job Title','Software Engineer'],['email','Email','ahmed@email.com'],['phone','Phone','+216 xx xxx xxx'],['location','City, Country','Tunis, Tunisia'],['linkedin','LinkedIn (optional)','linkedin.com/in/ahmed']].map(([f, l, ph]) => (
                <div key={f} style={{ marginBottom: '14px' }}>
                  <label style={lbl}>{l}</label>
                  <input value={cv[f] || ''} onChange={e => up(f, e.target.value)} placeholder={ph} style={inp} onFocus={focus} onBlur={blur} />
                </div>
              ))}
              <div>
                <label style={lbl}>Professional Summary</label>
                <textarea value={cv.summary} onChange={e => up('summary', e.target.value)} placeholder="2–3 sentences about who you are and the value you bring..." rows={4} style={{ ...inp, resize: 'vertical' }} onFocus={focus} onBlur={blur} />
              </div>
            </>}

            {/* STEP 1 */}
            {step === 1 && <>
              {cv.experience.map((e, i) => (
                <div key={e.id} style={{ border: '3px solid #000', padding: '14px', marginBottom: '12px', background: '#FAFAFA', boxShadow: '3px 3px 0 #000' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                    <div style={{ background: '#FFDD00', border: '2px solid #000', padding: '3px 10px', fontSize: '11px', fontWeight: 900 }}>POSITION {i + 1}</div>
                    {cv.experience.length > 1 && <button onClick={() => rmX(e.id)} style={{ background: '#FF3F9A', color: '#fff', border: '2px solid #000', padding: '4px 10px', fontSize: '11px', fontWeight: 900, cursor: 'pointer', fontFamily: 'inherit' }}>✕ REMOVE</button>}
                  </div>
                  {[['company','Company','Acme Corp'],['role','Job Title','Software Developer']].map(([f, l, ph]) => (
                    <div key={f} style={{ marginBottom: '10px' }}>
                      <label style={lbl}>{l}</label>
                      <input value={e[f]} onChange={ev => upX(e.id, f, ev.target.value)} placeholder={ph} style={inp} onFocus={focus} onBlur={blur} />
                    </div>
                  ))}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                    <div><label style={lbl}>Start</label><input value={e.start} onChange={ev => upX(e.id, 'start', ev.target.value)} placeholder="Jan 2022" style={inp} onFocus={focus} onBlur={blur} /></div>
                    <div><label style={lbl}>End</label><input value={e.end} onChange={ev => upX(e.id, 'end', ev.target.value)} placeholder="Dec 2023" disabled={e.current} style={{ ...inp, opacity: e.current ? 0.4 : 1 }} onFocus={focus} onBlur={blur} /></div>
                  </div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 900, marginBottom: '10px', cursor: 'pointer', textTransform: 'uppercase' }}>
                    <input type="checkbox" checked={e.current} onChange={ev => upX(e.id, 'current', ev.target.checked)} style={{ width: '16px', height: '16px', accentColor: '#FFDD00', border: '2px solid #000', boxShadow: 'none' }} /> Currently here
                  </label>
                  <div>
                    <label style={lbl}>Description</label>
                    <textarea value={e.desc} onChange={ev => upX(e.id, 'desc', ev.target.value)} placeholder="Key responsibilities and achievements..." rows={3} style={{ ...inp, resize: 'vertical' }} onFocus={focus} onBlur={blur} />
                  </div>
                </div>
              ))}
              <button onClick={addX} style={{ width: '100%', padding: '12px', border: '3px dashed #000', background: '#fff', fontSize: '13px', fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'inherit' }}
                onMouseEnter={e => e.target.style.background = '#FFDD00'} onMouseLeave={e => e.target.style.background = '#fff'}>
                + ADD ANOTHER POSITION
              </button>
            </>}

            {/* STEP 2 */}
            {step === 2 && <>
              {cv.education.map((e, i) => (
                <div key={e.id} style={{ border: '3px solid #000', padding: '14px', marginBottom: '12px', background: '#FAFAFA', boxShadow: '3px 3px 0 #000' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', alignItems: 'center' }}>
                    <div style={{ background: '#00E676', border: '2px solid #000', padding: '3px 10px', fontSize: '11px', fontWeight: 900 }}>EDUCATION {i + 1}</div>
                    {cv.education.length > 1 && <button onClick={() => rmD(e.id)} style={{ background: '#FF3F9A', color: '#fff', border: '2px solid #000', padding: '4px 10px', fontSize: '11px', fontWeight: 900, cursor: 'pointer', fontFamily: 'inherit' }}>✕</button>}
                  </div>
                  {[['school','School / University','University of Tunis'],['degree','Degree',"Bachelor's / Master's / PhD"],['field','Field of Study','Computer Science'],['year','Graduation Year','2022']].map(([f, l, ph]) => (
                    <div key={f} style={{ marginBottom: '10px' }}>
                      <label style={lbl}>{l}</label>
                      <input value={e[f]} onChange={ev => upD(e.id, f, ev.target.value)} placeholder={ph} style={inp} onFocus={ev => { ev.target.style.boxShadow = '5px 5px 0 #00E676'; ev.target.style.transform = 'translate(-1px,-1px)' }} onBlur={blur} />
                    </div>
                  ))}
                </div>
              ))}
              <button onClick={addD} style={{ width: '100%', padding: '12px', border: '3px dashed #000', background: '#fff', fontSize: '13px', fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '1px', fontFamily: 'inherit' }}
                onMouseEnter={e => e.target.style.background = '#00E676'} onMouseLeave={e => e.target.style.background = '#fff'}>
                + ADD ANOTHER DEGREE
              </button>
            </>}

            {/* STEP 3 */}
            {step === 3 && <>
              {cv.skills.map((sk, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '10px', alignItems: 'center' }}>
                  <input value={sk} onChange={e => upSk(i, e.target.value)}
                    placeholder={['JavaScript', 'Project Management', 'Arabic', 'Photoshop'][i] || `Skill ${i + 1}`}
                    style={{ ...inp, flex: 1 }}
                    onFocus={ev => { ev.target.style.boxShadow = '5px 5px 0 #FF3F9A'; ev.target.style.transform = 'translate(-1px,-1px)' }} onBlur={blur} />
                  {cv.skills.length > 1 && (
                    <button onClick={() => rmSk(i)} style={{ background: '#fff', border: '3px solid #000', width: '40px', height: '40px', fontSize: '14px', cursor: 'pointer', fontWeight: 900, flexShrink: 0, fontFamily: 'inherit', boxShadow: '2px 2px 0 #000' }}
                      onMouseEnter={e => { e.target.style.background = '#FF3F9A'; e.target.style.color = '#fff' }} onMouseLeave={e => { e.target.style.background = '#fff'; e.target.style.color = '#000' }}>✕</button>
                  )}
                </div>
              ))}
              <button onClick={addSk} style={{ width: '100%', padding: '12px', border: '3px dashed #000', background: '#fff', fontSize: '13px', fontWeight: 900, cursor: 'pointer', textTransform: 'uppercase', marginBottom: '24px', fontFamily: 'inherit' }}
                onMouseEnter={e => { e.target.style.background = '#FF3F9A'; e.target.style.color = '#fff' }} onMouseLeave={e => { e.target.style.background = '#fff'; e.target.style.color = '#000' }}>
                + ADD SKILL
              </button>

              <div style={{ border: '3px solid #000', padding: '16px', background: '#fff', boxShadow: '4px 4px 0 #000' }}>
                <div style={{ fontWeight: 900, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '14px' }}>CHOOSE YOUR TEMPLATE</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px' }}>
                  {TPLS.map(t => (
                    <div key={t.k} onClick={() => setTemplate(t.k)}
                      style={{ border: '3px solid #000', cursor: 'pointer', boxShadow: template === t.k ? '5px 5px 0 #000' : '2px 2px 0 #000', transform: template === t.k ? 'translate(-2px,-2px)' : 'none', transition: 'all .1s', overflow: 'hidden' }}>
                      <div style={{ background: t.c, color: t.tc, padding: '8px 10px', fontWeight: 900, fontSize: '11px', borderBottom: '2px solid #000' }}>{t.n}</div>
                      <div style={{ padding: '8px 10px', background: template === t.k ? '#fffbe6' : '#fff', fontSize: '11px', fontWeight: 900 }}>
                        {template === t.k ? '✓ SELECTED' : 'CLICK TO USE'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>}

            {/* STEP 4 */}
            {step === 4 && <>
              <div style={{ border: '3px solid #000', padding: '20px', marginBottom: '16px', background: '#FFDD00', boxShadow: '5px 5px 0 #000', textAlign: 'center' }}>
                <div style={{ fontSize: '56px', fontWeight: 900, lineHeight: 1 }}>$7</div>
                <div style={{ fontSize: '13px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px', marginTop: '6px' }}>One-time · No subscription</div>
              </div>

              <div style={{ border: '3px solid #000', padding: '16px', marginBottom: '16px', background: '#fff', boxShadow: '3px 3px 0 #000' }}>
                <div style={{ fontWeight: 900, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>WHAT YOU GET:</div>
                {['Professional PDF, print-ready', 'ATS-friendly formatting', `Template: ${template.toUpperCase()}`, 'Instant download after payment', 'Keep it forever'].map((x, i) => (
                  <div key={i} style={{ display: 'flex', gap: '8px', fontSize: '13px', fontWeight: 700, marginBottom: '8px', alignItems: 'flex-start' }}>
                    <span style={{ background: '#00E676', border: '2px solid #000', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', flexShrink: 0 }}>✓</span> {x}
                  </div>
                ))}
              </div>

              <button className="btn btn-b" style={{ width: '100%', fontSize: '16px', padding: '16px', textAlign: 'center', display: 'block', fontFamily: 'inherit' }}
                onClick={() => window.open(GUMROAD_URL, '_blank')}>
                💳 PAY $7 — GET MY PDF
              </button>
              <p style={{ fontSize: '11px', fontWeight: 700, textAlign: 'center', marginTop: '10px', color: '#555', textTransform: 'uppercase', letterSpacing: '1px' }}>
                SECURE PAYMENT · INSTANT DOWNLOAD · GUMROAD
              </p>
            </>}

            {/* NAV */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', paddingTop: '16px', borderTop: '3px solid #eee' }}>
              {step > 0
                ? <button className="btn btn-w" onClick={() => setStep(s => s - 1)} style={{ fontSize: '13px', padding: '10px 18px', fontFamily: 'inherit' }}>← BACK</button>
                : <span />}
              {step < 4 && (
                <button className="btn btn-b" onClick={() => setStep(s => s + 1)} style={{ fontSize: '13px', padding: '10px 22px', fontFamily: 'inherit' }}>NEXT →</button>
              )}
            </div>
          </div>

          {/* PREVIEW PANEL */}
          <div className="preview-panel" style={{ flex: 1, background: '#F5F0E8', padding: '20px', overflowY: 'auto', height: 'calc(100vh - 62px)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ border: '3px solid #000', background: '#FFDD00', padding: '8px 16px', marginBottom: '16px', width: '100%', maxWidth: '600px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '4px 4px 0 #000' }}>
              <span style={{ fontWeight: 900, fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px' }}>LIVE PREVIEW</span>
              <span style={{ fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px', background: { modern: '#0066FF', classic: '#000', minimal: '#FF3F9A' }[template], color: template === 'classic' ? '#fff' : '#fff', padding: '3px 10px', border: '2px solid #000' }}>
                {template.toUpperCase()}
              </span>
            </div>
            <div style={{ width: '100%', maxWidth: '600px', border: '3px solid #000', boxShadow: '8px 8px 0 #000', background: '#fff', overflow: 'hidden' }}>
              <CVDocument cv={cv} template={template} scale={1} />
            </div>
            <div style={{ marginTop: '12px', fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px', color: '#888', textAlign: 'center' }}>
              UPDATES AS YOU TYPE ↑
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
