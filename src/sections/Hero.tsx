import { ArrowRight, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section id="home" className="medical-gradient" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden',
            padding: '0',
            color: 'white',
            background: 'linear-gradient(135deg, #0056b3 0%, #003d80 100%)' // Fallback for medical-gradient class
        }}>
            {/* Background Image Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("/assets/college-building.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.6,
                zIndex: 0
            }} />

            <div className="container" style={{ position: 'relative', zIndex: 1, padding: 'var(--spacing-xl) 1rem' }}>
                <div style={{ maxWidth: '800px' }}>
                    <motion.div
                        initial={{ opacity: 1, y: 30 }} // Set initial opacity to 1 to avoid hidden state if JS fails or hangs
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 style={{
                            fontSize: 'clamp(2.5rem, 8vw, 4rem)',
                            color: 'white',
                            marginBottom: '1rem',
                            lineHeight: 1.1
                        }}>
                            Future of <span style={{ color: 'var(--secondary)' }}>Pharmacy</span> Begins Here
                        </h1>

                        <p style={{
                            fontSize: '1.25rem',
                            opacity: 0.9,
                            marginBottom: '2rem',
                            maxWidth: '550px',
                            lineHeight: 1.5
                        }}>
                            Join the leading Pharmacy College dedicated to innovation, research, and shaping global healthcare leaders.
                        </p>

                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', position: 'relative', zIndex: 10 }}>
                            <Link to="/admission-enquiry" className="btn" style={{ 
                                backgroundColor: 'var(--secondary)', 
                                color: 'white', 
                                fontSize: '1.1rem', 
                                padding: '1rem 2rem',
                                border: 'none',
                                textDecoration: 'none',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}>
                                Apply Now <ArrowRight size={20} />
                            </Link>
                            <button className="btn btn-outline" style={{ 
                                borderColor: 'rgba(255,255,255,0.8)', 
                                color: 'white', 
                                fontSize: '1.1rem', 
                                padding: '1rem 2rem',
                                background: 'rgba(255,255,255,0.1)',
                                border: '2px solid rgba(255,255,255,0.8)'
                            }}>
                                Brochure <Download size={20} />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Floating Stats */}
            <div className="container stats-container" style={{
                position: 'absolute',
                bottom: '1rem',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 1,
                width: '100%'
            }}>
                <div className="glass" style={{
                    padding: '1.5rem',
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    justifyContent: 'space-around',
                    width: '100%',
                    flexWrap: 'wrap',
                    gap: '1.5rem',
                    boxShadow: 'var(--shadow-lg)'
                }}>
                    {[
                        { label: 'Happy Students', value: '2500+' },
                        { label: 'Courses', value: '1' },
                        { label: 'Placement', value: '95%' },
                        { label: 'Faculty', value: '50+' },
                    ].map((stat, i) => (
                        <div key={i} style={{ textAlign: 'center', flex: '1 1 150px' }}>
                            <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--primary)' }}>{stat.value}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
              @media (max-width: 1024px) {
                .stats-container {
                   position: relative !important;
                   bottom: auto !important;
                   left: auto !important;
                   transform: none !important;
                   margin-top: 3rem;
                   padding-bottom: 3rem;
                }
              }
            `}</style>
        </section>
    );
};

export default Hero;
