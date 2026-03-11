import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';

const AdmissionEnquiryPage = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div style={{ 
                minHeight: '100vh', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                padding: '2rem',
                background: 'var(--muted-light)'
            }}>
                <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="glass"
                    style={{ 
                        padding: '4rem', 
                        borderRadius: 'var(--radius-lg)', 
                        textAlign: 'center',
                        maxWidth: '500px'
                    }}
                >
                    <CheckCircle size={64} color="var(--secondary)" style={{ marginBottom: '1.5rem' }} />
                    <h2 style={{ marginBottom: '1rem' }}>Enquiry Submitted!</h2>
                    <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>
                        Thank you for your interest in Manajana Pharmacy. Our admission cell will contact you shortly.
                    </p>
                    <a href="/" className="btn btn-primary">Back to Home</a>
                </motion.div>
            </div>
        );
    }

    return (
        <div style={{ paddingTop: '120px', paddingBottom: '60px', background: 'var(--muted-light)', minHeight: '100vh' }}>
            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <span style={{ color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.875rem' }}>Admissions 2026-27</span>
                        <h2 style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>Admission Enquiry Form</h2>
                        <p style={{ color: 'var(--muted)', marginTop: '1rem' }}>Please fill out the form below and we will get back to you with all the details.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', display: 'grid', gap: '1.5rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Full Name</label>
                                <input type="text" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} placeholder="John Doe" />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Mobile Number</label>
                                <input type="tel" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} placeholder="+91 98765 43210" />
                            </div>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Email Address</label>
                            <input type="email" required style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} placeholder="john@example.com" />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Course Interested In</label>
                            <select style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'white' }}>
                                <option>D.Pharm (Diploma in Pharmacy)</option>
                                <option>Other Courses</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Last Qualification Percentage</label>
                            <input type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} placeholder="e.g. 85%" />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Any Questions?</label>
                            <textarea rows={4} style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} placeholder="Your message..."></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ padding: '1rem', marginTop: '1rem' }}>
                            Submit Enquiry <Send size={20} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdmissionEnquiryPage;
