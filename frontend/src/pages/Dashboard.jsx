import React, { useState, useEffect } from "react";
import {
  Container,
  Box,
  Typography,
  CircularProgress,
  Alert,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Leaderboard from "../components/Leaderboard";
import { getLeaderboard, getAnalytics, getComparison } from "../services/api";

const Dashboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [comparison, setComparison] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const [leaderboardData, analyticsData, comparisonData] =
        await Promise.all([
          getLeaderboard(10),
          getAnalytics(),
          getComparison(),
        ]);

      setLeaderboard(leaderboardData.leaderboard || []);
      setAnalytics(analyticsData.summary || {});
      setComparison(comparisonData);
    } catch (err) {
      setError("Failed to load dashboard data");
      console.error(err);
    } finally {
      setIsLoading(false);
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

  // Prepare branch performance data
  const branchPerformanceData = comparison?.branch_wise_comparison
    ? Object.entries(comparison.branch_wise_comparison).map(
        ([branch, data]) => ({
          branch,
          average: data.average_match,
        }),
      )
    : [];

  return (
    <Box sx={{ background: "#f5f7fa", minHeight: "100vh", py: 6 }}>
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 1 }}>
              📈 Dashboard
            </Typography>
            <Typography variant="body1" color="textSecondary">
              Overall analytics and performance insights
            </Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Statistics Cards */}
          <Grid container spacing={2} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0 }}
              >
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    color: "white",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                      {analytics?.total_students || 0}
                    </Typography>
                    <Typography variant="body2">Total Students</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #4caf50 0%, #45a049 100%)",
                    color: "white",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                      {analytics?.average_match_percentage || 0}%
                    </Typography>
                    <Typography variant="body2">Avg Match %</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #f44336 0%, #e53935 100%)",
                    color: "white",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                      {analytics?.average_gap_percentage || 0}%
                    </Typography>
                    <Typography variant="body2">Avg Gap %</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
              >
                <Card
                  sx={{
                    background:
                      "linear-gradient(135deg, #ff9800 0%, #f57c00 100%)",
                    color: "white",
                  }}
                >
                  <CardContent sx={{ textAlign: "center" }}>
                    <Typography variant="h4" sx={{ fontWeight: "bold" }}>
                      {Object.keys(analytics?.level_breakdown || {}).length}
                    </Typography>
                    <Typography variant="body2">Levels</Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          </Grid>

          {/* Charts */}
          {branchPerformanceData.length > 0 && (
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} md={6}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card sx={{ p: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                      Branch Performance
                    </Typography>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={branchPerformanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <Tooltip />
                        <XAxis dataKey="branch" />
                        <YAxis />
                        <Bar dataKey="average" fill="#667eea" />
                      </BarChart>
                    </ResponsiveContainer>
                  </Card>
                </motion.div>
              </Grid>

              <Grid item xs={12} md={6}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <Card sx={{ p: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                      Level Distribution
                    </Typography>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart
                        data={Object.entries(
                          analytics?.level_breakdown || {},
                        ).map(([level, count]) => ({
                          level,
                          count,
                        }))}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <Tooltip />
                        <XAxis dataKey="level" />
                        <YAxis />
                        <Bar dataKey="count" fill="#764ba2" />
                      </BarChart>
                    </ResponsiveContainer>
                  </Card>
                </motion.div>
              </Grid>
            </Grid>
          )}

          {/* Leaderboard */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Box sx={{ mb: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: "bold", mb: 3 }}>
                🏆 Top Performers
              </Typography>
              {leaderboard.length > 0 ? (
                <Leaderboard students={leaderboard} />
              ) : (
                <Alert severity="info">
                  No students yet. Upload resumes to see the leaderboard!
                </Alert>
              )}
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Dashboard;
