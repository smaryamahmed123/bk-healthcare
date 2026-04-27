import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Alert,
  CircularProgress,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import API from "../api/axios";

export default function Prescription() {
  const [form, setForm] = useState({ patientName: "", email: "", phone: "", notes: "" });
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setStatus({ type: "error", message: "Please upload a prescription file" });
      return;
    }
    setSubmitting(true);
    setStatus({ type: "", message: "" });
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, val]) => formData.append(key, val));
      formData.append("file", file);
      await API.post("/prescriptions", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus({ type: "success", message: "Prescription uploaded successfully! We will process your order shortly." });
      setForm({ patientName: "", email: "", phone: "", notes: "" });
      setFile(null);
    } catch (err) {
      setStatus({ type: "error", message: "Failed to upload. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      <Box sx={{ background: "linear-gradient(135deg, #2E7D32, #1B5E20)", py: 8, color: "#fff", textAlign: "center" }}>
        <Container maxWidth="md">
          <MedicalServicesIcon sx={{ fontSize: 48, mb: 1 }} />
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Prescription Upload & Medicine Order
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Upload your prescription and we'll prepare your medicines
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: 8 }}>
        {/* How It Works */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          {[
            { step: "1", title: "Upload", desc: "Upload a clear photo of your prescription" },
            { step: "2", title: "Review", desc: "Our pharmacist reviews your prescription" },
            { step: "3", title: "Deliver", desc: "Medicines prepared and ready for pickup" },
          ].map((s, i) => (
            <Grid key={i} size={{ xs: 12, md: 4 }}>
              <Box sx={{ textAlign: "center" }}>
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    bgcolor: "secondary.main",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mx: "auto",
                    mb: 1,
                    fontSize: 24,
                    fontWeight: 700,
                  }}
                >
                  {s.step}
                </Box>
                <Typography variant="h6" fontWeight={600}>
                  {s.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {s.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Card>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" fontWeight={600} gutterBottom>
              Upload Your Prescription
            </Typography>
            {status.message && (
              <Alert severity={status.type} sx={{ mb: 3 }}>
                {status.message}
              </Alert>
            )}
            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth required label="Patient Name" name="patientName" value={form.patientName} onChange={handleChange} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth required type="email" label="Email" name="email" value={form.email} onChange={handleChange} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField fullWidth required label="Phone Number" name="phone" value={form.phone} onChange={handleChange} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Button
                    variant="outlined"
                    component="label"
                    fullWidth
                    startIcon={<CloudUploadIcon />}
                    sx={{ height: 56 }}
                  >
                    {file ? file.name : "Upload Prescription *"}
                    <input type="file" hidden accept="image/*,.pdf" onChange={(e) => setFile(e.target.files[0])} />
                  </Button>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <TextField fullWidth multiline rows={3} label="Additional Notes (Optional)" name="notes" value={form.notes} onChange={handleChange} />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Button type="submit" variant="contained" color="secondary" size="large" fullWidth disabled={submitting} sx={{ py: 1.5 }}>
                    {submitting ? <CircularProgress size={24} /> : "Submit Prescription"}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
