import React, { useState, useCallback, useRef } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Alert,
  Divider,
  Chip,
  Card,
  CardContent,
  TextField,
  InputAdornment,
} from "@mui/material";
import { PlayArrow, Refresh, Info, Timer } from "@mui/icons-material";
import ProcessInput from "./ProcessInput";
import GanttChart from "./GanttChart";
import ResultsDisplay from "./ResultsDisplay";
import {
  fcfsScheduling,
  sjfScheduling,
  priorityScheduling,
  roundRobinScheduling,
} from "../utils/schedulingAlgorithms";

const schedulingAlgorithms = [
  {
    value: "fcfs",
    label: "First Come First Serve (FCFS)",
    description: "Processes are executed in the order they arrive",
  },
  {
    value: "sjf",
    label: "Shortest Job First (SJF)",
    description: "Process with shortest burst time is executed first",
  },
  {
    value: "priority",
    label: "Priority Scheduling",
    description: "Process with highest priority is executed first",
  },
  {
    value: "roundrobin",
    label: "Round Robin",
    description: "Each process gets equal time slice in circular order",
  },
];

const CPUScheduler = () => {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("");
  const [processes, setProcesses] = useState([]);
  const [timeQuantum, setTimeQuantum] = useState(2);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Ref for auto-scrolling to results
  const resultsRef = useRef(null);

  const handleAlgorithmChange = useCallback((event) => {
    setSelectedAlgorithm(event.target.value);
    setResults(null);
    setError("");
  }, []);

  const executeScheduling = useCallback(async () => {
    try {
      setIsLoading(true);
      setError("");

      if (!selectedAlgorithm) {
        throw new Error("Please select a scheduling algorithm");
      }

      if (processes.length === 0) {
        throw new Error("Please add at least one process");
      }

      // Validate processes
      for (const process of processes) {
        if (process.arrivalTime < 0 || process.burstTime <= 0) {
          throw new Error(
            "Arrival time must be >= 0 and burst time must be > 0"
          );
        }
        if (
          selectedAlgorithm === "priority" &&
          (process.priority < 1 || process.priority > 10)
        ) {
          throw new Error("Priority must be between 1 and 10");
        }
      }

      let result;

      switch (selectedAlgorithm) {
        case "fcfs":
          result = fcfsScheduling(processes);
          break;
        case "sjf":
          result = sjfScheduling(processes);
          break;
        case "priority":
          result = priorityScheduling(processes);
          break;
        case "roundrobin":
          if (timeQuantum <= 0) {
            throw new Error("Time quantum must be greater than 0");
          }
          result = roundRobinScheduling(processes, timeQuantum);
          break;
        default:
          throw new Error("Invalid scheduling algorithm");
      }

      setResults(result);

      // Auto-scroll to results after simulation
      setTimeout(() => {
        if (resultsRef.current) {
          resultsRef.current.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);
    } catch (err) {
      setError(err.message);
      setResults(null);
    } finally {
      setIsLoading(false);
    }
  }, [selectedAlgorithm, processes, timeQuantum]);

  const resetSimulation = useCallback(() => {
    setSelectedAlgorithm("");
    setProcesses([]);
    setTimeQuantum(2);
    setResults(null);
    setError("");
  }, []);

  const selectedAlgorithmInfo = schedulingAlgorithms.find(
    (alg) => alg.value === selectedAlgorithm
  );

  return (
    <Box>
      {/* Top Section - Algorithm Selection and Process Configuration Side by Side */}
      <Box sx={{ display: "flex", gap: 3, mb: 3, flexWrap: "wrap" }}>
        {/* Left Panel - Algorithm Selection */}
        <Box sx={{ flex: "0 0 33.333%", minWidth: "300px" }}>
          <Paper
            sx={{
              p: 3,
              height: "fit-content",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Typography
              variant="h5"
              gutterBottom
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              <Info color="primary" />
              Algorithm Selection
            </Typography>

            <FormControl fullWidth margin="normal">
              <InputLabel id="algorithm-select-label">
                Choose Scheduling Algorithm
              </InputLabel>
              <Select
                labelId="algorithm-select-label"
                value={selectedAlgorithm}
                label="Choose Scheduling Algorithm"
                onChange={handleAlgorithmChange}
                MenuProps={{
                  PaperProps: {
                    className: "algorithm-dropdown-menu",
                  },
                }}
                sx={{
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#838CE5",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#838CE5",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "#838CE5",
                  },
                }}
              >
                {schedulingAlgorithms.map((algorithm) => (
                  <MenuItem key={algorithm.value} value={algorithm.value}>
                    {algorithm.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {selectedAlgorithmInfo && (
              <Card sx={{ mt: 2, backgroundColor: "rgba(131, 140, 229, 0.1)" }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {selectedAlgorithmInfo.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedAlgorithmInfo.description}
                  </Typography>
                </CardContent>
              </Card>
            )}

            {/* Time Quantum Input for Round Robin */}
            {selectedAlgorithm === "roundrobin" && (
              <Box sx={{ mt: 2 }}>
                <TextField
                  label="Time Quantum"
                  type="number"
                  value={timeQuantum}
                  onChange={(e) =>
                    setTimeQuantum(parseInt(e.target.value) || 1)
                  }
                  fullWidth
                  margin="normal"
                  inputProps={{ min: 1 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Timer color="primary" />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "#838CE5",
                      },
                      "&:hover fieldset": {
                        borderColor: "#838CE5",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "#838CE5",
                      },
                    },
                  }}
                  helperText="Time slice for each process in Round Robin scheduling"
                />
              </Box>
            )}

            <Divider sx={{ my: 3 }} />

            <Box sx={{ display: "flex", gap: 2, flexDirection: "column" }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<PlayArrow />}
                onClick={executeScheduling}
                disabled={
                  !selectedAlgorithm || processes.length === 0 || isLoading
                }
                fullWidth
                sx={{
                  backgroundColor: "#838CE5",
                  color: "#50207A",
                  fontWeight: "bold",
                  "&:hover": {
                    backgroundColor: "#6a73d1",
                    color: "#50207A",
                  },
                  "&:disabled": {
                    backgroundColor: "rgba(131, 140, 229, 0.3)",
                    color: "rgba(80, 32, 122, 0.5)",
                  },
                }}
              >
                {isLoading ? "Simulating..." : "Run Simulation"}
              </Button>

              <Button
                variant="outlined"
                size="large"
                startIcon={<Refresh />}
                onClick={resetSimulation}
                fullWidth
                sx={{
                  borderColor: "#D6B9FC",
                  color: "#D6B9FC",
                  fontWeight: "bold",
                  "&:hover": {
                    borderColor: "#D6B9FC",
                    backgroundColor: "rgba(214, 185, 252, 0.1)",
                    color: "#D6B9FC",
                  },
                }}
              >
                Reset All
              </Button>
            </Box>
          </Paper>
        </Box>

        {/* Right Panel - Process Configuration */}
        <Box sx={{ flex: "1", minWidth: "400px" }}>
          <ProcessInput
            processes={processes}
            setProcesses={setProcesses}
            selectedAlgorithm={selectedAlgorithm}
          />
        </Box>
      </Box>

      {/* Error Display */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Results Section */}
      {results && (
        <Box ref={resultsRef} sx={{ mt: 3 }}>
          <GanttChart
            ganttChart={results.ganttChart}
            algorithm={selectedAlgorithm}
          />
          <ResultsDisplay results={results} algorithm={selectedAlgorithm} />
        </Box>
      )}
    </Box>
  );
};

export default CPUScheduler;
