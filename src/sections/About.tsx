import { History, Target, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
    const cards = [
        {
            title: 'Our History',
            description: 'Founded in 1998, Manajana Pharmacy College has been a pioneer in pharmaceutical education for over two decades.',
            icon: <History className="text-primary" size={32} />,
        },
        {
            title: 'Our Mission',
            description: 'To provide high-quality education and training that prepares students for leadership roles in the pharmacy profession.',
            icon: <Target className="text-primary" size={32} />,
        },
        {
            title: 'Our Vision',
            description: 'To be a globally recognized center of excellence in pharmaceutical education, research, and practice.',
            icon: <Award className="text-primary" size={32} />,
        },
    ];

    const accreditations = [
        'Pharmacy Council of India (PCI) Approved',
        'AICTE Recognized',
        'NAAC "A" Grade Accredited',
        'ISO 9001:2015 Certified Institution',
    ];

    return (
        <section id="about" className="bg-white">
            <div className="container">
                <div className="section-title">
                    <span style={{ color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.875rem' }}>Overview</span>
                    <h2>Legacy of Excellence</h2>
                    <p>Founded in 1998, focused on innovation and healthcare leadership.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
                    {cards.map((card, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ translateY: -10 }}
                            style={{
                                padding: '2.5rem',
                                backgroundColor: 'var(--muted-light)',
                                borderRadius: 'var(--radius-lg)',
                                border: '1px solid var(--border)',
                            }}
                        >
                            <div style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>{card.icon}</div>
                            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{card.title}</h3>
                            <p style={{ color: 'var(--muted)', lineHeight: 1.6 }}>{card.description}</p>
                        </motion.div>
                    ))}
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                    gap: '4rem',
                    alignItems: 'center',
                    backgroundColor: 'var(--primary)',
                    padding: '4rem',
                    borderRadius: 'var(--radius-xl)',
                    color: 'white'
                }} className="accreditation-box">
                    <div>
                        <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>Accreditations & Recognitions</h2>
                        <p style={{ opacity: 0.9, marginBottom: '2rem', fontSize: '1.1rem' }}>
                            Manajana Pharmacy College is proud to hold prestigious accreditations that validate our commitment to high educational standards.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            {accreditations.map((item, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.925rem', fontWeight: 500 }}>
                                    <CheckCircle2 size={18} color="var(--secondary)" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div style={{ position: 'relative' }}>
                        <img
                            src="/assets/pharmacy-lab.png"
                            alt="Lab"
                            style={{ borderRadius: 'var(--radius-lg)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}
                        />
                        <div className="glass" style={{
                            position: 'absolute',
                            bottom: '-2rem',
                            right: '-1rem',
                            padding: '1.5rem',
                            borderRadius: 'var(--radius-md)',
                            color: 'var(--primary)',
                            fontWeight: 700
                        }}>
                            25+ Years of Trust
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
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

export default About;
