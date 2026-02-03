export default function Home() {
  return (
    <main style={{ minHeight: '100vh', padding: '150px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
      {/* Background Decor */}
      <div style={{ position: 'absolute', top: '0', width: '100%', height: '100%', backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.05) 0%, transparent 50%)', zIndex: -1 }}></div>

      <div style={{ maxWidth: '1100px', width: '100%', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '30px' }}>
        
        {/* Main Hero Card */}
        <div style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)', padding: '80px 60px', borderRadius: '50px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>
          <div style={{ display: 'inline-block', padding: '6px 15px', borderRadius: '10px', background: '#22d3ee', color: '#020617', fontWeight: '900', fontSize: '12px', marginBottom: '25px' }}>AVAILABLE FOR HIRE</div>
          <h1 style={{ fontSize: '80px', fontWeight: '900', lineHeight: '0.85', marginBottom: '30px', letterSpacing: '-4px' }}>
            CREATIVE <br /> <span style={{ color: '#22d3ee' }}>DEVELOPER</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '20px', lineHeight: '1.6', maxWidth: '450px' }}>
            ผมสร้างสรรค์ประสบการณ์ดิจิทัลที่ผสมผสานระหว่าง <span style={{ color: '#fff' }}>ดีไซน์ที่ล้ำสมัย</span> และ <span style={{ color: '#fff' }}>ประสิทธิภาพของโค้ด</span>
          </p>
        </div>

        {/* Status Dashboard Side */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.05)', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ color: '#22d3ee', fontSize: '40px', fontWeight: '900', margin: '0' }}>15+</h3>
            <p style={{ color: '#64748b', fontSize: '14px', fontWeight: 'bold' }}>PROJECTS COMPLETED</p>
          </div>
          <div style={{ flex: 1, background: 'rgba(34, 211, 238, 0.05)', borderRadius: '40px', border: '1px solid rgba(34, 211, 238, 0.2)', padding: '40px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h3 style={{ color: '#fff', fontSize: '40px', fontWeight: '900', margin: '0' }}>TOP</h3>
            <p style={{ color: '#22d3ee', fontSize: '14px', fontWeight: 'bold' }}>SKILLS & PERFORMANCE</p>
          </div>
        </div>

      </div>
    </main>
  );
}