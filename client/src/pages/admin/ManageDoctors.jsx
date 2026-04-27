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

const emptyForm = { name: "", specialty: "", qualification: "", experience: "", bio: "", available: "true" };

export default function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState(null);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const fetchDoctors = () => {
    API.get("/doctors").then((res) => setDoctors(res.data)).catch(() => {});
  };

  useEffect(() => { fetchDoctors(); }, []);

  const handleOpen = (doc = null) => {
    if (doc) {
      setEditing(doc._id);
      setForm({
        name: doc.name,
        specialty: doc.specialty,
        qualification: doc.qualification,
        experience: doc.experience,
        bio: doc.bio || "",
        available: doc.available ? "true" : "false",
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
        await API.put(`/doctors/${editing}`, formData, { headers: { "Content-Type": "multipart/form-data" } });
        setAlert({ type: "success", message: "Doctor updated!" });
      } else {
        await API.post("/doctors", formData, { headers: { "Content-Type": "multipart/form-data" } });
        setAlert({ type: "success", message: "Doctor added!" });
      }
      setOpen(false);
      fetchDoctors();
    } catch {
      setAlert({ type: "error", message: "Failed to save doctor." });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this doctor?")) return;
    try {
      await API.delete(`/doctors/${id}`);
      setAlert({ type: "success", message: "Doctor deleted." });
      fetchDoctors();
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
            Manage Doctors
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
            Add Doctor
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
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Specialty</strong></TableCell>
                <TableCell><strong>Qualification</strong></TableCell>
                <TableCell><strong>Experience</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell align="right"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {doctors.map((doc) => (
                <TableRow key={doc._id}>
                  <TableCell>{doc.name}</TableCell>
                  <TableCell>{doc.specialty}</TableCell>
                  <TableCell>{doc.qualification}</TableCell>
                  <TableCell>{doc.experience}</TableCell>
                  <TableCell>
                    <Chip label={doc.available ? "Available" : "Unavailable"} color={doc.available ? "success" : "default"} size="small" />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton color="primary" onClick={() => handleOpen(doc)}><EditIcon /></IconButton>
                    <IconButton color="error" onClick={() => handleDelete(doc._id)}><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {doctors.length === 0 && (
                <TableRow><TableCell colSpan={6} align="center">No doctors yet</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editing ? "Edit Doctor" : "Add New Doctor"}</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth required label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField fullWidth required label="Specialty" value={form.specialty} onChange={(e) => setForm({ ...form, specialty: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField fullWidth required label="Qualification" value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField fullWidth required label="Experience" placeholder="e.g. 10 years" value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField fullWidth select label="Available" value={form.available} onChange={(e) => setForm({ ...form, available: e.target.value })}>
                <MenuItem value="true">Available</MenuItem>
                <MenuItem value="false">Unavailable</MenuItem>
              </TextField>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField fullWidth multiline rows={2} label="Bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Button variant="outlined" component="label" fullWidth>
                {image ? image.name : "Upload Photo"}
                <input type="file" hidden accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
              </Button>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSubmit}>
            {editing ? "Update" : "Add"} Doctor
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
