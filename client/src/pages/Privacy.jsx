import { Box, Container, Typography } from "@mui/material";

const sections = [
  {
    title: "Information We Collect",
    content: `We collect information that you provide directly to us, including:
    
• Personal identification information (name, email address, phone number)
• Medical information when you book appointments
• Prescription files when you use our medicine order service
• Messages you send through our contact form

We also automatically collect certain information when you visit our website, including your IP address, browser type, and pages visited.`,
  },
  {
    title: "How We Use Your Information",
    content: `We use the information we collect to:

• Process and manage your appointments
• Handle prescription uploads and medicine orders
• Respond to your inquiries and messages
• Send appointment reminders and health updates
• Improve our services and website experience
• Comply with legal obligations`,
  },
  {
    title: "Data Protection",
    content: `We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes:

• Encryption of sensitive data in transit and at rest
• Regular security assessments and updates
• Access controls limiting data access to authorized personnel only
• Secure file storage for prescription uploads`,
  },
  {
    title: "Your Rights",
    content: `You have the right to:

• Access your personal data
• Request correction of inaccurate data
• Request deletion of your data
• Object to processing of your data
• Request data portability
• Withdraw consent at any time`,
  },
  {
    title: "Cookies",
    content: `Our website uses cookies to enhance your browsing experience. These cookies help us understand how you use our website and improve our services. You can control cookie preferences through your browser settings.`,
  },
  {
    title: "Contact Us",
    content: `If you have any questions about this Privacy Policy or our data practices, please contact us at:

Email: privacy@bkhealthcare.com
Phone: +1 (555) 123-4567
Address: 123 Health Street, Medical City, MC 12345`,
  },
];

export default function Privacy() {
  return (
    <Box>
      <Box sx={{ background: "linear-gradient(135deg, #1565C0, #0D47A1)", py: 8, color: "#fff", textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Privacy Policy
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9 }}>
            How we handle and protect your information
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ py: 8 }}>
        <Typography variant="body1" color="text.secondary" paragraph>
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </Typography>
        <Typography variant="body1" paragraph sx={{ lineHeight: 1.8 }}>
          At Bk Healthcare, we take your privacy seriously. This Privacy Policy explains how we
          collect, use, disclose, and safeguard your information when you visit our website or use
          our services.
        </Typography>

        {sections.map((s, i) => (
          <Box key={i} sx={{ mb: 4 }}>
            <Typography variant="h5" fontWeight={600} gutterBottom>
              {s.title}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8, whiteSpace: "pre-line" }}>
              {s.content}
            </Typography>
          </Box>
        ))}
      </Container>
    </Box>
  );
}
