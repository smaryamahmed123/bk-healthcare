import { Box, Container, Grid, Typography, Link as MuiLink, IconButton } from "@mui/material";
import { Link } from "react-router-dom";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";

export default function Footer() {
  return (
    <Box sx={{ bgcolor: "#0D47A1", color: "#fff", pt: 6, pb: 3, mt: 8 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <LocalHospitalIcon sx={{ fontSize: 32 }} />
              <Typography variant="h5" fontWeight={700}>
                Bk Healthcare
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.85, lineHeight: 1.8 }}>
              Providing quality healthcare services with compassion and excellence.
              Your health is our priority.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Quick Links
            </Typography>
            {[
              { label: "Home", to: "/" },
              { label: "About Us", to: "/about" },
              { label: "Our Doctors", to: "/doctors" },
              { label: "Book Appointment", to: "/appointment" },
              { label: "Privacy Policy", to: "/privacy" },
            ].map((link) => (
              <MuiLink
                key={link.to}
                component={Link}
                to={link.to}
                sx={{
                  display: "block",
                  color: "rgba(255,255,255,0.8)",
                  textDecoration: "none",
                  mb: 0.5,
                  "&:hover": { color: "#fff" },
                }}
              >
                {link.label}
              </MuiLink>
            ))}
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
            <Typography variant="h6" fontWeight={600} gutterBottom>
              Contact Info
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <PhoneIcon fontSize="small" />
              <Typography variant="body2">+1 (555) 123-4567</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <EmailIcon fontSize="small" />
              <Typography variant="body2">info@bkhealthcare.com</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocationOnIcon fontSize="small" />
              <Typography variant="body2">123 Health Street, Medical City</Typography>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ borderTop: "1px solid rgba(255,255,255,0.2)", mt: 4, pt: 3, textAlign: "center" }}>
          <Typography variant="body2" sx={{ opacity: 0.7 }}>
            &copy; {new Date().getFullYear()} Bk Healthcare. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
