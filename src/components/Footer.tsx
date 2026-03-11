import { Pill, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: '#001a33', color: 'white', padding: '6rem 0 2rem' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800, fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                            <div className="medical-gradient" style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)' }}>
                                <Pill size={24} />
                            </div>
                            <span style={{ fontFamily: 'Outfit, sans-serif' }}>Manajana <span style={{ color: 'var(--secondary)' }}>Pharmacy</span></span>
                        </div>
                        <p style={{ opacity: 0.7, lineHeight: 1.6, marginBottom: '2rem' }}>
                            Excellence in pharmaceutical education and research since 1998. Shaping the future of healthcare through innovation and dedication.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" style={{
                                    backgroundColor: 'rgba(255,255,255,0.05)',
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'var(--transition)'
                                }} className="social-link">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', position: 'relative' }}>
                            Quick Links
                            <span style={{ display: 'block', width: '40px', height: '2px', backgroundColor: 'var(--secondary)', marginTop: '0.5rem' }}></span>
                        </h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {['About College', 'Courses Offered', 'Infrastructure', 'Admissions', 'Placement Cell', 'Campus Life'].map((item, i) => (
                                <li key={i}>
                                    <a href="#" style={{ opacity: 0.7, display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="footer-link">
                                        <ArrowRight size={14} className="text-secondary" /> {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', position: 'relative' }}>
                            Academic Programs
                            <span style={{ display: 'block', width: '40px', height: '2px', backgroundColor: 'var(--secondary)', marginTop: '0.5rem' }}></span>
                        </h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {['D.Pharm (Diploma)'].map((item, i) => (
                                <li key={i}>
                                    <a href="#" style={{ opacity: 0.7, display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="footer-link">
                                        <ArrowRight size={14} className="text-secondary" /> {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                <div style={{
                    borderTop: '1px solid rgba(255,255,255,0.1)',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    fontSize: '0.875rem',
                    opacity: 0.5
                }}>
                    <p>© 2026 Manajana Pharmacy College. All rights reserved. Designed with precision for future healthcare leaders.</p>
                </div>
            </div>

            <style>{`
        .footer-link:hover {
          opacity: 1 !important;
          color: var(--secondary);
          transform: translateX(5px);
        }
        .social-link:hover {
          background-color: var(--primary) !important;
          transform: translateY(-3px);
        }
        .text-secondary {
          color: var(--secondary);
        }
      `}</style>
        </footer>
    );
};

export default Footer;
