import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Container,
} from "@mui/material";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <AppBar
        position="static"
        sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  🧠 SkillGap AI
                </Typography>
              </Box>
            </Link>

            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                component={Link}
                to="/"
                color="inherit"
                sx={{ textTransform: "none", fontSize: "1rem" }}
              >
                Home
              </Button>
              <Button
                component={Link}
                to="/analyze"
                color="inherit"
                sx={{ textTransform: "none", fontSize: "1rem" }}
              >
                Analyze
              </Button>
              <Button
                component={Link}
                to="/compare"
                color="inherit"
                sx={{ textTransform: "none", fontSize: "1rem" }}
              >
                Compare
              </Button>
              <Button
                component={Link}
                to="/dashboard"
                color="inherit"
                sx={{ textTransform: "none", fontSize: "1rem" }}
              >
                Dashboard
              </Button>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </motion.div>
  );
};

export default Navbar;
