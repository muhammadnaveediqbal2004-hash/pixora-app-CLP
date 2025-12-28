export default function Navbar({ user, onLogout, onGoHome, onGoProfile }) {
  const handleProfileClick = () => {
    console.log("Profile button clicked!");
    onGoProfile();
  };

  return (
    <nav className="navbar">
      <h2 onClick={onGoHome} style={{ cursor: 'pointer' }}>PIXORA</h2>
      <div className="nav-links">
        <button onClick={onGoHome} className="nav-btn-text">Home</button>
        {/* Using a function here to help us debug */}
        <button onClick={handleProfileClick} className="nav-btn-text">Profile</button>
        <span className="user-badge">{user}</span>
        <button onClick={onLogout} className="logout-link">Logout</button>
      </div>
    </nav>
  );
}