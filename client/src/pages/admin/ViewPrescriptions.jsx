import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Button,
  AppBar,
  Toolbar,
  MenuItem,
  Select,
  Alert,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import API from "../../api/axios";

export default function ViewPrescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [alert, setAlert] = useState({ type: "", message: "" });

  const fetchPrescriptions = () => {
    API.get("/prescriptions").then((res) => setPrescriptions(res.data)).catch(() => {});
  };

  useEffect(() => { fetchPrescriptions(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/prescriptions/${id}/status`, { status });
      fetchPrescriptions();
    } catch {
      setAlert({ type: "error", message: "Failed to update status." });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this prescription?")) return;
    try {
      await API.delete(`/prescriptions/${id}`);
      fetchPrescriptions();
    } catch {
      setAlert({ type: "error", message: "Failed to delete." });
    }
  };

  const baseUrl = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000";

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F5F7FA" }}>
      <AppBar position="static" sx={{ bgcolor: "#0D47A1" }}>
        <Toolbar>
          <LocalHospitalIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Prescription Uploads
          </Typography>
          <Button color="inherit" component={Link} to="/admin">
            Dashboard
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Button component={Link} to="/admin" startIcon={<ArrowBackIcon />} sx={{ mb: 3 }}>
          Back
        </Button>

        {alert.message && (
          <Alert severity={alert.type} sx={{ mb: 2 }} onClose={() => setAlert({ type: "", message: "" })}>
            {alert.message}
          </Alert>
        )}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Patient</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Phone</strong></TableCell>
                <TableCell><strong>Notes</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell align="right"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {prescriptions.map((p) => (
                <TableRow key={p._id}>
                  <TableCell>{p.patientName}</TableCell>
                  <TableCell>{p.email}</TableCell>
                  <TableCell>{p.phone}</TableCell>
                  <TableCell>{p.notes || "—"}</TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      value={p.status}
                      onChange={(e) => updateStatus(p._id, e.target.value)}
                      sx={{ minWidth: 120 }}
                    >
                      <MenuItem value="pending">Pending</MenuItem>
                      <MenuItem value="processing">Processing</MenuItem>
                      <MenuItem value="completed">Completed</MenuItem>
                    </Select>
                  </TableCell>
                  <TableCell>{new Date(p.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell align="right">
                    <IconButton
                      color="primary"
                      component="a"
                      href={`${baseUrl}${p.file}`}
                      target="_blank"
                      title="View file"
                    >
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(p._id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {prescriptions.length === 0 && (
                <TableRow><TableCell colSpan={7} align="center">No prescriptions yet</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </Box>
  );
}
