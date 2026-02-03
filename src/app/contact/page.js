export default function Contact() {
  return (
    <main style={{ minHeight: '100vh', padding: '150px 20px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ maxWidth: '1000px', width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px' }}>
        
        {/* Left Side: Text */}
        <div>
          <h2 style={{ fontSize: '64px', fontWeight: '900', marginBottom: '20px', lineHeight: '1' }}>LET'S <br /><span style={{ color: '#22d3ee' }}>CONNECT.</span></h2>
          <p style={{ color: '#94a3b8', fontSize: '18px', lineHeight: '1.7', marginBottom: '40px' }}>
            มีไอเดียที่อยากทำให้เป็นจริง หรือแค่อยากทักทาย? <br />ส่งข้อความมาหาผมได้ทุกเมื่อครับ
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {['GITHUB', 'LINKEDIN', 'TWITTER'].map(social => (
              <div key={social} style={{ padding: '20px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', fontWeight: 'bold', fontSize: '14px', letterSpacing: '2px', cursor: 'pointer' }}>
                {social} ↗
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Simple Contact Form (UI Only) */}
        <div style={{ background: 'rgba(255,255,255,0.02)', padding: '40px', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', display: 'block', marginBottom: '10px' }}>YOUR NAME</label>
            <input type="text" placeholder="John Doe" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '15px', borderRadius: '15px', color: '#fff', outline: 'none' }} />
          </div>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', display: 'block', marginBottom: '10px' }}>EMAIL ADDRESS</label>
            <input type="email" placeholder="john@example.com" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '15px', borderRadius: '15px', color: '#fff', outline: 'none' }} />
          </div>
          <div style={{ marginBottom: '30px' }}>
            <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', display: 'block', marginBottom: '10px' }}>MESSAGE</label>
            <textarea placeholder="Tell me about your project..." rows="4" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '15px', borderRadius: '15px', color: '#fff', outline: 'none', resize: 'none' }}></textarea>
          </div>
          <button style={{ width: '100%', padding: '18px', borderRadius: '15px', background: '#22d3ee', color: '#020617', fontWeight: '900', border: 'none', cursor: 'pointer', boxShadow: '0 10px 20px rgba(34, 211, 238, 0.2)' }}>
            SEND MESSAGE
          </button>
        </div>

      </div>
    </main>
  );
}