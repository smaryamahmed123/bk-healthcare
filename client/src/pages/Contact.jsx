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
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import API from "../api/axios";

const contactInfo = [
  { icon: <PhoneIcon />, title: "Phone", detail: "+1 (555) 123-4567" },
  { icon: <EmailIcon />, title: "Email", detail: "info@bkhealthcare.com" },
  { icon: <LocationOnIcon />, title: "Address", detail: "123 Health Street, Medical City, MC 12345" },
  { icon: <AccessTimeIcon />, title: "Hours", detail: "Mon-Sat: 8:00 AM - 8:00 PM" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: "", message: "" });
    try {
      await API.post("/contact", form);
      setStatus({ type: "success", message: "Message sent successfully! We will get back to you soon." });
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ type: "error", message: "Failed to send message. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box>
      <Box sx={{ background: "linear-gradient(135deg, #1565C0, #0D47A1)", py: 8, color: "#fff", textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Contact Us
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            We'd love to hear from you. Get in touch with us today.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={4}>
          {/* Contact Info */}
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h5" fontWeight={600} gutterBottom>
              Get In Touch
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Have a question or need assistance? Reach out to us through any of the following channels.
            </Typography>
            {contactInfo.map((info, i) => (
              <Box key={i} sx={{ display: "flex", gap: 2, mb: 3, alignItems: "flex-start" }}>
                <Box sx={{ color: "primary.main", mt: 0.5 }}>{info.icon}</Box>
                <Box>
                  <Typography variant="subtitle2" fontWeight={600}>
                    {info.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {info.detail}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Grid>

          {/* Contact Form */}
          <Grid size={{ xs: 12, md: 8 }}>
            <Card>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  Send us a Message
                </Typography>
                {status.message && (
                  <Alert severity={status.type} sx={{ mb: 3 }}>
                    {status.message}
                  </Alert>
                )}
                <form onSubmit={handleSubmit}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth required label="Your Name" name="name" value={form.name} onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth required type="email" label="Email" name="email" value={form.email} onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth label="Phone" name="phone" value={form.phone} onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField fullWidth required label="Subject" name="subject" value={form.subject} onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField fullWidth required multiline rows={5} label="Message" name="message" value={form.message} onChange={handleChange} />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Button type="submit" variant="contained" size="large" fullWidth disabled={submitting} sx={{ py: 1.5 }}>
                        {submitting ? <CircularProgress size={24} /> : "Send Message"}
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
