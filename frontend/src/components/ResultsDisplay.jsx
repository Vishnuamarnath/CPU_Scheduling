import React from "react";
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
  Card,
  CardContent,
  Chip,
  Divider,
} from "@mui/material";
import {
  Assessment,
  Timer,
  Schedule,
  TrendingUp,
  Computer,
} from "@mui/icons-material";

const ResultsDisplay = ({ results, algorithm }) => {
  if (!results) return null;

  const { processes, averages, ganttChart } = results;

  const formatTime = (time) => `${time} ms`;

  const getPerformanceColor = (value, type) => {
    if (type === "turnaround") {
      return value <= 10 ? "success" : value <= 20 ? "warning" : "error";
    }
    if (type === "waiting") {
      return value <= 5 ? "success" : value <= 15 ? "warning" : "error";
    }
    return "primary";
  };

  return (
    <Box sx={{ mt: 3 }}>
      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 3, justifyContent: "center" }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: "rgba(76, 175, 80, 0.1)" }}>
            <CardContent sx={{ textAlign: "center" }}>
              <Timer sx={{ fontSize: 40, color: "#4CAF50", mb: 1 }} />
              <Typography
                variant="h4"
                sx={{ color: "#4CAF50", fontWeight: "bold" }}
              >
                {averages.avgTurnaroundTime.toFixed(2)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Avg Turnaround Time
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: "rgba(255, 152, 0, 0.1)" }}>
            <CardContent sx={{ textAlign: "center" }}>
              <Schedule sx={{ fontSize: 40, color: "#FF9800", mb: 1 }} />
              <Typography
                variant="h4"
                sx={{ color: "#FF9800", fontWeight: "bold" }}
              >
                {averages.avgWaitingTime.toFixed(2)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Avg Waiting Time
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: "rgba(76, 175, 80, 0.1)" }}>
            <CardContent sx={{ textAlign: "center" }}>
              <TrendingUp sx={{ fontSize: 40, color: "#4CAF50", mb: 1 }} />
              <Typography
                variant="h4"
                sx={{ color: "#4CAF50", fontWeight: "bold" }}
              >
                {averages.totalTurnaroundTime}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Turnaround Time
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ backgroundColor: "rgba(255, 152, 0, 0.1)" }}>
            <CardContent sx={{ textAlign: "center" }}>
              <Assessment sx={{ fontSize: 40, color: "#FF9800", mb: 1 }} />
              <Typography
                variant="h4"
                sx={{ color: "#FF9800", fontWeight: "bold" }}
              >
                {averages.totalWaitingTime}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Waiting Time
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Detailed Process Results */}
      <Paper sx={{ p: 3 }}>
        <Typography
          variant="h5"
          gutterBottom
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          <Assessment color="primary" />
          Detailed Results - {algorithm.toUpperCase()} Scheduling
        </Typography>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "rgba(131, 140, 229, 0.1)" }}>
                <TableCell>
                  <strong>Process</strong>
                </TableCell>
                <TableCell>
                  <strong>Arrival Time</strong>
                </TableCell>
                <TableCell>
                  <strong>Burst Time</strong>
                </TableCell>
                {algorithm === "priority" && (
                  <TableCell>
                    <strong>Priority</strong>
                  </TableCell>
                )}
                <TableCell>
                  <strong>Completion Time</strong>
                </TableCell>
                <TableCell>
                  <strong>Turnaround Time</strong>
                </TableCell>
                <TableCell>
                  <strong>Waiting Time</strong>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {processes.map((process) => (
                <TableRow key={process.id} hover>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Computer color="primary" fontSize="small" />
                      <Chip
                        label={process.id}
                        color="primary"
                        size="small"
                        variant="outlined"
                      />
                      <Typography variant="body2">{process.name}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{formatTime(process.arrivalTime)}</TableCell>
                  <TableCell>{formatTime(process.burstTime)}</TableCell>
                  {algorithm === "priority" && (
                    <TableCell>
                      <Chip
                        label={process.priority}
                        color={
                          process.priority <= 3
                            ? "error"
                            : process.priority <= 6
                            ? "warning"
                            : "success"
                        }
                        size="small"
                      />
                    </TableCell>
                  )}
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {formatTime(process.completionTime)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={formatTime(process.turnaroundTime)}
                      color={getPerformanceColor(
                        process.turnaroundTime,
                        "turnaround"
                      )}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={formatTime(process.waitingTime)}
                      color={getPerformanceColor(
                        process.waitingTime,
                        "waiting"
                      )}
                      size="small"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Efficiency Metrics */}
      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography
          variant="h5"
          gutterBottom
          sx={{ display: "flex", alignItems: "center", gap: 1 }}
        >
          <TrendingUp color="primary" />
          Efficiency Metrics
        </Typography>

        <Grid container spacing={3} sx={{ justifyContent: "center" }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ backgroundColor: "rgba(76, 175, 80, 0.1)" }}>
              <CardContent sx={{ textAlign: "center" }}>
                <Computer sx={{ fontSize: 40, color: "#4CAF50", mb: 1 }} />
                <Typography
                  variant="h4"
                  sx={{ color: "#4CAF50", fontWeight: "bold" }}
                >
                  {(
                    ((averages.totalTurnaroundTime -
                      averages.totalWaitingTime) /
                      averages.totalTurnaroundTime) *
                    100
                  ).toFixed(1)}
                  %
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  CPU Utilization
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ backgroundColor: "rgba(33, 150, 243, 0.1)" }}>
              <CardContent sx={{ textAlign: "center" }}>
                <Assessment sx={{ fontSize: 40, color: "#2196F3", mb: 1 }} />
                <Typography
                  variant="h4"
                  sx={{ color: "#2196F3", fontWeight: "bold" }}
                >
                  {(
                    processes.length /
                    Math.max(...ganttChart.map((g) => g.endTime))
                  ).toFixed(2)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Throughput (processes/unit)
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default ResultsDisplay;
