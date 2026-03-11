import { BookOpen, Clock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Courses = () => {
    const courses = [
        {
            title: 'D.Pharm',
            fullTitle: 'Diploma in Pharmacy',
            duration: '2 Years',
            eligibility: '10+2 with Physics, Chemistry, Biology/Math',
            icon: <BookOpen size={24} />,
            color: '#3b82f6',
        },
    ];

    return (
        <section id="courses" style={{ backgroundColor: 'var(--muted-light)' }}>
            <div className="container">
                <div className="section-title">
                    <span style={{ color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.875rem' }}>Our Academy</span>
                    <h2>Courses Offered</h2>
                    <p>Excellence in pharmacy education through diverse academic programs tailored for future healthcare leaders.</p>
                </div>

                <div style={{ 
                    display: 'flex', 
                    justifyContent: 'center',
                    flexWrap: 'wrap',
                    gap: '2rem' 
                }}>
                    {courses.map((course, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -10 }}
                            style={{
                                backgroundColor: 'white',
                                padding: '2.5rem',
                                borderRadius: 'var(--radius-lg)',
                                boxShadow: 'var(--shadow-md)',
                                display: 'flex',
                                flexDirection: 'column',
                                borderTop: `6px solid ${course.color}`,
                                width: '100%',
                                maxWidth: '400px'
                            }}
                        >
                            <div style={{
                                color: course.color,
                                backgroundColor: `${course.color}15`,
                                width: 'fit-content',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                marginBottom: '1.5rem'
                            }}>
                                {course.icon}
                            </div>

                            <h3 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: 'var(--foreground)' }}>{course.title}</h3>
                            <p style={{ fontWeight: 600, color: 'var(--primary)', marginBottom: '1.5rem' }}>{course.fullTitle}</p>

                            <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem', color: 'var(--muted)' }}>
                                    <Clock size={18} />
                                    <span style={{ fontSize: '0.925rem' }}>Duration: <strong>{course.duration}</strong></span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--muted)' }}>
                                    <ShieldCheck size={18} style={{ marginTop: '0.2rem' }} />
                                    <span style={{ fontSize: '0.925rem' }}>Eligibility: <br />{course.eligibility}</span>
                                </div>
                            </div>

                            <button className="btn" style={{
                                marginTop: '2rem',
                                backgroundColor: 'transparent',
                                color: course.color,
                                border: `1px solid ${course.color}`,
                                width: '100%'
                            }}>
                                Learn More
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Courses;
