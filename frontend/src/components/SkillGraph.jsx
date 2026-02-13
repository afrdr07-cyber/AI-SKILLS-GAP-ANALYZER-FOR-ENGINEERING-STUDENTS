import React from "react";
import { Card, Typography, Box, Chip, Stack, Container } from "@mui/material";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  RadarChart,
  Radar,
  CartesianGrid,
  Tooltip,
  Legend,
  XAxis,
  YAxis,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";

const SkillGraph = ({ data }) => {
  if (!data) return null;

  // Prepare bar chart data
  const barData = [
    {
      name: "Skills",
      Matched: data.analysis.total_matched_skills,
      Extracted: data.analysis.total_extracted_skills,
      Required: data.analysis.total_required_skills,
    },
  ];

  // Prepare pie chart data
  const pieData = [
    { name: "Match %", value: data.analysis.match_percentage },
    { name: "Gap %", value: data.analysis.gap_percentage },
  ];

  // Prepare radar data
  const radarData = [
    { category: "Match", value: data.analysis.match_percentage },
    {
      category: "Extracted",
      value: Math.min(
        (data.analysis.total_extracted_skills /
          data.analysis.total_required_skills) *
          100,
        100,
      ),
    },
    { category: "Gap", value: data.analysis.gap_percentage },
  ];

  return (
    <Container maxWidth="lg" sx={{ my: 4 }}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Skills Summary */}
        <Card sx={{ p: 3, mb: 3, background: "#f5f7fa" }}>
          <Typography variant="h6" gutterBottom>
            Extracted Skills ({data.extracted_skills.length})
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {data.extracted_skills.map((skill, index) => (
              <Chip
                key={index}
                label={skill}
                color="primary"
                variant="outlined"
              />
            ))}
          </Stack>
        </Card>

        {/* Matched Skills */}
        <Card sx={{ p: 3, mb: 3, background: "#f5f7fa" }}>
          <Typography variant="h6" gutterBottom>
            Matched Skills ({data.matched_skills.length})
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {data.matched_skills.map((skill, index) => (
              <Chip key={index} label={skill} color="success" />
            ))}
          </Stack>
        </Card>

        {/* Missing Skills */}
        <Card sx={{ p: 3, mb: 3, background: "#f5f7fa" }}>
          <Typography variant="h6" gutterBottom>
            Missing Skills ({data.missing_skills.length})
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            {data.missing_skills.slice(0, 10).map((skill, index) => (
              <Chip key={index} label={skill} color="error" />
            ))}
          </Stack>
          {data.missing_skills.length > 10 && (
            <Typography variant="caption" color="textSecondary" sx={{ mt: 1 }}>
              and {data.missing_skills.length - 10} more...
            </Typography>
          )}
        </Card>

        {/* Charts */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 3,
            mb: 3,
          }}
        >
          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <Card sx={{ p: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Skill Comparison
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <Tooltip />
                  <Legend />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Bar dataKey="Matched" fill="#4caf50" />
                  <Bar dataKey="Extracted" fill="#2196f3" />
                  <Bar dataKey="Required" fill="#f44336" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card sx={{ p: 2 }}>
              <Typography variant="subtitle1" gutterBottom>
                Match vs Gap
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    label
                  >
                    {pieData.map((entry, index) => (
                      <React.Fragment key={index} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </Box>

        {/* Radar Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card sx={{ p: 2 }}>
            <Typography variant="subtitle1" gutterBottom>
              Skill Strength Visualization
            </Typography>
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" />
                <PolarRadiusAxis />
                <Radar
                  name="Score (%)"
                  dataKey="value"
                  stroke="#667eea"
                  fill="#667eea"
                  fillOpacity={0.6}
                />
                <Tooltip />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Improvement Suggestions */}
        {data.improvement_suggestions &&
          data.improvement_suggestions.length > 0 && (
            <Card
              sx={{
                p: 3,
                mt: 3,
                background: "linear-gradient(135deg, #fff5e6 0%, #ffe0b2 100%)",
              }}
            >
              <Typography variant="h6" gutterBottom>
                💡 Improvement Suggestions
              </Typography>
              <Stack spacing={1}>
                {data.improvement_suggestions.map((skill, index) => (
                  <Typography key={index} variant="body2">
                    {index + 1}. Learn <strong>{skill}</strong>
                  </Typography>
                ))}
              </Stack>
            </Card>
          )}
      </motion.div>
    </Container>
  );
};

export default SkillGraph;
