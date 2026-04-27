import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import API from "../api/axios";

function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/blogs")
      .then((res) => setBlogs(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box>
      <Box sx={{ background: "linear-gradient(135deg, #1565C0, #0D47A1)", py: 8, color: "#fff", textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Health Blog
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Stay informed with the latest health tips and medical news
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        {loading ? (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <CircularProgress />
          </Box>
        ) : blogs.length === 0 ? (
          <Typography textAlign="center" color="text.secondary" variant="h6">
            No blog posts yet. Check back soon!
          </Typography>
        ) : (
          <Grid container spacing={3}>
            {blogs.map((blog) => (
              <Grid key={blog._id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card sx={{ height: "100%", display: "flex", flexDirection: "column", transition: "transform 0.2s", "&:hover": { transform: "translateY(-4px)" } }}>
                  {blog.image ? (
                    <CardMedia
                      component="img"
                      height="200"
                      image={`${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"}${blog.image}`}
                      alt={blog.title}
                    />
                  ) : (
                    <Box sx={{ height: 200, bgcolor: "primary.light", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Typography variant="h3" sx={{ color: "#fff", opacity: 0.5 }}>
                        BK
                      </Typography>
                    </Box>
                  )}
                  <CardContent sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
                    <Box sx={{ mb: 1 }}>
                      <Chip label={blog.category} size="small" color="primary" variant="outlined" />
                    </Box>
                    <Typography variant="h6" fontWeight={600} gutterBottom>
                      {blog.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, mb: 2 }}>
                      {blog.excerpt || blog.content.substring(0, 120) + "..."}
                    </Typography>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(blog.createdAt).toLocaleDateString()}
                      </Typography>
                      <Button component={Link} to={`/blog/${blog._id}`} size="small">
                        Read More
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
}

function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/blogs/${id}`)
      .then((res) => setBlog(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Box sx={{ textAlign: "center", py: 16 }}><CircularProgress /></Box>;
  if (!blog) return <Box sx={{ textAlign: "center", py: 16 }}><Typography>Blog post not found.</Typography></Box>;

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Button component={Link} to="/blog" startIcon={<ArrowBackIcon />} sx={{ mb: 3 }}>
        Back to Blog
      </Button>
      {blog.image && (
        <Box
          component="img"
          src={`${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"}${blog.image}`}
          alt={blog.title}
          sx={{ width: "100%", borderRadius: 2, mb: 3, maxHeight: 400, objectFit: "cover" }}
        />
      )}
      <Box sx={{ mb: 2 }}>
        <Chip label={blog.category} color="primary" size="small" />
      </Box>
      <Typography variant="h3" fontWeight={700} gutterBottom>
        {blog.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        By {blog.author} &bull; {new Date(blog.createdAt).toLocaleDateString()}
      </Typography>
      <Typography variant="body1" sx={{ lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
        {blog.content}
      </Typography>
    </Container>
  );
}

export default function Blog() {
  const { id } = useParams();
  return id ? <BlogDetail /> : <BlogList />;
}
