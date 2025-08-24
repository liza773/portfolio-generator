interface BlogPost {
  title: string;
  summary: string;
}

interface BlogProps {
  posts: BlogPost[];
}

const Blog: React.FC<BlogProps> = ({ posts }) => {
  return (
    <section id="blog" style={{ padding: "2rem" }}>
      <h2>Blog</h2>
      {posts.map((post, i) => (
        <div
          key={i}
          style={{
            marginBottom: "1.5rem",
            padding: "1rem",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        >
          <h3>{post.title}</h3>
          <p>{post.summary}</p>
        </div>
      ))}
    </section>
  );
};

export default Blog;
