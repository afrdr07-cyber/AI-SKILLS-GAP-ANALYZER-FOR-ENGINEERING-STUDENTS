import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  CircularProgress,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { motion } from "framer-motion";
import ComparisonTable from "../components/ComparisonTable";
import {
  getAllStudents,
  getStudentsByBranch,
  getBranches,
} from "../services/api";

const Compare = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedBranch, setSelectedBranch] = useState("All");
  const [branches, setBranches] = useState(["All"]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Fetch branches
      const branchesData = await getBranches();
      setBranches(["All", ...branchesData.branches]);

      // Fetch all students
      const studentsData = await getAllStudents();
      setStudents(studentsData.students || []);
      setFilteredStudents(studentsData.students || []);
    } catch (err) {
      setError("Failed to load students. Please try again.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBranchChange = async (e) => {
    const branch = e.target.value;
    setSelectedBranch(branch);

    if (branch === "All") {
      setFilteredStudents(students);
    } else {
      try {
        const data = await getStudentsByBranch(branch);
        setFilteredStudents(data.students || []);
      } catch (err) {
        setError("Failed to filter students");
      }
    }
  };

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "60vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ background: "#f5f7fa", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
              📊 Compare Students
            </Typography>
            <Typography variant="body1" color="textSecondary">
              View and compare skill gaps across all students
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Filter */}
          <Box sx={{ mb: 3, background: "white", p: 2, borderRadius: 1 }}>
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Filter by Branch</InputLabel>
              <Select
                value={selectedBranch}
                onChange={handleBranchChange}
                label="Filter by Branch"
              >
                {branches.map((branch) => (
                  <MenuItem key={branch} value={branch}>
                    {branch}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {filteredStudents.length === 0 ? (
            <Alert severity="info">
              No students found. Upload some resumes to start comparing!
            </Alert>
          ) : (
            <ComparisonTable students={filteredStudents} />
          )}

          <Box sx={{ mt: 4, textAlign: "center", color: "textSecondary" }}>
            <Typography variant="body2">
              Total Students: {filteredStudents.length}
            </Typography>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Compare;
