import React, { useState } from "react";

function PostComposer() {
  const [postText, setPostText] = useState("");
  const [platform, setPlatform] = useState("Instagram");
  const [scheduleTime, setScheduleTime] = useState("");

  const publishPost = () => {
    if (postText.trim() === "") {
      alert("Please write something before publishing!");
      return;
    }

    alert(`Post published successfully on ${platform}!`);
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1>Post Composer</h1>

        <textarea
          placeholder="What's on your mind?"
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
          style={styles.textarea}
        />

        <label>Schedule Post</label>
        <input
          type="datetime-local"
          value={scheduleTime}
          onChange={(e) => setScheduleTime(e.target.value)}
          style={styles.input}
        />

        <label>Select Platform</label>
        <select
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          style={styles.input}
        >
          <option>Instagram</option>
          <option>Facebook</option>
          <option>Twitter/X</option>
          <option>LinkedIn</option>
        </select>

        <button onClick={publishPost} style={styles.button}>
          Publish Post
        </button>

        <h2>Post Preview</h2>

        <div style={styles.preview}>
          <p>
            {postText || "Your post preview will appear here..."}
          </p>
          <small>Platform: {platform}</small>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f2f4f7",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  container: {
    backgroundColor: "white",
    width: "450px",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },

  textarea: {
    width: "100%",
    height: "120px",
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    resize: "none",
    marginBottom: "15px",
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0 15px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
  },

  preview: {
    marginTop: "10px",
    padding: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    backgroundColor: "#fafafa",
  },
};

export default PostComposer;