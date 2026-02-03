export default function Skills() {
  const skills = [
    { name: 'Frontend', tools: ['Next.js', 'React', 'Tailwind'], level: '90%' },
    { name: 'Backend', tools: ['Node.js', 'Prisma', 'PostgreSQL'], level: '75%' },
    { name: 'Design', tools: ['Figma', 'Framer'], level: '85%' }
  ];

  return (
    <main style={{ minHeight: '100vh', padding: '140px 20px', display: 'flex', justifyContent: 'center' }}>
      <div style={{ maxWidth: '1000px', width: '100%' }}>
        <h2 style={{ fontSize: '56px', fontWeight: '900', textAlign: 'center', marginBottom: '60px' }}>TECH_STACK</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px' }}>
          {skills.map((s) => (
            <div key={s.name} style={{
              background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
              padding: '40px', borderRadius: '35px', border: '1px solid rgba(255,255,255,0.1)'
            }}>
              <h3 style={{ fontSize: '24px', color: '#22d3ee', margin: '0 0 10px 0' }}>{s.name}</h3>
              <div style={{ marginBottom: '20px', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '10px' }}>
                <div style={{ width: s.level, height: '100%', background: '#22d3ee', borderRadius: '10px', boxShadow: '0 0 10px #22d3ee' }}></div>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {s.tools.map(t => <span key={t} style={{ fontSize: '12px', padding: '5px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}