import React, { useState, useEffect } from "react";
import API from "../../services/api";
import PortalLayout from "../../components/PortalLayout";
import {
  MessageIcon,
  SearchIcon,
  SendIcon,
  ThumbsUpIcon,
} from "../../components/Icons";

export default function ParentForum() {
  const [posts, setPosts] = useState([]);
  const [newQuestion, setNewQuestion] = useState("");
  const [selectedTag, setSelectedTag] = useState("Sensory Gear");
  const [searchQuery, setSearchQuery] = useState("");
  const [replyInputs, setReplyInputs] = useState({});
  const [loading, setLoading] = useState(true);

  const tags = [
    "Sensory Gear",
    "Routine & Sleep",
    "Nutrition & Diet",
    "School & IEP",
    "General Support",
  ];

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/forum");
      setPosts(res.data || []);
    } catch (err) {
      console.error("Failed to fetch forum posts:", err);
    } finally {
      setLoading(false);
    }
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    try {
      const res = await API.post("/forum", {
        tag: selectedTag,
        question: newQuestion.trim(),
      });
      setPosts([res.data, ...posts]);
      setNewQuestion("");
    } catch (err) {
      console.error("Failed to publish post:", err);
    }
  };

  const handleLike = async (id) => {
    try {
      const res = await API.put(`/forum/${id}/like`);
      setPosts(
        posts.map((post) =>
          post.id === id ? { ...post, likes: res.data.likes } : post
        )
      );
    } catch (err) {
      console.error("Failed to update likes:", err);
    }
  };

  const handleReplySubmit = async (postId) => {
    const text = replyInputs[postId];
    if (!text || !text.trim()) return;
    try {
      const res = await API.post(`/forum/${postId}/reply`, {
        text: text.trim(),
      });
      setPosts(
        posts.map((post) =>
          post.id === postId
            ? { ...post, replies: [...(post.replies || []), res.data] }
            : post
        )
      );
      setReplyInputs({ ...replyInputs, [postId]: "" });
    } catch (err) {
      console.error("Failed to submit reply:", err);
    }
  };

  const filteredPosts = posts.filter(
    (post) =>
      post.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PortalLayout
      title="Anonymous Parent Forum"
      subtitle="Share tips, ask questions, and connect with other caregivers safely and anonymously."
      sectionLabel="Parent Workspace"
      accent="parent"
      backTo="/?role=parent"
      maxWidth="max-w-5xl"
    >
      <div className="space-y-8">
        {/* New Post Composer */}
        <div className="pt-panel p-6 md:p-8 border-t-4 border-t-[#1B998B] space-y-4">
          <div className="flex items-center justify-between border-b border-[#ece6dc] pb-4">
            <h2 className="text-lg font-normal text-[#1b3147] flex items-center gap-2">
              <MessageIcon className="w-5 h-5 text-[#1B998B]" />
              <span>Start a Discussion</span>
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#ECF9F6] text-[#148275] border border-[#BEE7DE]">
              Anonymous Posting
            </span>
          </div>

          <form onSubmit={handlePostSubmit} className="space-y-4">
            <textarea
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="Ask a question or share practical tips anonymously..."
              className="pt-input resize-none h-24"
            />
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <label className="text-xs text-[#536373]">Topic</label>
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="pt-input py-2 w-auto"
                >
                  {tags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#1B998B] hover:bg-[#148275] text-white text-sm transition-colors"
              >
                <SendIcon className="w-4 h-4" />
                <span>Post Anonymously</span>
              </button>
            </div>
          </form>
        </div>

        {/* Search Input */}
        <div className="relative">
          <SearchIcon className="w-4 h-4 text-[#718090] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topics, questions, or tags..."
            className="pt-input pl-10"
          />
        </div>

        {/* Threads List */}
        {loading ? (
          <div className="bg-[#EEF7FA] border border-[#C3E2EE] rounded-md p-12 text-center">
            <p className="text-xs text-[#536373]">
              Loading discussions from database...
            </p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="bg-[#EEF7FA] border border-[#C3E2EE] rounded-md p-12 text-center">
            <h3 className="text-sm font-normal text-[#1b3147]">
              No Discussions Found
            </h3>
            <p className="text-xs text-[#536373] mt-1">
              Start the first conversation or try another search term.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="pt-panel p-6 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-xs bg-[#EEF7FA] text-[#167996] border border-[#C3E2EE] mb-2">
                      {post.tag}
                    </span>
                    <h3 className="text-base font-medium text-[#1b3147]">
                      {post.question}
                    </h3>
                    <p className="text-xs text-[#718090] mt-1">
                      {post.author} · {post.time}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLike(post.id)}
                    className="inline-flex items-center gap-1.5 text-xs text-[#536373] bg-[#faf7f2] border border-[#e4ded3] hover:border-[#1B3147] hover:text-[#1B3147] px-3 py-1.5 rounded-md transition-colors shrink-0"
                  >
                    <ThumbsUpIcon className="w-3.5 h-3.5" />
                    <span>{post.likes}</span>
                  </button>
                </div>

                {post.replies && post.replies.length > 0 && (
                  <div className="pl-4 border-l-2 border-[#C3E2EE] space-y-2.5 pt-1">
                    {post.replies.map((reply) => (
                      <div
                        key={reply.id}
                        className="bg-[#faf7f2] border border-[#ece6dc] p-3.5 rounded-md space-y-1"
                      >
                        <p className="text-xs font-medium text-[#1b3147] flex flex-wrap items-center gap-2">
                          <span>{reply.author}</span>
                          {reply.isOfficial && (
                            <span className="bg-[#ECF9F6] text-[#148275] border border-[#BEE7DE] text-[11px] px-2 py-0.5 rounded-full">
                              Official Mentor
                            </span>
                          )}
                          <span className="text-[#718090] font-normal">
                            · {reply.time}
                          </span>
                        </p>
                        <p className="text-sm text-[#536373]">{reply.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={replyInputs[post.id] || ""}
                    onChange={(e) =>
                      setReplyInputs({
                        ...replyInputs,
                        [post.id]: e.target.value,
                      })
                    }
                    placeholder="Write an anonymous reply..."
                    className="pt-input py-2 text-xs flex-1"
                  />
                  <button
                    type="button"
                    onClick={() => handleReplySubmit(post.id)}
                    className="pt-btn-solid py-2 px-4 text-xs"
                  >
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </PortalLayout>
  );
}
