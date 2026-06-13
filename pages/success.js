// pages/success.js — Shown after successful Stripe payment

import { useState, useEffect, useRef } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { CVDocument } from '../components/CVTemplates'

export default function Success() {
  const router = useRouter()
  const { session_id } = router.query

  const [cv, setCV] = useState(null)
  const [template, setTemplate] = useState('modern')
  const [verified, setVerified] = useState(false)
  const [checking, setChecking] = useState(true)
  const [error, setError] = useState('')
  const printRef = useRef()

  // Load CV from sessionStorage and verify payment with Stripe
  useEffect(() => {
    if (!session_id) return

    // Restore saved CV data
    const savedCV = sessionStorage.getItem('cvpro_cv')
    const savedTemplate = sessionStorage.getItem('cvpro_template')
    if (savedCV) setCV(JSON.parse(savedCV))
    if (savedTemplate) setTemplate(savedTemplate)

    // Verify the payment actually went through
    const verify = async () => {
      try {
        const res = await fetch('/api/verify-payment', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId: session_id }),
        })
        const data = await res.json()
        if (data.paid) {
          setVerified(true)
        } else {
          setError('Payment could not be verified. Please contact support.')
        }
      } catch (err) {
        setError('Could not verify payment. Please contact support.')
      }
      setChecking(false)
    }

    verify()
  }, [session_id])

  const handlePrint = () => {
    window.print()
  }

  if (checking) {
    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⏳</div>
          <h2 style={{ color: '#1e293b' }}>Verifying your payment...</h2>
          <p style={{ color: '#64748b' }}>Just a moment</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ minHeight: '100vh', background: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui' }}>
        <div style={{ textAlign: 'center', maxWidth: '400px', padding: '24px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚠️</div>
          <h2 style={{ color: '#1e293b', marginBottom: '12px' }}>Verification failed</h2>
          <p style={{ color: '#64748b', marginBottom: '24px' }}>{error}</p>
          <p style={{ color: '#64748b', fontSize: '13px' }}>Please email us at <strong>support@cvpro.com</strong> with your session ID: <code>{session_id}</code></p>
          <Link href="/builder"><button style={{ marginTop: '16px', background: '#1e3a8a', color: '#fff', border: 'none', padding: '12px 24px', borderRadius: '8px', cursor: 'pointer' }}>← Back to Builder</button></Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>Download Your CV — CVpro</title>
        <style>{`
          @media print {
            .no-print { display: none !important; }
            body { background: white; margin: 0; padding: 0; }
            .cv-print-area {
              position: fixed !important;
              top: 0 !important; left: 0 !important;
              width: 100vw !important;
              background: white !important;
              z-index: 99999 !important;
              padding: 32px !important;
            }
          }
        `}</style>
      </Head>

      {/* ── CV content (shown when printing) ── */}
      {cv && (
        <div className="cv-print-area" ref={printRef} style={{ display: 'none' }}>
          <CVDocument cv={cv} template={template} scale={1} />
        </div>
      )}

      {/* ── Main success UI ── */}
      <div className="no-print" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", minHeight: '100vh', background: '#f1f5f9' }}>

        <nav style={{ background: '#1e3a8a', padding: '0 24px', height: '58px', display: 'flex', alignItems: 'center' }}>
          <span style={{ color: '#fff', fontWeight: 800, fontSize: '20px' }}>✦ CVpro</span>
        </nav>

        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 20px', display: 'grid', gridTemplateColumns: '380px 1fr', gap: '28px', alignItems: 'start' }}>

          {/* Left: Download card */}
          <div>
            <div style={{ background: '#fff', borderRadius: '16px', padding: '28px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{ width: '60px', height: '60px', background: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', margin: '0 auto 12px' }}>✓</div>
                <h1 style={{ margin: '0 0 6px', fontSize: '22px', color: '#1e293b' }}>Payment Confirmed!</h1>
                <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>Your CV is ready to download.</p>
              </div>

              <button onClick={handlePrint} style={{
                width: '100%', background: '#1e3a8a', color: '#fff', border: 'none',
                padding: '15px', borderRadius: '10px', fontWeight: 700, fontSize: '16px',
                cursor: 'pointer', marginBottom: '12px'
              }}>
                📄 Download PDF
              </button>

              <div style={{ background: '#f8fafc', borderRadius: '8px', padding: '12px', fontSize: '12px', color: '#64748b', lineHeight: 1.6 }}>
                <strong style={{ color: '#475569', display: 'block', marginBottom: '4px' }}>How to save as PDF:</strong>
                A print dialog will open. Select <strong>"Save as PDF"</strong> (or "Microsoft Print to PDF" on Windows) as the destination, then click Save.
              </div>
            </div>

            {/* Tips card */}
            <div style={{ background: '#fff', borderRadius: '16px', padding: '24px', border: '1px solid #e2e8f0' }}>
              <div style={{ fontWeight: 700, color: '#1e293b', marginBottom: '14px', fontSize: '15px' }}>🎯 Tips to get hired faster</div>
              {[
                'Tailor your CV for each job — mention keywords from the job description',
                'Keep it to 1 page if you have less than 10 years of experience',
                "Send as PDF, never Word (.docx) — formatting stays perfect",
                "Follow up after 5–7 days if you haven't heard back",
              ].map((tip, i) => (
                <div key={i} style={{ display: 'flex', gap: '8px', marginBottom: '10px', fontSize: '13px', color: '#475569' }}>
                  <span style={{ color: '#f59e0b', fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                  {tip}
                </div>
              ))}
            </div>
          </div>

          {/* Right: CV preview */}
          <div>
            <div style={{ background: '#64748b', padding: '24px', borderRadius: '12px' }}>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', textAlign: 'center', marginBottom: '16px' }}>
                📋 Your CV preview
              </p>
              {cv ? (
                <div style={{ background: '#fff', boxShadow: '0 4px 28px rgba(0,0,0,0.2)', borderRadius: '3px', overflow: 'hidden' }}>
                  <CVDocument cv={cv} template={template} scale={1} />
                </div>
              ) : (
                <div style={{ background: '#fff', padding: '40px', textAlign: 'center', color: '#64748b', borderRadius: '3px' }}>
                  CV preview loading...
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Build another CV CTA */}
        <div style={{ textAlign: 'center', padding: '20px 24px 48px' }}>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '12px' }}>Need to update your CV?</p>
          <Link href="/builder">
            <button style={{ background: '#fff', border: '1.5px solid #e2e8f0', color: '#1e293b', padding: '10px 22px', borderRadius: '8px', fontWeight: 500, cursor: 'pointer', fontSize: '14px' }}>
              ← Build Another CV
            </button>
          </Link>
        </div>
      </div>
    </>
  )
}
