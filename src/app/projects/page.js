export default function Projects() {
  const items = [
    { title: "E-Commerce Suite", desc: "ระบบร้านค้าออนไลน์แบบครบวงจร", tag: "WEB APP" },
    { title: "AI Chatbot", desc: "ระบบแชทอัจฉริยะด้วย OpenAI API", tag: "AI TOOLS" },
  ];

  return (
    <main style={{ minHeight: '100vh', padding: '140px 20px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ maxWidth: '1100px', width: '100%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '40px' }}>
          {items.map((i) => (
            <div key={i.title} style={{
              background: '#0f172a',
              borderRadius: '40px',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.05)',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
            }}>
              <div style={{ height: '240px', background: 'linear-gradient(45deg, #1e293b, #334155)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '40px', opacity: 0.2 }}>PREVIEW_IMG</span>
              </div>
              <div style={{ padding: '35px' }}>
                <span style={{ color: '#22d3ee', fontSize: '12px', fontWeight: 'bold' }}>{i.tag}</span>
                <h3 style={{ fontSize: '28px', margin: '10px 0' }}>{i.title}</h3>
                <p style={{ color: '#94a3b8', lineHeight: '1.6', marginBottom: '25px' }}>{i.desc}</p>
                <button style={{ background: 'none', border: '1px solid #22d3ee', color: '#22d3ee', padding: '10px 25px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                  VIEW CASE STUDY
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}