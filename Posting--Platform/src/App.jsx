import { useState } from "react";

function App() {
  const [posts, setPosts] = useState([]);
  const [username, setUsername] = useState("");
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const addPost = () => {
    if (!username || !caption || !image) return;

    const newPost = {
      username,
      caption,
      image,
      liked: false,
    };

    if (editIndex !== null) {
      const updated = [...posts];
      updated[editIndex] = newPost;
      setPosts(updated);
      setEditIndex(null);
    } else {
      setPosts([newPost, ...posts]);
    }

    setUsername("");
    setCaption("");
    setImage("");
  };

  const deletePost = (index) => {
    setPosts(posts.filter((_, i) => i !== index));
  };

  const editPost = (index) => {
    setUsername(posts[index].username);
    setCaption(posts[index].caption);
    setImage(posts[index].image);
    setEditIndex(index);
  };

  const toggleLike = (index) => {
    const updated = [...posts];
    updated[index].liked = !updated[index].liked;
    setPosts(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-200 to-blue-200 flex flex-col items-center p-6">

      {/* Header */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        📸 Social Feed
      </h1>

      {/* Form */}
      <div className="w-full max-w-md backdrop-blur-lg bg-white/70 p-6 rounded-3xl shadow-xl border border-white/30">

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          type="text"
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="w-full p-3 mb-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="w-full p-3 mb-5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <button
          onClick={addPost}
          className="w-full py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-indigo-500 to-blue-500 hover:from-indigo-600 hover:to-blue-600 transition shadow-md"
        >
          {editIndex !== null ? "Update Post" : "Share Post"}
        </button>
      </div>

      {/* Posts */}
      <div className="w-full max-w-md mt-6">
        {posts.map((post, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg mb-6 overflow-hidden"
          >
            {/* User */}
            <div className="flex items-center gap-3 p-3 border-b">
              <div className="w-10 h-10 rounded-full bg-indigo-400 text-white flex items-center justify-center font-bold">
                {post.username.charAt(0).toUpperCase()}
              </div>
              <span className="font-semibold">{post.username}</span>
            </div>

            {/* Image */}
            <img
              src={post.image}
              alt="post"
              className="w-full h-64 object-cover"
            />

            {/* Caption */}
            <div className="p-4">
              <p className="mb-3 text-gray-700">{post.caption}</p>

              <div className="flex justify-between items-center">
                <div className="flex gap-4 text-lg">
                  <button
                    onClick={() => toggleLike(index)}
                    className={post.liked ? "text-red-500" : "text-gray-500"}
                  >
                    {post.liked ? "❤️" : "🤍"}
                  </button>

                  <button
                    onClick={() => editPost(index)}
                    className="text-yellow-500"
                  >
                    ✏️
                  </button>

                  <button
                    onClick={() => deletePost(index)}
                    className="text-gray-600"
                  >
                    🗑️
                  </button>
                </div>

                {post.liked && (
                  <span className="text-sm text-gray-400">
                    You like this
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;