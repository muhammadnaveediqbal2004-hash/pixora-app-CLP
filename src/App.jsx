import { useState } from 'react';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Post from './components/Post';
import './App.css';

function App() {
  const [view, setView] = useState('login'); 
  const [showImageInput, setShowImageInput] = useState(false);
  const [user, setUser] = useState({ name: 'CreativeDev', bio: 'Digital Artist & Game Developer' });
  
  const [posts, setPosts] = useState([
    { 
      id: 1, 
      user: 'ArtStation_Pro', 
      content: 'Working on a new 3D environment!', 
      image: 'https://placehold.co/600x400/262626/666666?text=3D+Environment', 
      comments: [] 
    }
  ]);

  const handleCreatePost = () => {
    const textVal = document.getElementById('postText').value;
    const urlVal = document.getElementById('imageURL')?.value || ""; 

    if (!textVal) return;

    const newPost = {
      id: Date.now(),
      user: user.name,
      content: textVal,
      // If no URL, use a simple empty placeholder
      image: urlVal || 'https://placehold.co/600x400/262626/333333?text= ',
      comments: []
    };

    setPosts([newPost, ...posts]);
    document.getElementById('postText').value = '';
    setShowImageInput(false);
  };

  const deletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id));
  };

  if (view === 'login') {
    return <Login onLogin={() => setView('home')} />;
  }

  const userPosts = posts.filter(p => p.user === user.name);

  return (
    <div className="app">
      <Navbar 
        user={user.name} 
        onLogout={() => setView('login')} 
        onGoHome={() => setView('home')} 
        onGoProfile={() => setView('profile')} 
      />
      
      <main className="container">
        {view === 'home' && (
          <div className="feed">
            <div className="create-post">
              <textarea id="postText" placeholder="Describe your masterpiece..."></textarea>
              
              <div className="post-actions">
                {!showImageInput ? (
                  <button className="secondary-btn" onClick={() => setShowImageInput(true)}>
                    + Add Image
                  </button>
                ) : (
                  <input 
                    type="text" 
                    id="imageURL" 
                    placeholder="Paste link..." 
                    className="manual-input"
                    autoFocus
                  />
                )}
                
                <button className="primary-btn" onClick={handleCreatePost}>Publish</button>
              </div>
            </div>
            
            {posts.map(p => (
              <div key={p.id} className="post-wrapper">
                <Post post={p} />
                {p.user === user.name && (
                  <button className="delete-btn" onClick={() => deletePost(p.id)}>Delete Post</button>
                )}
              </div>
            ))}
          </div>
        )}

        {view === 'profile' && (
          <div className="profile-container">
            <div className="profile-hero">
              <div className="profile-avatar-large">{user.name[0]}</div>
              <h1>{user.name}</h1>
              <p>{user.bio}</p>
              <div className="profile-stats">
                <div><strong>{userPosts.length}</strong> <br/>Works</div>
                <div><strong>1.2k</strong> <br/>Followers</div>
                <div><strong>450</strong> <br/>Following</div>
              </div>
            </div>

            <div style={{ marginTop: '40px' }}>
              <h2 className="gallery-title">Portfolio Gallery</h2>
              <div className="profile-grid">
                {userPosts.map(p => (
                  <div key={p.id} className="post-wrapper">
                    <Post post={p} />
                    <button className="delete-btn" onClick={() => deletePost(p.id)}>Delete</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;