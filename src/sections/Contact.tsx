import { MapPin, Phone, Mail, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" style={{ backgroundColor: 'var(--muted-light)' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem' }}>
                    <div>
                        <span style={{ color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.875rem' }}>Contact Us</span>
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', marginTop: '0.5rem' }}>Get in Touch</h2>
                        <p style={{ color: 'var(--muted)', marginBottom: '3rem', fontSize: '1.1rem' }}>
                            Have questions about admissions or our programs? Our team is here to help you.
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <div style={{ color: 'var(--primary)', backgroundColor: 'white', padding: '0.75rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Campus Address</h4>
                                    <p style={{ color: 'var(--muted)', lineHeight: 1.5 }}>123 Pharmacy Lane, Health City,<br />Medical District, State 456789</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <div style={{ color: 'var(--primary)', backgroundColor: 'white', padding: '0.75rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Call Us</h4>
                                    <p style={{ color: 'var(--muted)' }}>+91 98765 43210<br />+91 11 2233 4455</p>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <div style={{ color: 'var(--primary)', backgroundColor: 'white', padding: '0.75rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h4 style={{ fontSize: '1.125rem', marginBottom: '0.25rem' }}>Email Support</h4>
                                    <p style={{ color: 'var(--muted)' }}>admissions@manajanapharmacy.edu<br />info@manajanapharmacy.edu</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '3rem', width: '100%', height: '250px', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.38423456789!2d77.6724567!3d12.9715987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjciTiA3N8KwNDAnMjAuOCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                            ></iframe>
                        </div>
                    </div>

                    <div style={{ backgroundColor: 'white', padding: '3.5rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
                        <h3 style={{ marginBottom: '2rem' }}>Online Enquiry Form</h3>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Full Name</label>
                                    <input type="text" placeholder="John Doe" style={inputStyle} />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Email Address</label>
                                    <input type="email" placeholder="john@example.com" style={inputStyle} />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Phone Number</label>
                                    <input type="tel" placeholder="+91 00000 00000" style={inputStyle} />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Interested Course</label>
                                    <select style={inputStyle}>
                                        <option>Select Course</option>
                                        <option>D.Pharm</option>
                                        <option>B.Pharm</option>
                                        <option>M.Pharm</option>
                                        <option>Pharm.D</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, fontSize: '0.875rem' }}>Message</label>
                                <textarea placeholder="Your enquiry details here..." rows={4} style={inputStyle}></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary" style={{ padding: '1rem', width: '100%' }}>
                                Send Enquiry <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

const inputStyle = {
    width: '100%',
    padding: '0.75rem 1rem',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border)',
    backgroundColor: '#f8fafc',
    fontSize: '1rem',
    color: 'var(--foreground)',
    fontFamily: 'inherit'
};

export default Contact;
