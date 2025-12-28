import { useState } from 'react';

export default function Post({ post }) {
  const [comments, setComments] = useState(post.comments || []);
  const [newComment, setNewComment] = useState("");

  const handleAddComment = (e) => {
    if(e.key === 'Enter' && newComment.trim() !== "") {
      setComments([...comments, newComment]);
      setNewComment("");
    }
  };

  return (
    <div className="post-card">
      <div className="post-header"><strong>@{post.user}</strong></div>
      <img src={post.image} alt="Art" className="post-image" />
      <div className="post-content">
        <p>{post.content}</p>
        <div className="comments-section">
          {comments.map((c, i) => <p key={i} className="comment"><strong>Guest:</strong> {c}</p>)}
          <input 
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={handleAddComment}
            placeholder="Write a comment..." 
          />
        </div>
      </div>
    </div>
  );
}