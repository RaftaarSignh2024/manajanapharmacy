import { Quote, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const PlacementGallery = () => {
    const partners = [
        'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Pfizer_logo.svg/2560px-Pfizer_logo.svg.png',
        'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Sun_Pharma_Logo.svg/1200px-Sun_Pharma_Logo.svg.png',
        'https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Cipla_logo.svg/1200px-Cipla_logo.svg.png',
        'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Lupin_Limited_logo.svg/1200px-Lupin_Limited_logo.svg.png',
    ];

    const stories = [
        {
            name: 'Anjali Sharma',
            batch: 'Class of 2023',
            company: 'Pfizer',
            package: '8.5 LPA',
            quote: 'The practical training and industry exposure at Manajana Pharmacy helped me crack the interview with Pfizer.',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
        },
        {
            name: 'Vikram Singh',
            batch: 'Class of 2022',
            company: 'Cipla',
            package: '7.2 LPA',
            quote: 'Grateful to the placement cell for their continuous support and mock interview sessions.',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
        },
    ];

    return (
        <section id="placements" style={{ backgroundColor: 'white' }}>
            <div className="container">
                <div className="section-title">
                    <span style={{ color: 'var(--secondary)', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.875rem' }}>Success Stories</span>
                    <h2>Placements & Careers</h2>
                    <p>Our students are placed in top pharmaceutical companies globally with record-breaking packages.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', marginBottom: '5rem' }}>
                    {stories.map((story, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ scale: 1.01 }}
                            style={{
                                padding: '3rem',
                                backgroundColor: 'var(--primary-light)',
                                borderRadius: 'var(--radius-lg)',
                                position: 'relative'
                            }}
                        >
                            <Quote size={40} style={{ color: 'var(--primary)', opacity: 0.2, position: 'absolute', top: '2rem', right: '2rem' }} />
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                                <img src={story.image} alt={story.name} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '4px solid white' }} />
                                <div>
                                    <h4 style={{ fontSize: '1.25rem' }}>{story.name}</h4>
                                    <p style={{ color: 'var(--muted)', fontSize: '0.875rem' }}>{story.batch}</p>
                                </div>
                            </div>
                            <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.6, position: 'relative', zIndex: 1 }}>
                                "{story.quote}"
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '1.5rem' }}>
                                <div style={{ fontWeight: 700 }}>{story.company}</div>
                                <div style={{ backgroundColor: 'var(--secondary)', color: 'white', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)', fontSize: '0.875rem' }}>
                                    {story.package}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div style={{ textAlign: 'center' }}>
                    <h4 style={{ color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.875rem', marginBottom: '2.5rem' }}>Our Recruitment Partners</h4>
                    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '4rem', filter: 'grayscale(100%)', opacity: 0.6 }}>
                        {partners.map((logo, i) => (
                            <img key={i} src={logo} alt="Partner" style={{ height: '40px', objectFit: 'contain' }} />
                        ))}
                    </div>
                </div>

                {/* Gallery Preview */}
                <div style={{ marginTop: '6rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                        <div>
                            <h3>Campus Gallery</h3>
                            <p style={{ color: 'var(--muted)' }}>Life at Manajana Pharmacy College</p>
                        </div>
                        <button className="btn btn-outline" style={{ fontSize: '0.875rem' }}>View All Photos <ExternalLink size={16} /></button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                        {[
                            '/assets/college-building.png',
                            '/assets/pharmacy-lab.png',
                            '/assets/college-library.png',
                            'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=400',
                            'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=400',
                        ].map((img, i) => (
                            <div key={i} style={{ height: '200px', overflow: 'hidden', borderRadius: 'var(--radius-md)' }}>
                                <img src={img} alt="Gallery" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} className="gallery-img" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
        .gallery-img:hover {
          transform: scale(1.1);
        }
      `}</style>
        </section>
    );
};

export default PlacementGallery;
