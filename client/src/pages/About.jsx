import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import HealthAndSafetyIcon from "@mui/icons-material/HealthAndSafety";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import FavoriteIcon from "@mui/icons-material/Favorite";
import GroupsIcon from "@mui/icons-material/Groups";

const values = [
  { icon: <HealthAndSafetyIcon sx={{ fontSize: 48 }} />, title: "Patient Safety", desc: "We prioritize patient safety in every aspect of our care delivery." },
  { icon: <EmojiObjectsIcon sx={{ fontSize: 48 }} />, title: "Innovation", desc: "We embrace cutting-edge technology and treatment methodologies." },
  { icon: <FavoriteIcon sx={{ fontSize: 48 }} />, title: "Compassion", desc: "Every patient is treated with empathy, dignity, and respect." },
  { icon: <GroupsIcon sx={{ fontSize: 48 }} />, title: "Teamwork", desc: "Our multidisciplinary team works collaboratively for the best outcomes." },
];

const stats = [
  { number: "15+", label: "Years of Experience" },
  { number: "50+", label: "Expert Doctors" },
  { number: "10K+", label: "Happy Patients" },
  { number: "24/7", label: "Emergency Care" },
];

export default function About() {
  return (
    <Box>
      {/* Hero */}
      <Box sx={{ background: "linear-gradient(135deg, #1565C0, #0D47A1)", py: 8, color: "#fff", textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={700} gutterBottom>
            About Bk Healthcare
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Dedicated to providing exceptional healthcare since 2010
          </Typography>
        </Container>
      </Box>

      {/* Story */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Our Story
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.8 }}>
              Bk Healthcare was founded with a simple yet powerful vision: to make
              quality healthcare accessible to everyone. Since our establishment,
              we have grown from a small clinic to a comprehensive healthcare
              facility serving thousands of patients.
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.8 }}>
              Our team of experienced doctors, nurses, and support staff work
              tirelessly to ensure that every patient receives personalized care
              tailored to their unique needs. We combine modern medical technology
              with a warm, compassionate approach to healthcare.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
              We believe that good health is the foundation of a fulfilling life,
              and we are committed to being your trusted partner on your journey
              to wellness.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              sx={{
                background: "linear-gradient(135deg, #E3F2FD, #C8E6C9)",
                borderRadius: 4,
                p: 4,
                textAlign: "center",
              }}
            >
              <HealthAndSafetyIcon sx={{ fontSize: 120, color: "primary.main", opacity: 0.8 }} />
              <Typography variant="h5" fontWeight={600} sx={{ mt: 2 }}>
                Caring for You Since 2010
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Stats */}
      <Box sx={{ bgcolor: "#F0F7FF", py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={3}>
            {stats.map((s, i) => (
              <Grid key={i} size={{ xs: 6, md: 3 }}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="h3" fontWeight={700} color="primary.main">
                    {s.number}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {s.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Values */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" fontWeight={700} textAlign="center" gutterBottom>
          Our Core Values
        </Typography>
        <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 6, maxWidth: 600, mx: "auto" }}>
          These principles guide everything we do
        </Typography>
        <Grid container spacing={3}>
          {values.map((v, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card sx={{ textAlign: "center", p: 3, height: "100%" }}>
                <Box sx={{ color: "primary.main", mb: 2 }}>{v.icon}</Box>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  {v.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {v.desc}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Mission */}
      <Box sx={{ background: "linear-gradient(135deg, #2E7D32, #1B5E20)", py: 8, color: "#fff", textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Our Mission
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, lineHeight: 1.8 }}>
            To provide comprehensive, patient-centered healthcare services that improve
            the quality of life for our community. We strive to be the most trusted
            healthcare provider by delivering excellence in every interaction.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
