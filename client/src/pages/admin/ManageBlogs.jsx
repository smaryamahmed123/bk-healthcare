import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Chip,
  Alert,
  AppBar,
  Toolbar,
  MenuItem,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import API from "../../api/axios";

const emptyForm = { title: "", content: "", excerpt: "", author: "Bk Healthcare", category: "General", published: "true" };

export default function ManageBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState(null);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const fetchBlogs = () => {
    API.get("/blogs?all=true").then((res) => setBlogs(res.data)).catch(() => {});
  };

  useEffect(() => { fetchBlogs(); }, []);

  const handleOpen = (blog = null) => {
    if (blog) {
      setEditing(blog._id);
      setForm({
        title: blog.title,
        content: blog.content,
        excerpt: blog.excerpt || "",
        author: blog.author,
        category: blog.category,
        published: blog.published ? "true" : "false",
      });
    } else {
      setEditing(null);
      setForm(emptyForm);
    }
    setImage(null);
    setOpen(true);
  };

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, val]) => formData.append(key, val));
      if (image) formData.append("image", image);

      if (editing) {
        await API.put(`/blogs/${editing}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
        setAlert({ type: "success", message: "Blog updated!" });
      } else {
        await API.post("/blogs", formData, { headers: { "Content-Type": "multipart/form-data" } });
        setAlert({ type: "success", message: "Blog created!" });
      }
      setOpen(false);
      fetchBlogs();
    } catch {
      setAlert({ type: "error", message: "Failed to save blog." });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this blog post?")) return;
    try {
      await API.delete(`/blogs/${id}`);
      setAlert({ type: "success", message: "Blog deleted." });
      fetchBlogs();
    } catch {
      setAlert({ type: "error", message: "Failed to delete." });
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F5F7FA" }}>
      <AppBar position="static" sx={{ bgcolor: "#0D47A1" }}>
        <Toolbar>
          <LocalHospitalIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Manage Blog Posts
          </Typography>
          <Button color="inherit" component={Link} to="/admin">
            Dashboard
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Button component={Link} to="/admin" startIcon={<ArrowBackIcon />}>
            Back
          </Button>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpen()}>
            New Blog Post
          </Button>
        </Box>

        {alert.message && (
          <Alert severity={alert.type} sx={{ mb: 2 }} onClose={() => setAlert({ type: "", message: "" })}>
            {alert.message}
          </Alert>
        )}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Title</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>Author</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell align="right"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {blogs.map((blog) => (
                <TableRow key={blog._id}>
                  <TableCell>{blog.title}</TableCell>
                  <TableCell>{blog.category}</TableCell>
                  <TableCell>{blog.author}</TableCell>
                  <TableCell>
                    <Chip label={blog.published ? "Published" : "Draft"} color={blog.published ? "success" : "default"} size="small" />
                  </TableCell>
                  <TableCell>{new Date(blog.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => handleOpen(blog)}><EditIcon /></IconButton>
                    <IconButton color="error" onClick={() => handleDelete(blog._id)}><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {blogs.length === 0 && (
                <TableRow><TableCell colSpan={6} align="center">No blog posts yet</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>{editing ? "Edit Blog Post" : "New Blog Post"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth required label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField fullWidth label="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField fullWidth label="Author" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth multiline rows={2} label="Excerpt (short summary)" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth required multiline rows={8} label="Content" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField fullWidth select label="Status" value={form.published} onChange={(e) => setForm({ ...form, published: e.target.value })}>
                <MenuItem value="true">Published</MenuItem>
                <MenuItem value="false">Draft</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <Button variant="outlined" component="label" fullWidth sx={{ height: 56 }}>
                {image ? image.name : "Upload Cover Image"}
                <input type="file" hidden accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
              </Button>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            {editing ? "Update" : "Publish"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
