import React, { useState, useEffect } from "react";
import { Box, Paper, Typography, Chip, Tooltip } from "@mui/material";
import { Timeline, Computer } from "@mui/icons-material";

const colors = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#96CEB4",
  "#FECA57",
  "#FF9FF3",
  "#54A0FF",
  "#5F27CD",
  "#00D2D3",
  "#FF9F43",
  "#A55EEA",
  "#26DE81",
  "#FD79A8",
  "#FDCB6E",
  "#6C5CE7",
];

const GanttChart = ({ ganttChart, algorithm }) => {
  const [animatedBars, setAnimatedBars] = useState([]);
  const [currentBarIndex, setCurrentBarIndex] = useState(0);

  // Reset animation when ganttChart changes
  useEffect(() => {
    if (ganttChart && ganttChart.length > 0) {
      setAnimatedBars([]);
      setCurrentBarIndex(0);
    }
  }, [ganttChart]);

  // Animate bars progressively
  useEffect(() => {
    if (ganttChart && currentBarIndex < ganttChart.length) {
      const timer = setTimeout(() => {
        setAnimatedBars((prev) => [...prev, ganttChart[currentBarIndex]]);
        setCurrentBarIndex((prev) => prev + 1);
      }, 800); // 800ms delay between each bar

      return () => clearTimeout(timer);
    }
  }, [currentBarIndex, ganttChart]);

  if (!ganttChart || ganttChart.length === 0) {
    return null;
  }

  const maxTime = Math.max(...ganttChart.map((item) => item.endTime));
  const minTime = Math.min(...ganttChart.map((item) => item.startTime));
  const totalTime = maxTime - minTime;

  // Create unique process list for color mapping
  const uniqueProcesses = [
    ...new Set(ganttChart.map((item) => item.processId)),
  ];
  const processColors = {};
  uniqueProcesses.forEach((processId, index) => {
    processColors[processId] = colors[index % colors.length];
  });

  return (
    <Paper sx={{ p: 3, mt: 3 }}>
      <Typography
        variant="h5"
        gutterBottom
        sx={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        <Timeline color="primary" />
        Gantt Chart - {algorithm.toUpperCase()} Scheduling
      </Typography>

      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Visual representation of process execution timeline
        </Typography>

        {/* Process Legend */}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
          {uniqueProcesses.map((processId) => (
            <Chip
              key={processId}
              label={processId}
              sx={{
                backgroundColor: processColors[processId],
                color: "white",
                fontWeight: "bold",
              }}
              icon={<Computer />}
              size="small"
            />
          ))}
        </Box>
      </Box>

      {/* Gantt Chart */}
      <Box sx={{ overflowX: "auto" }}>
        <Box
          sx={{ minWidth: Math.max(600, totalTime * 50), position: "relative" }}
        >
          {/* Time axis */}
          <Box sx={{ height: 30, position: "relative", mb: 1 }}>
            {Array.from({ length: maxTime + 1 }, (_, i) => (
              <Box
                key={i}
                sx={{
                  position: "absolute",
                  left: `${(i / totalTime) * 100}%`,
                  transform: "translateX(-50%)",
                  fontSize: "12px",
                  color: "#D6B9FC",
                  fontWeight: "bold",
                }}
              >
                {i}
              </Box>
            ))}
          </Box>

          {/* Process bars */}
          <Box
            sx={{
              height: 60,
              position: "relative",
              border: "2px solid #838CE5",
              borderRadius: 1,
            }}
          >
            {animatedBars.map((item, index) => {
              const left = ((item.startTime - minTime) / totalTime) * 100;
              const width = ((item.endTime - item.startTime) / totalTime) * 100;

              return (
                <Tooltip
                  key={`${item.processId}-${item.startTime}-${index}`}
                  title={
                    <div>
                      <div>
                        <strong>Process:</strong> {item.processId}
                      </div>
                      <div>
                        <strong>Start Time:</strong> {item.startTime}
                      </div>
                      <div>
                        <strong>End Time:</strong> {item.endTime}
                      </div>
                      <div>
                        <strong>Duration:</strong>{" "}
                        {item.endTime - item.startTime}
                      </div>
                    </div>
                  }
                  arrow
                >
                  <Box
                    sx={{
                      position: "absolute",
                      left: `${left}%`,
                      width: `${width}%`,
                      height: "100%",
                      backgroundColor: processColors[item.processId],
                      border: "2px solid #FFFFFF",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "14px",
                      cursor: "pointer",
                      animation: "ganttBarSlideIn 0.6s ease-out forwards",
                      opacity: 0,
                      transform: "scaleX(0)",
                      transformOrigin: "left",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "scaleY(1.1) scaleX(1)",
                        zIndex: 10,
                        boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
                      },
                      "@keyframes ganttBarSlideIn": {
                        "0%": {
                          opacity: 0,
                          transform: "scaleX(0)",
                        },
                        "50%": {
                          opacity: 0.7,
                          transform: "scaleX(0.5)",
                        },
                        "100%": {
                          opacity: 1,
                          transform: "scaleX(1)",
                        },
                      },
                    }}
                  >
                    {item.processId}
                  </Box>
                </Tooltip>
              );
            })}
          </Box>

          {/* Time markers */}
          <Box sx={{ height: 20, position: "relative", mt: 1 }}>
            {animatedBars.map((item, index) => (
              <React.Fragment
                key={`marker-${item.processId}-${item.startTime}-${index}`}
              >
                <Box
                  sx={{
                    position: "absolute",
                    left: `${((item.startTime - minTime) / totalTime) * 100}%`,
                    transform: "translateX(-50%)",
                    width: "1px",
                    height: "10px",
                    backgroundColor: "#838CE5",
                    animation: "fadeIn 0.3s ease-out forwards",
                    opacity: 0,
                    "@keyframes fadeIn": {
                      "0%": { opacity: 0 },
                      "100%": { opacity: 1 },
                    },
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    left: `${((item.endTime - minTime) / totalTime) * 100}%`,
                    transform: "translateX(-50%)",
                    width: "1px",
                    height: "10px",
                    backgroundColor: "#838CE5",
                    animation: "fadeIn 0.3s ease-out forwards",
                    animationDelay: "0.3s",
                    opacity: 0,
                    "@keyframes fadeIn": {
                      "0%": { opacity: 0 },
                      "100%": { opacity: 1 },
                    },
                  }}
                />
              </React.Fragment>
            ))}
          </Box>
        </Box>
      </Box>

      {/* Execution Order */}
      <Box sx={{ mt: 3 }}>
        <Typography variant="h6" gutterBottom>
          Execution Order
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {animatedBars.map((item, index) => (
            <Chip
              key={`execution-${item.processId}-${item.startTime}-${index}`}
              label={`${item.processId} (${item.startTime}-${item.endTime})`}
              sx={{
                backgroundColor: processColors[item.processId],
                color: "white",
                fontWeight: "bold",
                opacity: 0,
                animation: "chipFadeIn 0.4s ease-out forwards",
                animationDelay: `${index * 0.8 + 0.2}s`,
                "@keyframes chipFadeIn": {
                  "0%": {
                    opacity: 0,
                    transform: "translateY(10px)",
                  },
                  "100%": {
                    opacity: 0.9,
                    transform: "translateY(0)",
                  },
                },
              }}
              size="medium"
            />
          ))}
        </Box>
      </Box>

      {/* Statistics */}
      <Box
        sx={{
          mt: 3,
          p: 2,
          backgroundColor: "rgba(131, 140, 229, 0.1)",
          borderRadius: 1,
        }}
      >
        <Typography variant="body2" color="text.secondary">
          <strong>Total Execution Time:</strong> {maxTime} units |
          <strong> Context Switches:</strong> {ganttChart.length - 1} |
          <strong> Processes:</strong> {uniqueProcesses.length}
        </Typography>
      </Box>
    </Paper>
  );
};

export default GanttChart;
