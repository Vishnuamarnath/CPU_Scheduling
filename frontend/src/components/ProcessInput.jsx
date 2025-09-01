import React, { useState, useCallback } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Tooltip,
  Chip,
  Grid,
  InputAdornment,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Schedule,
  Star,
  Computer,
} from "@mui/icons-material";

const ProcessInput = ({ processes, setProcesses, selectedAlgorithm }) => {
  const [newProcess, setNewProcess] = useState({
    name: "",
    arrivalTime: "",
    burstTime: "",
    priority: "1",
  });

  const handleInputChange = useCallback((field, value) => {
    setNewProcess((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const addProcess = useCallback(() => {
    try {
      const arrivalTime = parseInt(newProcess.arrivalTime) || 0;
      const burstTime = parseInt(newProcess.burstTime);
      const priority = parseInt(newProcess.priority) || 1;

      if (!newProcess.name.trim()) {
        throw new Error("Process name is required");
      }

      if (burstTime <= 0) {
        throw new Error("Burst time must be greater than 0");
      }

      if (arrivalTime < 0) {
        throw new Error("Arrival time cannot be negative");
      }

      if (selectedAlgorithm === "priority" && (priority < 1 || priority > 10)) {
        throw new Error("Priority must be between 1 and 10");
      }

      const processId = `P${processes.length + 1}`;
      const newProcessData = {
        id: processId,
        name: newProcess.name.trim(),
        arrivalTime,
        burstTime,
        priority: selectedAlgorithm === "priority" ? priority : 1,
      };

      setProcesses((prev) => [...prev, newProcessData]);
      setNewProcess({
        name: "",
        arrivalTime: "",
        burstTime: "",
        priority: "1",
      });
    } catch (error) {
      alert(error.message);
    }
  }, [newProcess, processes, selectedAlgorithm, setProcesses]);

  const removeProcess = useCallback(
    (index) => {
      setProcesses((prev) => prev.filter((_, i) => i !== index));
    },
    [setProcesses]
  );

  const handleKeyPress = useCallback(
    (event) => {
      if (event.key === "Enter") {
        addProcess();
      }
    },
    [addProcess]
  );

  return (
    <Paper sx={{ p: 3 }}>
      <Typography
        variant="h5"
        gutterBottom
        sx={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        <Computer color="primary" />
        Process Configuration
      </Typography>

      {/* Process Input Form */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Add New Process
        </Typography>

        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={3}>
            <TextField
              label="Process Name"
              value={newProcess.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              onKeyPress={handleKeyPress}
              fullWidth
              placeholder="e.g., Process 1"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Computer color="primary" />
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
            />
          </Grid>

          <Grid item xs={12} sm={2}>
            <TextField
              label="Arrival Time"
              type="number"
              value={newProcess.arrivalTime}
              onChange={(e) => handleInputChange("arrivalTime", e.target.value)}
              onKeyPress={handleKeyPress}
              fullWidth
              inputProps={{ min: 0 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Schedule color="primary" />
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
            />
          </Grid>

          <Grid item xs={12} sm={2}>
            <TextField
              label="Burst Time"
              type="number"
              value={newProcess.burstTime}
              onChange={(e) => handleInputChange("burstTime", e.target.value)}
              onKeyPress={handleKeyPress}
              fullWidth
              inputProps={{ min: 1 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Computer color="primary" />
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
            />
          </Grid>

          {selectedAlgorithm === "priority" && (
            <Grid item xs={12} sm={2}>
              <TextField
                label="Priority (1-10)"
                type="number"
                value={newProcess.priority}
                onChange={(e) => handleInputChange("priority", e.target.value)}
                onKeyPress={handleKeyPress}
                fullWidth
                inputProps={{ min: 1, max: 10 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Star color="primary" />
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
                helperText="Lower number = Higher priority"
              />
            </Grid>
          )}

          <Grid item xs={12} sm={selectedAlgorithm === "priority" ? 3 : 3}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={addProcess}
              fullWidth
              size="large"
              disabled={!newProcess.name.trim() || !newProcess.burstTime}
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
              Add Process
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Process Table */}
      {processes.length > 0 && (
        <Box>
          <Typography variant="h6" gutterBottom>
            Process List ({processes.length} processes)
          </Typography>

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>Process ID</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Process Name</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Arrival Time</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Burst Time</strong>
                  </TableCell>
                  {selectedAlgorithm === "priority" && (
                    <TableCell>
                      <strong>Priority</strong>
                    </TableCell>
                  )}
                  <TableCell>
                    <strong>Actions</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {processes.map((process, index) => (
                  <TableRow key={process.id} hover>
                    <TableCell>
                      <Chip
                        label={process.id}
                        color="primary"
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>{process.name}</TableCell>
                    <TableCell>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Schedule fontSize="small" color="action" />
                        {process.arrivalTime}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <Computer fontSize="small" color="action" />
                        {process.burstTime}
                      </Box>
                    </TableCell>
                    {selectedAlgorithm === "priority" && (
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
                          icon={<Star />}
                        />
                      </TableCell>
                    )}
                    <TableCell>
                      <Tooltip title="Remove Process">
                        <IconButton
                          onClick={() => removeProcess(index)}
                          color="error"
                          size="small"
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}

      {processes.length === 0 && (
        <Box
          sx={{
            textAlign: "center",
            py: 4,
            backgroundColor: "rgba(131, 140, 229, 0.05)",
            borderRadius: 2,
            border: "2px dashed #838CE5",
          }}
        >
          <Computer sx={{ fontSize: 48, color: "#838CE5", mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No processes added yet
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Add processes above to start the simulation
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default ProcessInput;
