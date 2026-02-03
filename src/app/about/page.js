"use client";

export default function About() {
  const timeline = [
    { year: '2023', task: 'Started Web Dev journey', detail: 'เริ่มต้นศึกษาพื้นฐาน HTML, CSS และ JavaScript อย่างจริงจัง' },
    { year: '2024', task: 'Mastered Next.js & UI Design', detail: 'ก้าวเข้าสู่การสร้าง Modern Web ด้วย React Ecosystem และการออกแบบ User Interface' },
    { year: '2025', task: 'Full-stack Freelancing', detail: 'รับงานพัฒนาเว็บไซต์แบบครบวงจร เน้นประสิทธิภาพและความสวยงาม' }
  ];

  // ชื่อไฟล์ของคุณจากระบบ (ใช้ decode เพื่อให้ Browser อ่านออกแน่นอน)
  const imagePath = "/img/DSC00920-1.jpg";

  return (
    <main style={{ 
      minHeight: '100vh', 
      padding: '160px 20px 80px 20px', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      background: 'radial-gradient(circle at 0% 0%, rgba(34, 211, 238, 0.05) 0%, transparent 40%)'
    }}>
      <div style={{ maxWidth: '1000px', width: '100%' }}>
        
        {/* Header ส่วนหัวหน้า About */}
        <div style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '64px', fontWeight: '900', marginBottom: '10px', letterSpacing: '-2px' }}>
            STORY<span style={{ color: '#22d3ee' }}>.</span>
          </h2>
          <div style={{ width: '60px', height: '4px', background: '#22d3ee', borderRadius: '10px', marginBottom: '20px' }}></div>
          <p style={{ color: '#94a3b8', fontSize: '18px', maxWidth: '600px', lineHeight: '1.6' }}>
            ผมคือนักพัฒนาที่หลงใหลในการผสมผสานระหว่าง <span style={{color: '#fff'}}>ศิลปะ</span> และ <span style={{color: '#fff'}}>เทคโนโลยี</span> เพื่อสร้างสรรค์ผลงานที่แตกต่าง
          </p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', alignItems: 'start' }}>
          
          {/* ฝั่งซ้าย: รูปภาพพร้อมกรอบดีไซน์ใหม่ (แก้ปัญหาภาพไม่ขึ้น) */}
          <div style={{ position: 'relative' }}>
            <div style={{ 
              background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)', 
              padding: '20px', 
              borderRadius: '40px', 
              border: '1px solid rgba(255,255,255,0.1)',
              boxShadow: '0 30px 60px -12px rgba(0,0,0,0.5)'
            }}>
              <div style={{ 
                borderRadius: '25px', 
                overflow: 'hidden', 
                aspectRatio: '3/4',
                background: '#0f172a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img 
                  src={imagePath} 
                  alt="My Profile" 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    filter: 'grayscale(100%) brightness(0.9)',
                    transition: 'all 0.5s ease'
                  }}
                  // ดัก Error ถ้าภาพไม่ขึ้นให้แสดง Placeholder
                  onError={(e) => {
                    e.currentTarget.src = "https://via.placeholder.com/400x600?text=Profile+Image";
                    console.log("Image load failed, check path/filename");
                  }}
                  onMouseOver={(e) => e.currentTarget.style.filter = 'grayscale(0%) brightness(1)'}
                  onMouseOut={(e) => e.currentTarget.style.filter = 'grayscale(100%) brightness(0.9)'}
                />
              </div>
            </div>
            {/* ตกแต่งด้วยกรอบนีออนหลังรูป */}
            <div style={{ position: 'absolute', top: '20px', left: '20px', right: '-10px', bottom: '-10px', border: '1px solid rgba(34, 211, 238, 0.3)', borderRadius: '40px', zIndex: -1 }}></div>
          </div>
          
          {/* ฝั่งขวา: Timeline รายละเอียด */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {timeline.map((item, idx) => (
              <div key={idx} style={{ 
                padding: '30px', 
                background: 'rgba(255,255,255,0.02)', 
                borderRadius: '30px',
                border: '1px solid rgba(255,255,255,0.05)',
                transition: 'transform 0.3s ease',
                cursor: 'default'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateX(10px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateX(0px)'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                  <span style={{ 
                    padding: '4px 12px', 
                    background: 'rgba(34, 211, 238, 0.1)', 
                    color: '#22d3ee', 
                    borderRadius: '8px', 
                    fontSize: '12px', 
                    fontWeight: '900' 
                  }}>{item.year}</span>
                  <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
                </div>
                <h4 style={{ margin: '0 0 10px 0', fontSize: '22px', fontWeight: '800' }}>{item.task}</h4>
                <p style={{ margin: 0, color: '#64748b', fontSize: '15px', lineHeight: '1.6' }}>{item.detail}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}