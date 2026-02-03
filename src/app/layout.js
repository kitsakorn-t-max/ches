"use client";
import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  
  const navItems = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "SKILLS", path: "/skills" },
    { name: "PROJECTS", path: "/projects" },
    { name: "CONTACT", path: "/contact" },
  ];

  return (
    <html lang="en">
      <body style={{ 
        margin: 0, 
        backgroundColor: '#020617', 
        fontFamily: "'Inter', sans-serif",
        color: '#f8fafc',
        overflowX: 'hidden'
      }}>
        <header style={{
          position: 'fixed', top: '0', left: '0', right: '0',
          display: 'flex', justifyContent: 'center', zIndex: 100, padding: '25px'
        }}>
          <nav style={{
            background: 'rgba(15, 23, 42, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '8px 12px',
            borderRadius: '100px',
            display: 'flex',
            gap: '8px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
          }}>
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link key={item.name} href={item.path} style={{
                  padding: '10px 20px',
                  borderRadius: '100px',
                  fontSize: '11px',
                  fontWeight: '700',
                  textDecoration: 'none',
                  letterSpacing: '1px',
                  transition: 'all 0.3s ease',
                  // ฟังก์ชันกรอบแสดงเมื่อกดไปหน้านั้น
                  color: isActive ? '#fff' : '#64748b',
                  background: isActive ? 'rgba(34, 211, 238, 0.1)' : 'transparent',
                  border: isActive ? '1px solid #22d3ee' : '1px solid transparent',
                  boxShadow: isActive ? '0 0 15px rgba(34, 211, 238, 0.3)' : 'none',
                }}>
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}