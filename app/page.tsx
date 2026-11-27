export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #e0f2fe 0%, #fef3c7 30%, #dcfce7 60%, #fce7f3 100%)', fontFamily: 'Arial, sans-serif' }}>
      
      {/* TOP BAR */}
      <div style={{ background: '#14532d', padding: '12px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>NIS-21 CARECIRCLE</span>
        <div style={{ display: 'flex', gap: '10px' }}>
          <a href="/login" style={{ background: 'white', color: '#14532d', padding: '8px 18px', borderRadius: '20px', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Login</a>
          <a href="/register" style={{ background: '#f59e0b', color: 'white', padding: '8px 18px', borderRadius: '20px', textDecoration: 'none', fontWeight: 'bold', fontSize: '13px' }}>Register</a>
        </div>
      </div>

      {/* MAIN CENTER SECTION */}
      <div style={{ textAlign: 'center', padding: '60px 20px 30px 20px' }}>
        <p style={{ color: '#063619', fontWeight: 'bold', letterSpacing: '3px', fontSize: '14px', margin: '0 0 10px 0' }}>NIGERIA IMMIGRATION SERVICE</p>
        <p style={{ color: '#666', fontSize: '13px', letterSpacing: '2px', margin: '0 0 25px 0' }}>GOMBE STATE COMMAND</p>

        {/* VERY BIG TITLE */}
        <h1 style={{ fontSize: '72px', lineHeight: '1', margin: '0', fontWeight: '900' }}>
          <span style={{ color: '#127235' }}>NIS-21</span><br />
          <span style={{ background: 'linear-gradient(90deg, #16a34a, #f59e0b, #dc2626, #2563eb, #9333ea)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>CARECIRCLE</span>
        </h1>

        <h2 style={{ fontSize: '28px', color: '#14532d', margin: '25px 0 10px 0' }}>We Care For Each Other.<br />Humanity, Care, and Support.</h2>
        <p style={{ color: '#555', fontSize: '16px', maxWidth: '600px', margin: '0 auto 30px auto', lineHeight: '1.6' }}>
          Caring for all NIS-21 Officers and their families in Gombe State.
          Together we support each other in health, welfare, and unity.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <a href="/register" style={{ background: '#14532d', color: 'white', padding: '13px 30px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold' }}>Get Started</a>
          <a href="/login" style={{ background: 'white', color: '#14532d', padding: '13px 30px', borderRadius: '30px', textDecoration: 'none', fontWeight: 'bold', border: '2px solid #14532d' }}>Meet Us</a>
        </div>
      </div>

      {/* 3 CARDS - ALL ENGLISH */}
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap', padding: '30px 20px 60px 20px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '22px', width: '260px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', textAlign: 'left' }}>
          <div style={{ fontSize: '28px' }}>❤️</div>
          <h3 style={{ color: '#14532d', margin: '10px 0 5px 0' }}>Health</h3>
          <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.5', margin: 0 }}>We look after the health and wellbeing of all officers and their families.</p>
        </div>
        <div style={{ background: 'white', borderRadius: '16px', padding: '22px', width: '260px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', textAlign: 'left' }}>
          <div style={{ fontSize: '28px' }}>🤝</div>
          <h3 style={{ color: '#14532d', margin: '10px 0 5px 0' }}>Financial Support</h3>
          <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.5', margin: 0 }}>We contribute together to support each other in times of need.</p>
        </div>
        <div style={{ background: 'white', borderRadius: '16px', padding: '22px', width: '260px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', textAlign: 'left' }}>
          <div style={{ fontSize: '28px' }}>🛡️</div>
          <h3 style={{ color: '#14532d', margin: '10px 0 5px 0' }}>Protection</h3>
          <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.5', margin: 0 }}>We stand together for the safety and welfare of all members.</p>
        </div>
      </div>

      <p style={{ textAlign: 'center', color: '#888', fontSize: '12px', paddingBottom: '30px', margin: 0 }}>© 2026 NIS-21 CareCircle - Gombe State Command. All rights reserved.</p>
    </div>
  );
}
