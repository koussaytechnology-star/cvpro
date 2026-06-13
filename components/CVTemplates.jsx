// components/CVTemplates.jsx
// Three professional CV templates: Modern, Classic, Minimal

export function CVDocument({ cv, template, scale = 1 }) {
  const { experience = [], education = [], skills = [] } = cv
  const goodSkills = skills.filter(s => s && s.trim())
  const hasExp = experience.some(e => e.company || e.role)
  const hasEdu = education.some(e => e.school || e.degree)
  const f = scale

  if (template === 'classic') {
    return (
      <div style={{
        fontFamily: "'Times New Roman', Georgia, serif",
        color: '#111', background: '#fff',
        padding: `${f * 36}px`, fontSize: `${f * 13}px`, lineHeight: 1.65,
        width: '100%', minHeight: `${f * 780}px`
      }}>
        <div style={{ textAlign: 'center', borderBottom: `${f * 2}px solid #111`, paddingBottom: `${f * 14}px`, marginBottom: `${f * 20}px` }}>
          <h1 style={{ margin: 0, fontSize: `${f * 26}px`, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '2px' }}>
            {cv.name || 'Your Name'}
          </h1>
          {cv.title && <p style={{ margin: `${f * 5}px 0 0`, color: '#444', fontSize: `${f * 13}px` }}>{cv.title}</p>}
          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: `${f * 14}px`, marginTop: `${f * 9}px`, fontSize: `${f * 11}px`, color: '#555' }}>
            {cv.email && <span>{cv.email}</span>}
            {cv.phone && <span>| {cv.phone}</span>}
            {cv.location && <span>| {cv.location}</span>}
            {cv.linkedin && <span>| {cv.linkedin}</span>}
          </div>
        </div>

        {cv.summary && (
          <Section title="Professional Summary" f={f} style={{ borderBottom: `${f * 1}px solid #ccc` }}>
            <p style={{ margin: 0 }}>{cv.summary}</p>
          </Section>
        )}

        {hasExp && (
          <Section title="Work Experience" f={f} style={{ borderBottom: `${f * 1}px solid #ccc` }}>
            {experience.map(e => (e.company || e.role) && (
              <div key={e.id} style={{ marginBottom: `${f * 14}px` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <strong>{e.role}</strong>
                  <em style={{ color: '#555' }}>{e.start}{e.start && (e.end || e.current) ? ' – ' : ''}{e.current ? 'Present' : e.end}</em>
                </div>
                <div style={{ fontStyle: 'italic', color: '#444' }}>{e.company}</div>
                {e.desc && <p style={{ margin: `${f * 4}px 0 0` }}>{e.desc}</p>}
              </div>
            ))}
          </Section>
        )}

        {hasEdu && (
          <Section title="Education" f={f} style={{ borderBottom: `${f * 1}px solid #ccc` }}>
            {education.map(e => (e.school || e.degree) && (
              <div key={e.id} style={{ marginBottom: `${f * 10}px` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong>{e.degree}{e.field ? ` in ${e.field}` : ''}</strong>
                  <span>{e.year}</span>
                </div>
                <div style={{ fontStyle: 'italic', color: '#444' }}>{e.school}</div>
              </div>
            ))}
          </Section>
        )}

        {goodSkills.length > 0 && (
          <Section title="Skills" f={f} style={{ borderBottom: `${f * 1}px solid #ccc` }}>
            <p style={{ margin: 0 }}>{goodSkills.join(' · ')}</p>
          </Section>
        )}
      </div>
    )
  }

  if (template === 'minimal') {
    return (
      <div style={{
        fontFamily: "'Helvetica Neue', Arial, sans-serif",
        color: '#111', background: '#fff',
        padding: `${f * 36}px`, fontSize: `${f * 13}px`, lineHeight: 1.65,
        width: '100%', minHeight: `${f * 780}px`
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: `${f * 8}px`, flexWrap: 'wrap', gap: `${f * 8}px` }}>
          <div>
            <h1 style={{ margin: 0, fontSize: `${f * 26}px`, fontWeight: 300, letterSpacing: '-0.5px' }}>{cv.name || 'Your Name'}</h1>
            {cv.title && <p style={{ margin: `${f * 3}px 0 0`, color: '#666' }}>{cv.title}</p>}
          </div>
          <div style={{ textAlign: 'right', fontSize: `${f * 11}px`, color: '#888', lineHeight: 1.7 }}>
            {cv.email && <div>{cv.email}</div>}
            {cv.phone && <div>{cv.phone}</div>}
            {cv.location && <div>{cv.location}</div>}
            {cv.linkedin && <div>{cv.linkedin}</div>}
          </div>
        </div>
        <div style={{ height: `${f * 1}px`, background: '#111', marginBottom: `${f * 22}px` }} />

        {cv.summary && <p style={{ color: '#444', marginBottom: `${f * 22}px` }}>{cv.summary}</p>}

        {hasExp && (
          <div style={{ marginBottom: `${f * 22}px` }}>
            <div style={{ fontSize: `${f * 9}px`, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#888', marginBottom: `${f * 12}px` }}>Experience</div>
            {experience.map(e => (e.company || e.role) && (
              <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: `${f * 10}px`, marginBottom: `${f * 14}px` }}>
                <div style={{ fontSize: `${f * 11}px`, color: '#888', lineHeight: 1.7 }}>
                  <div>{e.start}{e.current ? ' – Present' : e.end ? ` – ${e.end}` : ''}</div>
                  <div style={{ color: '#555', fontWeight: 500 }}>{e.company}</div>
                </div>
                <div>
                  <strong style={{ fontWeight: 500 }}>{e.role}</strong>
                  {e.desc && <p style={{ color: '#555', marginTop: `${f * 3}px` }}>{e.desc}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {hasEdu && (
          <div style={{ marginBottom: `${f * 22}px` }}>
            <div style={{ fontSize: `${f * 9}px`, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#888', marginBottom: `${f * 12}px` }}>Education</div>
            {education.map(e => (e.school || e.degree) && (
              <div key={e.id} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: `${f * 10}px`, marginBottom: `${f * 10}px` }}>
                <div style={{ fontSize: `${f * 11}px`, color: '#888' }}>{e.year}</div>
                <div>
                  <strong style={{ fontWeight: 500 }}>{e.degree}{e.field ? ` in ${e.field}` : ''}</strong>
                  <div style={{ color: '#666' }}>{e.school}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {goodSkills.length > 0 && (
          <div>
            <div style={{ fontSize: `${f * 9}px`, letterSpacing: '2.5px', textTransform: 'uppercase', color: '#888', marginBottom: `${f * 12}px` }}>Skills</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: `${f * 6}px` }}>
              {goodSkills.map((sk, i) => (
                <span key={i} style={{ fontSize: `${f * 11}px`, color: '#555', background: '#f5f5f5', padding: `${f * 3}px ${f * 12}px`, borderRadius: '2px' }}>{sk}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    )
  }

  // Default: Modern (Blue)
  return (
    <div style={{
      fontFamily: "Georgia, 'Times New Roman', serif",
      color: '#1a1a2e', background: '#fff',
      padding: `${f * 36}px`, fontSize: `${f * 13}px`, lineHeight: 1.6,
      width: '100%', minHeight: `${f * 780}px`
    }}>
      <div style={{ borderBottom: `${f * 3}px solid #2563eb`, paddingBottom: `${f * 14}px`, marginBottom: `${f * 20}px` }}>
        <h1 style={{ margin: 0, fontSize: `${f * 28}px`, fontWeight: 700, color: '#1e40af', letterSpacing: '-0.5px' }}>
          {cv.name || 'Your Name'}
        </h1>
        {cv.title && <p style={{ margin: `${f * 4}px 0 0`, fontSize: `${f * 14}px`, color: '#3b82f6', fontWeight: 500 }}>{cv.title}</p>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: `${f * 16}px`, marginTop: `${f * 8}px`, fontSize: `${f * 11}px`, color: '#64748b' }}>
          {cv.email && <span>✉ {cv.email}</span>}
          {cv.phone && <span>📞 {cv.phone}</span>}
          {cv.location && <span>📍 {cv.location}</span>}
          {cv.linkedin && <span>🔗 {cv.linkedin}</span>}
        </div>
      </div>

      {cv.summary && (
        <div style={{ marginBottom: `${f * 20}px` }}>
          <ModernSectionTitle title="Summary" f={f} />
          <p style={{ margin: 0, color: '#374151' }}>{cv.summary}</p>
        </div>
      )}

      {hasExp && (
        <div style={{ marginBottom: `${f * 20}px` }}>
          <ModernSectionTitle title="Experience" f={f} />
          {experience.map(e => (e.company || e.role) && (
            <div key={e.id} style={{ marginBottom: `${f * 14}px` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <strong style={{ color: '#1e293b' }}>{e.role}</strong>
                <span style={{ color: '#64748b', fontSize: `${f * 11}px` }}>{e.start}{e.start && (e.end || e.current) ? ' – ' : ''}{e.current ? 'Present' : e.end}</span>
              </div>
              <div style={{ color: '#3b82f6', fontSize: `${f * 12}px`, margin: `${f * 2}px 0` }}>{e.company}</div>
              {e.desc && <p style={{ margin: `${f * 3}px 0 0`, color: '#475569' }}>{e.desc}</p>}
            </div>
          ))}
        </div>
      )}

      {hasEdu && (
        <div style={{ marginBottom: `${f * 20}px` }}>
          <ModernSectionTitle title="Education" f={f} />
          {education.map(e => (e.school || e.degree) && (
            <div key={e.id} style={{ marginBottom: `${f * 12}px` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <strong style={{ color: '#1e293b' }}>{e.degree}{e.field ? ` in ${e.field}` : ''}</strong>
                <span style={{ color: '#64748b', fontSize: `${f * 11}px` }}>{e.year}</span>
              </div>
              <div style={{ color: '#3b82f6', fontSize: `${f * 12}px` }}>{e.school}</div>
            </div>
          ))}
        </div>
      )}

      {goodSkills.length > 0 && (
        <div>
          <ModernSectionTitle title="Skills" f={f} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: `${f * 7}px` }}>
            {goodSkills.map((sk, i) => (
              <span key={i} style={{
                background: '#eff6ff', color: '#1e40af',
                border: `${f * 1}px solid #bfdbfe`,
                padding: `${f * 3}px ${f * 12}px`,
                borderRadius: '20px', fontSize: `${f * 11}px`
              }}>{sk}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ModernSectionTitle({ title, f }) {
  return (
    <div style={{
      fontSize: `${f * 10}px`, textTransform: 'uppercase', letterSpacing: '1.5px',
      color: '#1e40af', fontWeight: 600, marginBottom: `${f * 8}px`,
      borderBottom: `${f * 1}px solid #e2e8f0`, paddingBottom: `${f * 5}px`
    }}>{title}</div>
  )
}

function Section({ title, children, f }) {
  return (
    <div style={{ marginBottom: `${f * 16}px` }}>
      <div style={{
        fontSize: `${f * 10}px`, textTransform: 'uppercase',
        letterSpacing: '2px', borderBottom: `${f * 1}px solid #ccc`,
        paddingBottom: `${f * 3}px`, marginBottom: `${f * 8}px`, fontWeight: 700
      }}>{title}</div>
      {children}
    </div>
  )
}
