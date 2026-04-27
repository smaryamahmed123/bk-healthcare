import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  AppBar,
  Toolbar,
  IconButton,
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import ArticleIcon from "@mui/icons-material/Article";
import EventIcon from "@mui/icons-material/Event";
import DescriptionIcon from "@mui/icons-material/Description";
import MessageIcon from "@mui/icons-material/Message";
import LogoutIcon from "@mui/icons-material/Logout";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import { useAuth } from "../../context/AuthContext";
import API from "../../api/axios";

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [counts, setCounts] = useState({
    doctors: 0,
    appointments: 0,
    blogs: 0,
    prescriptions: 0,
    contacts: 0,
  });

  useEffect(() => {
    Promise.all([
      API.get("/doctors").catch(() => ({ data: [] })),
      API.get("/appointments").catch(() => ({ data: [] })),
      API.get("/blogs?all=true").catch(() => ({ data: [] })),
      API.get("/prescriptions").catch(() => ({ data: [] })),
      API.get("/contact").catch(() => ({ data: [] })),
    ]).then(([docs, appts, blogs, prescriptions, contacts]) => {
      setCounts({
        doctors: docs.data.length,
        appointments: appts.data.length,
        blogs: blogs.data.length,
        prescriptions: prescriptions.data.length,
        contacts: contacts.data.length,
      });
    });
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const cards = [
    { title: "Doctors", count: counts.doctors, icon: <PeopleIcon sx={{ fontSize: 40 }} />, link: "/admin/doctors", color: "#1565C0" },
    { title: "Appointments", count: counts.appointments, icon: <EventIcon sx={{ fontSize: 40 }} />, link: "/admin/appointments", color: "#2E7D32" },
    { title: "Blog Posts", count: counts.blogs, icon: <ArticleIcon sx={{ fontSize: 40 }} />, link: "/admin/blogs", color: "#E65100" },
    { title: "Prescriptions", count: counts.prescriptions, icon: <DescriptionIcon sx={{ fontSize: 40 }} />, link: "/admin/prescriptions", color: "#6A1B9A" },
    { title: "Messages", count: counts.contacts, icon: <MessageIcon sx={{ fontSize: 40 }} />, link: "/admin/contacts", color: "#00838F" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F5F7FA" }}>
      <AppBar position="static" sx={{ bgcolor: "#0D47A1" }}>
        <Toolbar>
          <LocalHospitalIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
            Bk Healthcare Admin
          </Typography>
          <Button color="inherit" component={Link} to="/" sx={{ mr: 1 }}>
            View Site
          </Button>
          <IconButton color="inherit" onClick={handleLogout} title="Logout">
            <LogoutIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Welcome back, {user?.username || "Admin"}!
        </Typography>

        <Grid container spacing={3}>
          {cards.map((card) => (
            <Grid key={card.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                component={Link}
                to={card.link}
                sx={{
                  textDecoration: "none",
                  transition: "transform 0.2s",
                  "&:hover": { transform: "translateY(-4px)" },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Box>
                      <Typography variant="h3" fontWeight={700} sx={{ color: card.color }}>
                        {card.count}
                      </Typography>
                      <Typography variant="h6" color="text.secondary">
                        {card.title}
                      </Typography>
                    </Box>
                    <Box sx={{ color: card.color, opacity: 0.3 }}>{card.icon}</Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
