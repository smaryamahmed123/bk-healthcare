import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
} from "@mui/material";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import GroupsIcon from "@mui/icons-material/Groups";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import VerifiedIcon from "@mui/icons-material/Verified";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import API from "../api/axios";

const slides = [
  {
    title: "Your Health, Our Priority",
    subtitle: "Experience world-class healthcare with compassion and excellence",
    color: "#1565C0",
  },
  {
    title: "Expert Doctors, Trusted Care",
    subtitle: "Our team of specialists is here to provide the best medical care",
    color: "#2E7D32",
  },
  {
    title: "Book Your Appointment Today",
    subtitle: "Easy online booking for consultations with our experienced doctors",
    color: "#0D47A1",
  },
];

const features = [
  { icon: <LocalHospitalIcon sx={{ fontSize: 48 }} />, title: "Quality Care", desc: "State-of-the-art facilities and treatments" },
  { icon: <GroupsIcon sx={{ fontSize: 48 }} />, title: "Expert Team", desc: "Board-certified specialists and physicians" },
  { icon: <CalendarMonthIcon sx={{ fontSize: 48 }} />, title: "Easy Booking", desc: "Book appointments online in minutes" },
  { icon: <MedicalServicesIcon sx={{ fontSize: 48 }} />, title: "Pharmacy", desc: "Upload prescriptions & order medicines" },
  { icon: <VerifiedIcon sx={{ fontSize: 48 }} />, title: "Certified", desc: "Nationally recognized healthcare standards" },
  { icon: <SupportAgentIcon sx={{ fontSize: 48 }} />, title: "24/7 Support", desc: "Round-the-clock patient assistance" },
];

export default function Home() {
  const [doctors, setDoctors] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    API.get("/doctors")
      .then((res) => setDoctors(res.data.slice(0, 3)))
      .catch(() => {});
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 4000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = slides[currentSlide];

  return (
    <Box>
      {/* Hero Slider */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${slide.color} 0%, ${slide.color}CC 100%)`,
          py: { xs: 8, md: 12 },
          px: 3,
          textAlign: "center",
          color: "#fff",
          minHeight: 400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.6s ease-in-out",
        }}
      >
        <Box>
          <Typography variant="h2" sx={{ fontWeight: 700, mb: 2, fontSize: { xs: "2rem", md: "3.5rem" } }}>
            {slide.title}
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9, maxWidth: 600, mx: "auto" }}>
            {slide.subtitle}
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
            <Button
              component={Link}
              to="/appointment"
              variant="contained"
              size="large"
              sx={{ bgcolor: "#fff", color: slide.color, "&:hover": { bgcolor: "#f5f5f5" } }}
            >
              Book Appointment
            </Button>
            <Button
              component={Link}
              to="/about"
              variant="outlined"
              size="large"
              sx={{ borderColor: "#fff", color: "#fff", "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.1)" } }}
            >
              Learn More
            </Button>
          </Box>
          {/* Slide indicators */}
          <Box sx={{ display: "flex", gap: 1, justifyContent: "center", mt: 4 }}>
            {slides.map((_, i) => (
              <Box
                key={i}
                onClick={() => setCurrentSlide(i)}
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  bgcolor: i === currentSlide ? "#fff" : "rgba(255,255,255,0.4)",
                  cursor: "pointer",
                  transition: "background 0.3s",
                }}
              />
            ))}
          </Box>
        </Box>
      </Box>

      {/* Features */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" textAlign="center" fontWeight={700} gutterBottom>
          Why Choose Us
        </Typography>
        <Typography variant="body1" textAlign="center" color="text.secondary" sx={{ mb: 6, maxWidth: 600, mx: "auto" }}>
          We are committed to delivering exceptional healthcare services
        </Typography>
        <Grid container spacing={3}>
          {features.map((f, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card sx={{ textAlign: "center", p: 3, height: "100%", transition: "transform 0.2s", "&:hover": { transform: "translateY(-4px)" } }}>
                <Box sx={{ color: "primary.main", mb: 2 }}>{f.icon}</Box>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  {f.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {f.desc}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Doctors Preview */}
      {doctors.length > 0 && (
        <Box sx={{ bgcolor: "#F0F7FF", py: 8 }}>
          <Container maxWidth="lg">
            <Typography variant="h3" textAlign="center" fontWeight={700} gutterBottom>
              Our Doctors
            </Typography>
            <Typography variant="body1" textAlign="center" color="text.secondary" sx={{ mb: 6 }}>
              Meet our experienced medical professionals
            </Typography>
            <Grid container spacing={3} justifyContent="center">
              {doctors.map((doc) => (
                <Grid key={doc._id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card sx={{ textAlign: "center", p: 3 }}>
                    <Box
                      sx={{
                        width: 120,
                        height: 120,
                        borderRadius: "50%",
                        bgcolor: "primary.light",
                        mx: "auto",
                        mb: 2,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                      }}
                    >
                      {doc.image ? (
                        <Box
                          component="img"
                          src={`${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"}${doc.image}`}
                          alt={doc.name}
                          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : (
                        <Typography variant="h3" sx={{ color: "#fff" }}>
                          {doc.name.charAt(0)}
                        </Typography>
                      )}
                    </Box>
                    <Typography variant="h6" fontWeight={600}>
                      {doc.name}
                    </Typography>
                    <Typography variant="body2" color="primary.main">
                      {doc.specialty}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {doc.experience} experience
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
            <Box sx={{ textAlign: "center", mt: 4 }}>
              <Button component={Link} to="/doctors" variant="contained" size="large">
                View All Doctors
              </Button>
            </Box>
          </Container>
        </Box>
      )}

      {/* CTA */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #1565C0 0%, #2E7D32 100%)",
          py: 8,
          textAlign: "center",
          color: "#fff",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Ready to Get Started?
          </Typography>
          <Typography variant="h6" sx={{ mb: 4, opacity: 0.9 }}>
            Book an appointment or upload your prescription today
          </Typography>
          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
            <Button
              component={Link}
              to="/appointment"
              variant="contained"
              size="large"
              sx={{ bgcolor: "#fff", color: "#1565C0", "&:hover": { bgcolor: "#f5f5f5" } }}
            >
              Book Appointment
            </Button>
            <Button
              component={Link}
              to="/prescription"
              variant="outlined"
              size="large"
              sx={{ borderColor: "#fff", color: "#fff", "&:hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.1)" } }}
            >
              Upload Prescription
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
