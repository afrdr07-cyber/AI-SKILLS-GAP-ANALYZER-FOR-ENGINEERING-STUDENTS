import React from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  Card,
  Grid,
  Stack,
} from "@mui/material";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Home = () => {
  const features = [
    {
      icon: "📤",
      title: "Upload Resume",
      description: "Upload your resume in PDF, DOCX, or TXT format",
    },
    {
      icon: "🧠",
      title: "AI Analysis",
      description: "Industry-grade NLP extracts your skills automatically",
    },
    {
      icon: "📊",
      title: "Gap Analysis",
      description: "See exactly which skills you need to acquire",
    },
    {
      icon: "🏆",
      title: "Compare",
      description: "Benchmark yourself against other students",
    },
  ];

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        minHeight: "100vh",
        color: "white",
      }}
    >
      <Container maxWidth="lg" sx={{ pt: 10, pb: 10 }}>
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Box sx={{ textAlign: "center", mb: 8 }}>
            <Typography variant="h2" sx={{ fontWeight: "bold", mb: 2 }}>
              🧠 Bridge Your Engineering Skill Gap
            </Typography>
            <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
              Discover your industry readiness with AI-powered resume analysis
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="center"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  component={Link}
                  to="/analyze"
                  variant="contained"
                  size="large"
                  sx={{
                    background: "#fff",
                    color: "#667eea",
                    px: 4,
                    py: 1.5,
                    fontWeight: "bold",
                    "&:hover": { background: "#f0f0f0" },
                  }}
                  endIcon={<ArrowRight size={20} />}
                >
                  Start Analysis Now
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  component={Link}
                  to="/compare"
                  variant="outlined"
                  size="large"
                  sx={{
                    color: "#fff",
                    borderColor: "#fff",
                    px: 4,
                    py: 1.5,
                    fontWeight: "bold",
                    "&:hover": {
                      borderColor: "#fff",
                      background: "rgba(255,255,255,0.1)",
                    },
                  }}
                  endIcon={<ArrowRight size={20} />}
                >
                  Compare with Others
                </Button>
              </motion.div>
            </Stack>
          </Box>
        </motion.div>

        {/* Features Section */}
        <Box sx={{ mt: 10 }}>
          <Typography
            variant="h4"
            sx={{ textAlign: "center", mb: 4, fontWeight: "bold" }}
          >
            How It Works
          </Typography>

          <Grid container spacing={3}>
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                >
                  <Card
                    sx={{
                      p: 3,
                      textAlign: "center",
                      background: "rgba(255,255,255,0.1)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      color: "white",
                    }}
                  >
                    <Typography variant="h3" sx={{ mb: 2 }}>
                      {feature.icon}
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2">
                      {feature.description}
                    </Typography>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Call to Action */}
        <Box sx={{ textAlign: "center", mt: 10 }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Ready to discover your skill gap?
          </Typography>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              component={Link}
              to="/analyze"
              variant="contained"
              size="large"
              sx={{
                background: "#fff",
                color: "#667eea",
                px: 6,
                py: 1.5,
                fontWeight: "bold",
                "&:hover": { background: "#f0f0f0" },
              }}
            >
              Get Started
            </Button>
          </motion.div>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
