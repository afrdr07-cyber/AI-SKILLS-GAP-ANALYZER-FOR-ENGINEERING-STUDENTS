import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Stack,
  Grid,
} from "@mui/material";
import { motion } from "framer-motion";
import { Trophy, Award, Star } from "lucide-react";

const Leaderboard = ({ students }) => {
  if (!students || students.length === 0) {
    return (
      <Card sx={{ p: 3, textAlign: "center" }}>
        <Typography>No students found</Typography>
      </Card>
    );
  }

  const getShortRankIcon = (rank) => {
    if (rank === 0) return <Trophy size={24} color="#FFD700" />;
    if (rank === 1) return <Award size={24} color="#C0C0C0" />;
    if (rank === 2) return <Star size={24} color="#CD7F32" />;
    return null;
  };

  return (
    <Box>
      <Grid container spacing={3}>
        {students.slice(0, 10).map((student, index) => (
          <Grid item xs={12} sm={6} md={4} key={student.Student_ID}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card
                sx={{
                  background:
                    index < 3
                      ? [
                          `linear-gradient(135deg, #FFD700 0%, #FFA500 100%)`,
                          `linear-gradient(135deg, #C0C0C0 0%, #808080 100%)`,
                          `linear-gradient(135deg, #CD7F32 0%, #8B4513 100%)`,
                        ][index]
                      : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  position: "relative",
                  overflow: "hidden",
                  height: "100%",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: 10,
                    right: 10,
                    fontSize: "2rem",
                  }}
                >
                  {getShortRankIcon(index)}
                </Box>

                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                    #{index + 1}
                  </Typography>

                  <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
                    {student.Name}
                  </Typography>

                  <Stack spacing={1} sx={{ mb: 2 }}>
                    <Typography variant="body2">
                      <strong>College:</strong> {student.College}
                    </Typography>
                    <Typography variant="body2">
                      <strong>Branch:</strong> {student.Branch}
                    </Typography>
                  </Stack>

                  <Box
                    sx={{
                      background: "rgba(255,255,255,0.2)",
                      p: 1.5,
                      borderRadius: 1,
                      textAlign: "center",
                    }}
                  >
                    <Typography
                      variant="body1"
                      sx={{ fontWeight: "bold", fontSize: "1.5rem" }}
                    >
                      {student.Match_Percentage}%
                    </Typography>
                    <Typography variant="caption">Match Score</Typography>
                  </Box>

                  <Stack direction="row" spacing={0.5} sx={{ mt: 2 }}>
                    <Chip
                      label={student.Level}
                      size="small"
                      sx={{ background: "rgba(255,255,255,0.3)" }}
                    />
                    <Chip
                      label={`${student.Gap_Percentage}% Gap`}
                      size="small"
                      sx={{ background: "rgba(255,255,255,0.3)" }}
                    />
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Leaderboard;
