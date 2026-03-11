import { Book, Zap, Monitor, FlaskConical } from 'lucide-react';
import { motion } from 'framer-motion';

const Infrastructure = () => {
    const facilities = [
        {
            title: 'Modern Laboratories',
            description: 'Fully equipped labs for pharmaceutics, medicinal chemistry, and pharmacognosy with specialized instrumentation.',
            icon: <FlaskConical size={32} />,
            image: '/assets/pharmacy-lab.png'
        },
        {
            title: 'Central Library',
            description: 'Extensive collection of over 15,000 books, journals, and digital resources for comprehensive research.',
            icon: <Book size={32} />,
            image: '/assets/college-library.png'
        },
        {
            title: 'Smart Classrooms',
            description: 'ICT-enabled lecture halls providing an interactive and engaging learning experience for students.',
            icon: <Monitor size={32} />,
            image: 'https://images.unsplash.com/photo-1523050853061-8c48f2722f54?auto=format&fit=crop&q=80&w=800'
        },
        {
            title: 'Research Facilities',
            description: 'Advanced research wings dedicated to pharmaceutical innovation and doctoral studies.',
            icon: <Zap size={32} />,
            image: 'https://images.unsplash.com/photo-1579154276502-7bc24d46c827?auto=format&fit=crop&q=80&w=800'
        }
    ];

    return (
        <section id="infrastructure">
            <div className="container">
                <div className="section-title">
                    <span style={{ color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.875rem' }}>Our Campus</span>
                    <h2>World-Class Infrastructure</h2>
                    <p>We provide a stimulating environment with modern facilities to support academic excellence and research discovery.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '3rem' }} className="infra-grid">
                    {facilities.map((fac, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: i % 2 === 0 ? '1.2fr 1fr' : '1fr 1.2fr',
                                backgroundColor: 'white',
                                borderRadius: 'var(--radius-lg)',
                                overflow: 'hidden',
                                boxShadow: 'var(--shadow-lg)',
                            }}
                            className="fac-card"
                        >
                            {i % 2 === 0 ? (
                                <>
                                    <div style={{ padding: '3rem' }}>
                                        <div style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>{fac.icon}</div>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{fac.title}</h3>
                                        <p style={{ color: 'var(--muted)', lineHeight: 1.6 }}>{fac.description}</p>
                                    </div>
                                    <div style={{ backgroundImage: `url(${fac.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                                </>
                            ) : (
                                <>
                                    <div style={{ backgroundImage: `url(${fac.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
                                    <div style={{ padding: '3rem' }}>
                                        <div style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>{fac.icon}</div>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{fac.title}</h3>
                                        <p style={{ color: 'var(--muted)', lineHeight: 1.6 }}>{fac.description}</p>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 1024px) {
          .fac-card {
            grid-template-columns: 1fr !important;
          }
          .fac-card div:nth-child(2) {
            min-height: 250px;
          }
        }
        @media (max-width: 768px) {
          .infra-grid {
             grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
};

export default Infrastructure;
