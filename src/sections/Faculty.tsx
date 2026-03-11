import { Mail, Linkedin, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Faculty = () => {
    const professors = [
        {
            name: 'Dr. Sarah Johnson',
            role: 'Principal & Professor',
            qualification: 'Ph.D. in Pharmaceutics',
            experience: '22+ Years',
            image: 'https://images.unsplash.com/photo-1559839734-2b71f1536785?auto=format&fit=crop&q=80&w=400',
        },
        {
            name: 'Dr. Michael Chen',
            role: 'Head of Department',
            qualification: 'Ph.D. in Medicinal Chemistry',
            experience: '18+ Years',
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
        },
        {
            name: 'Dr. Amrita Rao',
            role: 'Professor',
            qualification: 'Ph.D. in Pharmacognosy',
            experience: '15+ Years',
            image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400',
        },
        {
            name: 'Dr. David Wilson',
            role: 'Associate Professor',
            qualification: 'Ph.D. in Pharmacology',
            experience: '12+ Years',
            image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
        },
    ];

    return (
        <section id="faculty" style={{ backgroundColor: 'white' }}>
            <div className="container">
                <div className="section-title">
                    <span style={{ color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.875rem' }}>Eminent Minds</span>
                    <h2>Our Distinguished Faculty</h2>
                    <p>Learn from industry-leading experts and researchers dedicated to shaping the next generation of pharmacists.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
                    {professors.map((prof, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.02 }}
                            style={{
                                backgroundColor: 'white',
                                borderRadius: 'var(--radius-lg)',
                                overflow: 'hidden',
                                border: '1px solid var(--border)',
                                textAlign: 'center',
                                boxShadow: 'var(--shadow-sm)'
                            }}
                        >
                            <div style={{ position: 'relative', height: '300px', overflow: 'hidden' }}>
                                <img src={prof.image} alt={prof.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                <div style={{
                                    position: 'absolute',
                                    bottom: -1,
                                    left: 0,
                                    width: '100%',
                                    height: '40px',
                                    backgroundColor: 'white',
                                    clipPath: 'polygon(0 100%, 100% 100%, 100% 0)'
                                }} />
                            </div>
                            <div style={{ padding: '1.5rem 2rem 2.5rem' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{prof.name}</h3>
                                <p style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.875rem', marginBottom: '0.75rem' }}>{prof.role}</p>
                                <p style={{ color: 'var(--muted)', fontSize: '0.925rem', marginBottom: '1.5rem' }}>{prof.qualification}</p>

                                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                                    <a href="#" className="faculty-social"><Mail size={20} /></a>
                                    <a href="#" className="faculty-social"><Linkedin size={20} /></a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div style={{
                    marginTop: '5rem',
                    backgroundColor: 'var(--primary-light)',
                    padding: '3rem',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '2rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <div style={{ backgroundColor: 'var(--primary)', color: 'white', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                            <Award size={32} />
                        </div>
                        <div>
                            <h4 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Research-Driven Learning</h4>
                            <p style={{ color: 'var(--muted)' }}>Our faculty has published over 200+ research papers in international journals.</p>
                        </div>
                    </div>
                    <button className="btn btn-primary">Meet All Faculty</button>
                </div>
            </div>

            <style>{`
        .faculty-social {
          color: var(--muted);
          transition: var(--transition);
        }
        .faculty-social:hover {
          color: var(--primary);
        }
        @media (max-width: 768px) {
          .accreditation-box {
            padding: 2rem !important;
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
};

export default Faculty;
