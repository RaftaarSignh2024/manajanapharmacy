import { Calendar, ClipboardCheck, Info, FileText, Users } from 'lucide-react';

const Admissions = () => {
    const steps = [
        { title: 'Online Enquiry', desc: 'Fill out the online enquiry form with your details.', icon: <Info size={24} /> },
        { title: 'Counseling', desc: 'Attend a counseling session with our academic experts.', icon: <Users size={24} /> },
        { title: 'Document Verification', desc: 'Submit and verify your academic certificates.', icon: <FileText size={24} /> },
        { title: 'Admission Confirmed', desc: 'Pay the fees and secure your seat.', icon: <ClipboardCheck size={24} /> },
    ];

    return (
        <section id="admissions" style={{ backgroundColor: 'var(--muted-light)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <span style={{ color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.875rem' }}>Join Us</span>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', marginTop: '0.5rem' }}>Admission 2026</h2>
                        <p style={{ color: 'var(--muted)', marginBottom: '2.5rem', fontSize: '1.1rem', lineHeight: 1.6 }}>
                            Start your professional journey with our simple admission process.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {steps.map((step, i) => (
                                <div key={i} style={{ display: 'flex', gap: '1.5rem' }}>
                                    <div style={{
                                        backgroundColor: 'var(--white)',
                                        color: 'var(--primary)',
                                        width: '50px',
                                        height: '50px',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                        boxShadow: 'var(--shadow-sm)',
                                        fontWeight: 800
                                    }}>
                                        {i + 1}
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>{step.title}</h4>
                                        <p style={{ color: 'var(--muted)', fontSize: '0.925rem' }}>{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
                        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <Calendar className="text-primary" /> Important Dates
                        </h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                            {[
                                { date: 'March 15, 2026', event: 'Application Starts' },
                                { date: 'May 30, 2026', event: 'Entrance Exam Date' },
                                { date: 'June 15, 2026', event: 'Merit List Release' },
                                { date: 'July 01, 2026', event: 'Session Begins' },
                            ].map((item, i) => (
                                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border)' }}>
                                    <span style={{ fontWeight: 600 }}>{item.event}</span>
                                    <span style={{ color: 'var(--secondary)', fontWeight: 700 }}>{item.date}</span>
                                </div>
                            ))}
                        </div>

                        <button className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                            Download Admission Guide
                        </button>
                        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.875rem', color: 'var(--muted)' }}>
                            Need help? <a href="#contact" style={{ color: 'var(--primary)', fontWeight: 600 }}>Contact Admission Cell</a>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Admissions;
