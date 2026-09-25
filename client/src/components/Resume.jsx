import React from 'react';

const Resume = () => {
    return (
        
        <div className="container section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <h1>My Resume</h1>
                <button className="btn">Download PDF</button>
            </div>

            <div style={{
                background: '#fff',
                color: '#333',
                padding: '3rem',
                borderRadius: '5px',
                minHeight: '800px',
                boxShadow: '0 10px 30px var(--resume-shadow)',
                transition: 'box-shadow var(--transition-speed)'
            }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem', borderBottom: '2px solid #eee', paddingBottom: '2rem' }}>
                    <h2 style={{ color: '#333', fontSize: '2.5rem', marginBottom: '0.5rem' }}>John Doe</h2>
                    <p style={{ color: '#666' }}>Full Stack Developer</p>
                    <p style={{ fontSize: '0.9rem', color: '#888', marginTop: '0.5rem' }}>john.doe@example.com | (123) 456-7890 | San Francisco, CA</p>
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <h3 style={{ color: '#333', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Professional Summary</h3>
                    <p>Experienced developer with a track record of delivering high-quality web applications...</p>
                </div>
                

                <div style={{ marginBottom: '2rem' }}>
                    <h3 style={{ color: '#333', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Experience</h3>
                    {/* Re-using experience content style for print view */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h4 style={{ color: '#333', margin: 0 }}>Senior Developer</h4>
                        <p style={{ fontStyle: 'italic', color: '#666' }}>Tech Corp | 2023 - Present</p>
                        <ul style={{ listStyle: 'disc', paddingLeft: '1.5rem', marginTop: '0.5rem' }}>
                            <li>Led frontend architecture...</li>
                            <li>Mentored junior developers...</li>
                        </ul>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default Resume;
