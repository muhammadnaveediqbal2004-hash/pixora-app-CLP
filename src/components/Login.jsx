export default function Login({ onLogin }) {
  return (
    <div className="auth-screen">
      <div className="auth-card">
        <h1 className="auth-logo">PIXORA</h1>
        <p className="auth-subtitle">Creative Community Platform</p>
        
        <form className="auth-form" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <div className="input-group">
            <input type="text" placeholder="Username" required className="auth-input" />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Password" required className="auth-input" />
          </div>
          <button type="submit" className="primary-btn auth-btn">Enter Pixora</button>
        </form>
        
        <p className="auth-footer">PIXORA - 2025</p>
      </div>
    </div>
  );
}