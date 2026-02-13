import React from "react";
import {
  Card,
  Box,
  Typography,
  LinearProgress,
  Chip,
  Stack,
} from "@mui/material";
import { motion } from "framer-motion";

const SkillScoreCard = ({ data }) => {
  if (!data) return null;

  const getScoreColor = (percentage) => {
    if (percentage >= 71) return "#4caf50";
    if (percentage >= 41) return "#2196f3";
    return "#f44336";
  };

  const getLevelColor = (level) => {
    if (level === "Industry Ready") return "success";
    if (level === "Intermediate") return "info";
    return "warning";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card
        sx={{
          p: 3,
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        }}
      >
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" gutterBottom>
            {data.name}
          </Typography>
          <Typography color="textSecondary" variant="body2">
            {data.branch} • {data.college}
          </Typography>
        </Box>

        {/* Main Score Circle */}
        <Box
          sx={{
            position: "relative",
            width: 150,
            height: 150,
            borderRadius: "50%",
            background: `conic-gradient(${getScoreColor(data.analysis.match_percentage)} 0deg ${(data.analysis.match_percentage / 100) * 360}deg, #e0e0e0 0deg)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "20px auto",
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          }}
        >
          <Box
            sx={{
              width: 140,
              height: 140,
              borderRadius: "50%",
              background: "#fff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h4"
              sx={{
                fontWeight: "bold",
                color: getScoreColor(data.analysis.match_percentage),
              }}
            >
              {data.analysis.match_percentage}%
            </Typography>
            <Typography variant="caption" color="textSecondary">
              Match Score
            </Typography>
          </Box>
        </Box>

        {/* Metrics */}
        <Stack
          direction="row"
          spacing={1}
          sx={{ mb: 2, justifyContent: "center" }}
        >
          <Chip
            label={`${data.analysis.total_matched_skills} Matched`}
            color="success"
            variant="outlined"
          />
          <Chip
            label={`${data.analysis.total_extracted_skills} Extracted`}
            color="primary"
            variant="outlined"
          />
          <Chip
            label={data.analysis.level}
            color={getLevelColor(data.analysis.level)}
          />
        </Stack>

        {/* Progress Bar */}
        <Typography variant="body2" sx={{ mb: 1 }}>
          Overall Progress
        </Typography>
        <LinearProgress
          variant="determinate"
          value={data.analysis.match_percentage}
          sx={{ mb: 2, height: 8, borderRadius: 4 }}
        />

        {/* Gap Percentage */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
            p: 2,
            bgcolor: "#fff",
            borderRadius: 1,
          }}
        >
          <Typography variant="body2">
            <strong>Skill Gap:</strong>
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: "#f44336", fontWeight: "bold" }}
          >
            {data.analysis.gap_percentage}%
          </Typography>
        </Box>
      </Card>
    </motion.div>
  );
};

export default SkillScoreCard;
