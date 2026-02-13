import React, { useState } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Grid,
} from "@mui/material";
import { motion } from "framer-motion";
import ResumeUploadZone from "../components/ResumeUploadZone";
import SkillScoreCard from "../components/SkillScoreCard";
import SkillGraph from "../components/SkillGraph";
import { uploadResume, getBranches } from "../services/api";

const Analyze = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    branch: "CSE",
    file: null,
  });

  const [branches, setBranches] = useState([
    "CSE",
    "ECE",
    "Mechanical",
    "Civil",
    "IT",
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [error, setError] = useState(null);

  // Fetch branches on mount
  React.useEffect(() => {
    getBranches()
      .then((data) => setBranches(data.branches))
      .catch((err) => console.error("Failed to fetch branches:", err));
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileSelect = (file) => {
    setFormData((prev) => ({
      ...prev,
      file,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      // Validate form
      if (
        !formData.name ||
        !formData.email ||
        !formData.college ||
        !formData.file
      ) {
        throw new Error("Please fill all fields and select a file");
      }

      // Create FormData
      const uploadData = new FormData();
      uploadData.append("file", formData.file);
      uploadData.append("name", formData.name);
      uploadData.append("email", formData.email);
      uploadData.append("college", formData.college);
      uploadData.append("branch", formData.branch);

      // Upload
      const response = await uploadResume(uploadData);
      setAnalysisResults(response);
    } catch (err) {
      setError(
        err.detail || err.message || "An error occurred. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (analysisResults) {
    return (
      <>
        <Container maxWidth="lg" sx={{ py: 4 }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Box sx={{ mb: 4, textAlign: "center" }}>
              <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
                📊 Your Skill Analysis
              </Typography>
              <Button
                onClick={() => {
                  setAnalysisResults(null);
                  setFormData({
                    name: "",
                    email: "",
                    college: "",
                    branch: "CSE",
                    file: null,
                  });
                }}
                variant="outlined"
              >
                Analyze Another Resume
              </Button>
            </Box>

            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={6}>
                <SkillScoreCard data={analysisResults} />
              </Grid>
            </Grid>

            <SkillGraph data={analysisResults} />
          </motion.div>
        </Container>
      </>
    );
  }

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        minHeight: "100vh",
        py: 6,
      }}
    >
      <Container maxWidth="sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
              Resume Analyzer
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Upload your resume and get instant skill gap analysis
            </Typography>
          </Box>

          <form onSubmit={handleSubmit}>
            <Box
              sx={{
                background: "white",
                p: 4,
                borderRadius: 2,
                boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              }}
            >
              {/* Upload Zone */}
              <Box sx={{ mb: 3 }}>
                <ResumeUploadZone
                  onFileSelect={handleFileSelect}
                  isLoading={isLoading}
                />
              </Box>

              {/* Form Fields */}
              <Box sx={{ mb: 2 }}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </Box>

              <Box sx={{ mb: 2 }}>
                <TextField
                  fullWidth
                  type="email"
                  label="Email Address"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </Box>

              <Box sx={{ mb: 2 }}>
                <TextField
                  fullWidth
                  label="College Name"
                  name="college"
                  value={formData.college}
                  onChange={handleInputChange}
                  required
                />
              </Box>

              <Box sx={{ mb: 3 }}>
                <TextField
                  fullWidth
                  select
                  label="Engineering Branch"
                  name="branch"
                  value={formData.branch}
                  onChange={handleInputChange}
                  SelectProps={{
                    native: true,
                  }}
                >
                  {branches.map((branch) => (
                    <option key={branch} value={branch}>
                      {branch}
                    </option>
                  ))}
                </TextField>
              </Box>

              {/* Error Alert */}
              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={isLoading || !formData.file}
                sx={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                }}
              >
                {isLoading ? (
                  <>
                    <CircularProgress size={20} sx={{ mr: 1 }} />
                    Analyzing...
                  </>
                ) : (
                  "Analyze Resume"
                )}
              </Button>
            </Box>
          </form>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Analyze;
