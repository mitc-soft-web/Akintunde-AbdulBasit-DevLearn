import { useState, useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCurrentUser, getMyCertificates } from '../services/apiService.js'

export default function CertificatePage() {
    const { id } = useParams()
    const [cert, setCert] = useState(null)
    const [loading, setLoading] = useState(true)
    const certRef = useRef()
    const user = getCurrentUser()

    useEffect(() => {
        getMyCertificates()
            .then(certs => {
                const found = id ? certs.find(c => c.id === parseInt(id)) : certs[0]
                setCert(found ?? null)
            })
            .catch(console.error)
            .finally(() => setLoading(false))
    }, [id])

    function handlePrint() {
        window.print()
    }

    if (loading) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
            <p style={{ color: 'var(--muted-fg)' }}>Loading certificate...</p>
        </div>
    )

    if (!cert) return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', textAlign: 'center' }}>
            <div>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎓</div>
                <h2 style={{ fontWeight: 700, marginBottom: '.5rem' }}>No Certificate Found</h2>
                <p style={{ color: 'var(--muted-fg)', marginBottom: '1.5rem' }}>Complete a course to earn your certificate!</p>
                <Link to="/courses" className="btn btn-primary btn-sm">Browse Courses</Link>
            </div>
        </div>
    )

    const issuedDate = new Date(cert.issuedAt).toLocaleDateString('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric'
    })

    return (
        <div style={{ minHeight: '100vh', background: '#f5f5f0', padding: '2rem 1rem' }}>

            {/* Controls - hidden when printing */}
            <div className="no-print" style={{ maxWidth: '860px', margin: '0 auto 1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Link to="/profile" className="btn btn-outline btn-sm">← Back to Profile</Link>
                <button onClick={handlePrint} className="btn btn-primary btn-sm">🖨️ Print / Save as PDF</button>
            </div>

            {/* Certificate */}
            <div ref={certRef} style={{
                maxWidth: '860px', margin: '0 auto',
                background: 'white',
                border: '2px solid #c9a84c',
                borderRadius: '8px',
                padding: '60px 80px',
                textAlign: 'center',
                fontFamily: 'Georgia, serif',
                boxShadow: '0 8px 32px rgba(0,0,0,.15)',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Corner decorations */}
                {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map(pos => (
                    <div key={pos} style={{
                        position: 'absolute',
                        top: pos.includes('top') ? '12px' : 'auto',
                        bottom: pos.includes('bottom') ? '12px' : 'auto',
                        left: pos.includes('left') ? '12px' : 'auto',
                        right: pos.includes('right') ? '12px' : 'auto',
                        width: '60px', height: '60px',
                        border: '3px solid #c9a84c',
                        borderRadius: '4px',
                        opacity: .6
                    }} />
                ))}

                {/* Header */}
                <div style={{ marginBottom: '2rem' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '.5rem' }}>🎓</div>
                    <h1 style={{ fontSize: '1rem', letterSpacing: '.3em', color: '#888', textTransform: 'uppercase', fontFamily: 'Arial,sans-serif', fontWeight: 400 }}>
                        Certificate of Completion
                    </h1>
                </div>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0' }}>
                    <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
                    <div style={{ color: '#c9a84c', fontSize: '1.2rem' }}>⭐</div>
                    <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
                </div>

                <p style={{ color: '#666', fontSize: '1rem', marginBottom: '1.5rem', fontFamily: 'Arial,sans-serif' }}>
                    This is to certify that
                </p>

                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, color: '#1a1a2e', marginBottom: '1rem', fontStyle: 'italic' }}>
                    {cert.userName || user?.fullName || 'Student'}
                </h2>

                <p style={{ color: '#666', fontSize: '1rem', marginBottom: '1rem', fontFamily: 'Arial,sans-serif' }}>
                    has successfully completed the course
                </p>

                <h3 style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0077cc', marginBottom: '1.5rem' }}>
                    {cert.courseName}
                </h3>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1.5rem 0' }}>
                    <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, #c9a84c)' }} />
                    <div style={{ color: '#c9a84c', fontSize: '1.2rem' }}>✦</div>
                    <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, #c9a84c)' }} />
                </div>

                <p style={{ color: '#888', fontSize: '.9rem', fontFamily: 'Arial,sans-serif', marginBottom: '2.5rem' }}>
                    Issued on {issuedDate}
                </p>

                {/* Signatures */}
                <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '2rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ borderTop: '2px solid #333', paddingTop: '.5rem', width: '160px', margin: '0 auto' }}>
                            <p style={{ fontFamily: 'Arial,sans-serif', fontSize: '.875rem', color: '#555', margin: 0 }}>DevLearn Platform</p>
                            <p style={{ fontFamily: 'Arial,sans-serif', fontSize: '.75rem', color: '#888', margin: 0 }}>Authorised Signatory</p>
                        </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '2rem', marginBottom: '.25rem' }}>🏅</div>
                        <p style={{ fontFamily: 'Arial,sans-serif', fontSize: '.75rem', color: '#888', margin: 0 }}>Certificate #{cert.id}</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ borderTop: '2px solid #333', paddingTop: '.5rem', width: '160px', margin: '0 auto' }}>
                            <p style={{ fontFamily: 'Arial,sans-serif', fontSize: '.875rem', color: '#555', margin: 0 }}>Course Director</p>
                            <p style={{ fontFamily: 'Arial,sans-serif', fontSize: '.75rem', color: '#888', margin: 0 }}>DevLearn Academy</p>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white; }
        }
      `}</style>
        </div>
    )
}