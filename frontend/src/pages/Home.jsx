import { useEffect, useState } from "react";
import api from "../api/axios";

function Home() {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const res = await api.get("/posts");
      setPosts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <header style={styles.header}>
        <h2 style={styles.logo}>Pinterest Clone</h2>
      </header>

      {/* MASONRY GRID */}
      <div style={styles.grid}>
        {posts.map((post) => (
          <div key={post.id} style={styles.card}>
            <img
              src={`http://localhost:5000${post.imageUrl}`}
              alt={post.title}
              style={styles.image}
            />

            <div style={styles.content}>
              <h4 style={styles.title}>{post.title}</h4>
              <p style={styles.desc}>{post.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    background: "#fff",
    minHeight: "100vh",
  },

  header: {
    padding: "15px 30px",
    borderBottom: "1px solid #eee",
    position: "sticky",
    top: 0,
    background: "white",
    zIndex: 10,
  },

  logo: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "bold",
  },

  grid: {
    columnCount: 4,
    columnGap: "15px",
    padding: "20px",
  },

  card: {
    breakInside: "avoid",
    marginBottom: "15px",
    borderRadius: "16px",
    overflow: "hidden",
    background: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    transition: "transform 0.2s ease",
    cursor: "pointer",
  },

  image: {
    width: "100%",
    display: "block",
  },

  content: {
    padding: "10px",
  },

  title: {
    margin: 0,
    fontSize: "14px",
    fontWeight: "600",
  },

  desc: {
    margin: "5px 0 0",
    fontSize: "12px",
    color: "#555",
  },
};

export default Home;