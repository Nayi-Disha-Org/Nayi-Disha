import React, { useState, useEffect } from 'react';
import { MessageSquare, ThumbsUp, Send, ShieldCheck, Tag, Search, UserX } from 'lucide-react';

const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:4000/api';

export default function ParentForum() {
  const [posts, setPosts] = useState([]);
  const [newQuestion, setNewQuestion] = useState('');
  const [selectedTag, setSelectedTag] = useState('Sensory Gear');
  const [searchQuery, setSearchQuery] = useState('');
  const [replyInputs, setReplyInputs] = useState({});
  const [loading, setLoading] = useState(true);

  const tags = ['Sensory Gear', 'Routine & Sleep', 'Nutrition & Diet', 'School & IEP', 'General Support'];

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch(`${API_URL}/forum`);
      if (res.ok) setPosts(await res.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    try {
      const res = await fetch(`${API_URL}/forum`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tag: selectedTag, question: newQuestion })
      });
      if (res.ok) {
        setPosts([await res.json(), ...posts]);
        setNewQuestion('');
      }
    } catch (err) { console.error(err); }
  };

  const handleLike = async (id) => {
    try {
      const res = await fetch(`${API_URL}/forum/${id}/like`, { method: 'PUT' });
      if (res.ok) {
        const data = await res.json();
        setPosts(posts.map(post => post.id === id ? { ...post, likes: data.likes } : post));
      }
    } catch (err) { console.error(err); }
  };

  const handleReplySubmit = async (postId) => {
    const text = replyInputs[postId];
    if (!text || !text.trim()) return;
    try {
      const res = await fetch(`${API_URL}/forum/${postId}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      if (res.ok) {
        const newReply = await res.json();
        setPosts(posts.map(post => post.id === postId ? { ...post, replies: [...post.replies, newReply] } : post));
        setReplyInputs({ ...replyInputs, [postId]: '' });
      }
    } catch (err) { console.error(err); }
  };

  const filteredPosts = posts.filter(post => 
    post.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-gray-800">Anonymous Parent Forum</h1>
            <span className="bg-green-100 text-green-700 text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
              <UserX className="w-3 h-3" /> 100% Anonymous
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1">Share tips, ask questions, and connect with other caregivers safely.</p>
        </div>
        <ShieldCheck className="w-10 h-10 text-emerald-500 opacity-80" />
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 space-y-4">
        <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-indigo-600" /> Start a Discussion
        </h2>
        <form onSubmit={handlePostSubmit} className="space-y-3">
          <textarea
            value={newQuestion}
            onChange={(e) => setNewQuestion(e.target.value)}
            placeholder="Ask a question or share advice anonymously..."
            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none text-sm resize-none h-24"
          />
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Tag className="w-4 h-4 text-gray-400" />
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="text-sm border border-gray-200 rounded-lg p-2 bg-gray-50 outline-none"
              >
                {tags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
              </select>
            </div>
            <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded-lg text-sm flex items-center gap-2">
              <Send className="w-4 h-4" /> Post Anonymously
            </button>
          </div>
        </form>
      </div>

      <div className="relative">
        <Search className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search topics, questions, or tags..."
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg bg-white text-sm outline-none"
        />
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-400">Loading discussions from database...</div>
      ) : (
        <div className="space-y-4">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="bg-indigo-50 text-indigo-600 text-xs px-2 py-0.5 rounded font-medium">{post.tag}</span>
                  <h3 className="text-base font-semibold text-gray-800 pt-1">{post.question}</h3>
                  <p className="text-xs text-gray-400">{post.author} • {post.time}</p>
                </div>
                <button onClick={() => handleLike(post.id)} className="flex items-center space-x-1 text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg text-xs">
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>{post.likes}</span>
                </button>
              </div>

              {post.replies && post.replies.length > 0 && (
                <div className="pl-4 border-l-2 border-indigo-100 space-y-2 pt-2">
                  {post.replies.map((reply) => (
                    <div key={reply.id} className="bg-gray-50 p-3 rounded-lg space-y-1">
                      <p className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                        {reply.author}
                        {reply.isOfficial && <span className="bg-blue-100 text-blue-700 text-[10px] px-1.5 py-0.2 rounded">Official Mentor</span>}
                        <span className="text-gray-400 font-normal">• {reply.time}</span>
                      </p>
                      <p className="text-sm text-gray-600">{reply.text}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={replyInputs[post.id] || ''}
                  onChange={(e) => setReplyInputs({ ...replyInputs, [post.id]: e.target.value })}
                  placeholder="Write an anonymous reply..."
                  className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-xs outline-none"
                />
                <button onClick={() => handleReplySubmit(post.id)} className="bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg">
                  Reply
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}