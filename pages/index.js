import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Head>
        <title>CVpro — Professional CV Builder | Pay Only $7 to Download</title>
        <meta name="description" content="Build a professional CV free. 3 stunning templates. Pay $7 once to download. No subscription." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div style={{ fontFamily: "'Arial Black', Arial, sans-serif", background: '#F5F0E8', minHeight: '100vh' }}>

        {/* TICKER */}
        <div className="ticker">
          <span className="ticker-inner">
            {Array(6).fill('✦ BUILD YOUR CV ✦ GET HIRED ✦ ONLY $7 TO DOWNLOAD ✦ 3 TEMPLATES ✦ BUILT IN 5 MINUTES ✦ NO SUBSCRIPTION EVER ✦ ').join('')}
          </span>
        </div>

        {/* NAV */}
        <nav style={{ background: '#fff', borderBottom: '3px solid #000', padding: '0 28px', height: '62px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ fontSize: '22px', fontWeight: 900, letterSpacing: '-1px' }}>
            ✦ CV<span style={{ background: '#FFDD00', padding: '0 4px' }}>PRO</span>
          </div>
          <Link href="/builder">
            <button className="btn btn-b" style={{ fontSize: '13px', padding: '10px 20px' }}>BUILD MY CV →</button>
          </Link>
        </nav>

        {/* HERO */}
        <div style={{ padding: '60px 28px 40px', maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'inline-block', background: '#FF3F9A', color: '#fff', border: '3px solid #000', padding: '4px 14px', fontSize: '12px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '20px' }}>
                Free to build
              </div>
              <h1 style={{ fontSize: 'clamp(38px,6vw,72px)', fontWeight: 900, lineHeight: 1.05, marginBottom: '20px', letterSpacing: '-2px' }}>
                GET HIRED<br />WITH A<br />
                <span style={{ background: '#FFDD00', padding: '0 8px', display: 'inline-block', border: '3px solid #000', boxShadow: '5px 5px 0 #000' }}>
                  KILLER CV
                </span>
              </h1>
              <p style={{ fontSize: '16px', fontWeight: 700, lineHeight: 1.6, marginBottom: '28px', color: '#333', maxWidth: '420px' }}>
                Build your professional CV for free. Pay just{' '}
                <strong style={{ background: '#00E676', padding: '0 4px' }}>$7</strong>{' '}
                when you want to download. No subscription. Ever.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link href="/builder">
                  <button className="btn btn-y" style={{ fontSize: '16px', padding: '14px 28px' }}>🚀 START FOR FREE</button>
                </Link>
              </div>
              <div style={{ marginTop: '20px', display: 'flex', gap: '18px', fontSize: '13px', fontWeight: 700, flexWrap: 'wrap' }}>
                <span>✓ FREE to build</span>
                <span>✓ 3 Templates</span>
                <span>✓ Instant PDF</span>
              </div>
            </div>

            <div style={{ border: '3px solid #000', boxShadow: '8px 8px 0 #000', background: '#fff', overflow: 'hidden' }}>
              <div style={{ background: '#FFDD00', borderBottom: '3px solid #000', padding: '8px 14px', fontSize: '12px', fontWeight: 900, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>CV PREVIEW — MODERN TEMPLATE</span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {['#FF3F3F', '#FFDD00', '#00E676'].map((c, i) => (
                    <div key={i} style={{ width: '10px', height: '10px', borderRadius: '50%', background: c, border: '2px solid #000' }} />
                  ))}
                </div>
              </div>
              <div style={{ padding: '24px', fontFamily: 'Arial, sans-serif', fontSize: '12px', lineHeight: 1.5 }}>
                <div style={{ borderLeft: '4px solid #0066FF', paddingLeft: '12px', marginBottom: '16px' }}>
                  <div style={{ fontSize: '20px', fontWeight: 900, color: '#0066FF' }}>Ahmed Ben Ali</div>
                  <div style={{ fontWeight: 700, color: '#555', marginTop: '2px' }}>Software Engineer</div>
                  <div style={{ fontSize: '10px', color: '#888', marginTop: '6px' }}>✉ ahmed@email.com · ☎ +216 xx xxx · ⊙ Tunis</div>
                </div>
                <div style={{ background: '#0066FF', color: '#fff', padding: '4px 10px', fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px', display: 'inline-block' }}>Experience</div>
                <div style={{ paddingLeft: '10px', borderLeft: '2px solid #ddd', marginBottom: '12px' }}>
                  <div style={{ fontWeight: 700 }}>Frontend Developer</div>
                  <div style={{ color: '#0066FF', fontSize: '11px', fontWeight: 700 }}>Koussay Technology · 2022 – Present</div>
                  <div style={{ color: '#555', fontSize: '11px', marginTop: '2px' }}>Built React dashboards for 10k+ users. Reduced load time by 40%.</div>
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px' }}>
                  {['React', 'JavaScript', 'Python', 'Node.js', 'Git'].map((sk, i) => (
                    <span key={i} style={{ background: '#0066FF', color: '#fff', padding: '2px 8px', fontSize: '10px', fontWeight: 700 }}>{sk}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div style={{ padding: '60px 28px', background: '#fff', borderTop: '3px solid #000', borderBottom: '3px solid #000' }}>
          <h2 style={{ fontSize: 'clamp(24px,4vw,48px)', fontWeight: 900, textAlign: 'center', marginBottom: '40px', letterSpacing: '-1px' }}>
            HOW IT <span style={{ background: '#FFDD00', padding: '0 8px' }}>WORKS</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', maxWidth: '900px', margin: '0 auto' }}>
            {[
              { n: '01', icon: '✍️', t: 'FILL YOUR INFO', d: 'Name, job, experience, education, skills. Takes 5 minutes.', c: '#FFDD00' },
              { n: '02', icon: '👁️', t: 'SEE IT LIVE', d: 'Watch your CV build in real-time. Switch templates instantly.', c: '#00E676' },
              { n: '03', icon: '💳', t: 'PAY & DOWNLOAD', d: 'One-time $7 via Gumroad. Instantly get your professional PDF.', c: '#FF3F9A' },
            ].map((x, i) => (
              <div key={i} style={{ border: '3px solid #000', padding: '24px', boxShadow: '5px 5px 0 #000', background: x.c }}>
                <div style={{ fontSize: '11px', fontWeight: 900, opacity: 0.5, marginBottom: '10px' }}>{x.n}</div>
                <div style={{ fontSize: '36px', marginBottom: '12px' }}>{x.icon}</div>
                <div style={{ fontWeight: 900, fontSize: '15px', marginBottom: '8px' }}>{x.t}</div>
                <div style={{ fontSize: '13px', fontWeight: 700, lineHeight: 1.5 }}>{x.d}</div>
              </div>
            ))}
          </div>
        </div>

        {/* TEMPLATES */}
        <div style={{ padding: '60px 28px' }}>
          <h2 style={{ fontSize: 'clamp(24px,4vw,48px)', fontWeight: 900, textAlign: 'center', marginBottom: '40px', letterSpacing: '-1px' }}>
            3 <span style={{ background: '#0066FF', color: '#fff', padding: '0 8px' }}>PROFESSIONAL</span> TEMPLATES
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', maxWidth: '900px', margin: '0 auto' }}>
            {[
              { n: 'MODERN', c: '#0066FF', tc: '#fff', desc: 'Bold blue headers. Badge-style skills. Stands out instantly.' },
              { n: 'CLASSIC', c: '#FFDD00', tc: '#000', desc: 'Timeless serif. Perfect for law, finance, and academia.' },
              { n: 'MINIMAL', c: '#FF3F9A', tc: '#fff', desc: 'Ultra-clean two-column. Swiss design school style.' },
            ].map((t, i) => (
              <Link key={i} href="/builder">
                <div style={{ border: '3px solid #000', cursor: 'pointer', boxShadow: '5px 5px 0 #000', background: '#fff', transition: 'all 0.1s', overflow: 'hidden' }}>
                  <div style={{ background: t.c, color: t.tc, padding: '14px 18px', borderBottom: '3px solid #000', fontWeight: 900, fontSize: '16px', display: 'flex', justifyContent: 'space-between' }}>
                    {t.n} <span>→</span>
                  </div>
                  <div style={{ padding: '16px', fontSize: '13px', fontWeight: 700, color: '#333', lineHeight: 1.6 }}>{t.desc}</div>
                  <div style={{ padding: '0 16px 16px', fontSize: '11px', fontWeight: 900, textTransform: 'uppercase', color: '#0066FF' }}>USE THIS TEMPLATE →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ background: '#0066FF', borderTop: '3px solid #000', padding: '60px 28px', textAlign: 'center' }}>
          <h2 style={{ color: '#fff', fontSize: 'clamp(24px,4vw,52px)', fontWeight: 900, marginBottom: '16px', letterSpacing: '-1px' }}>
            READY TO GET HIRED?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '16px', fontWeight: 700, marginBottom: '28px' }}>
            5 minutes to build. $7 to own. Your dream job is waiting.
          </p>
          <Link href="/builder">
            <button className="btn btn-y" style={{ fontSize: '18px', padding: '16px 36px' }}>BUILD MY CV NOW →</button>
          </Link>
        </div>

        <footer style={{ background: '#000', color: '#FFDD00', textAlign: 'center', padding: '16px', fontSize: '13px', fontWeight: 900, letterSpacing: '1px' }}>
          © 2024 CVPRO — PROFESSIONAL CV BUILDER
        </footer>
      </div>
    </>
  )
}
