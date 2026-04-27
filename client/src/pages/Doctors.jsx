import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  CircularProgress,
} from "@mui/material";
import API from "../api/axios";

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/doctors")
      .then((res) => setDoctors(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box>
      <Box sx={{ background: "linear-gradient(135deg, #1565C0, #0D47A1)", py: 8, color: "#fff", textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Our Doctors
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            Meet our experienced and dedicated medical professionals
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        {loading ? (
          <Box sx={{ textAlign: "center", py: 8 }}>
            <CircularProgress />
          </Box>
        ) : doctors.length === 0 ? (
          <Typography textAlign="center" color="text.secondary" variant="h6">
            No doctors listed yet. Check back soon!
          </Typography>
        ) : (
          <Grid container spacing={3}>
            {doctors.map((doc) => (
              <Grid key={doc._id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card sx={{ height: "100%", transition: "transform 0.2s", "&:hover": { transform: "translateY(-4px)" } }}>
                  <Box
                    sx={{
                      height: 200,
                      bgcolor: "primary.light",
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
                      <Typography variant="h1" sx={{ color: "#fff", opacity: 0.7 }}>
                        {doc.name.charAt(0)}
                      </Typography>
                    )}
                  </Box>
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography variant="h6" fontWeight={600}>
                      {doc.name}
                    </Typography>
                    <Chip label={doc.specialty} color="primary" size="small" sx={{ my: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      {doc.qualification}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {doc.experience} experience
                    </Typography>
                    {doc.bio && (
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        {doc.bio}
                      </Typography>
                    )}
                    <Chip
                      label={doc.available ? "Available" : "Unavailable"}
                      color={doc.available ? "success" : "default"}
                      size="small"
                      sx={{ mt: 1 }}
                    />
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
