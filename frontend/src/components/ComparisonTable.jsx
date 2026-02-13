import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
} from "@mui/material";
import { motion } from "framer-motion";

const ComparisonTable = ({ students }) => {
  if (!students || students.length === 0) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography>No students found to compare</Typography>
      </Paper>
    );
  }

  const getLevelColor = (level) => {
    if (level === "Industry Ready") return "success";
    if (level === "Intermediate") return "info";
    return "warning";
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <TableContainer component={Paper}>
        <Table>
          <TableHead
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            }}
          >
            <TableRow>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Rank
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Name
              </TableCell>
              <TableCell
                sx={{ color: "white", fontWeight: "bold" }}
                align="center"
              >
                College
              </TableCell>
              <TableCell
                sx={{ color: "white", fontWeight: "bold" }}
                align="center"
              >
                Branch
              </TableCell>
              <TableCell
                sx={{ color: "white", fontWeight: "bold" }}
                align="center"
              >
                Match %
              </TableCell>
              <TableCell
                sx={{ color: "white", fontWeight: "bold" }}
                align="center"
              >
                Gap %
              </TableCell>
              <TableCell
                sx={{ color: "white", fontWeight: "bold" }}
                align="center"
              >
                Level
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((student, index) => (
              <motion.tr
                key={student.Student_ID}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <TableCell sx={{ fontWeight: "bold" }}>{index + 1}</TableCell>
                <TableCell>{student.Name}</TableCell>
                <TableCell align="center">{student.College}</TableCell>
                <TableCell align="center">{student.Branch}</TableCell>
                <TableCell align="center">
                  <Chip
                    label={`${student.Match_Percentage}%`}
                    color={
                      student.Match_Percentage >= 70
                        ? "success"
                        : student.Match_Percentage >= 40
                          ? "warning"
                          : "error"
                    }
                  />
                </TableCell>
                <TableCell align="center">{student.Gap_Percentage}%</TableCell>
                <TableCell align="center">
                  <Chip
                    label={student.Level}
                    color={getLevelColor(student.Level)}
                    size="small"
                  />
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </motion.div>
  );
};

export default ComparisonTable;
