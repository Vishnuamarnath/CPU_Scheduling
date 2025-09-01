import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from "@mui/material";
import CPUScheduler from "./components/CPUScheduler";
import "./App.css";

// Custom theme with the specified color palette
const theme = createTheme({
  palette: {
    primary: {
      main: "#838CE5",
    },
    secondary: {
      main: "#D6B9FC",
    },
    background: {
      default: "#50207A",
      paper: "rgba(255, 255, 255, 0.1)",
    },
    text: {
      primary: "#D6B9FC",
      secondary: "#FFFFFF",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      color: "#D6B9FC",
      fontWeight: "700",
      fontFamily: '"Poppins", "Segoe UI", sans-serif',
      letterSpacing: "-0.02em",
    },
    h2: {
      color: "#D6B9FC",
      fontWeight: "600",
      fontFamily: '"Poppins", "Segoe UI", sans-serif',
      letterSpacing: "-0.01em",
    },
    h3: {
      color: "#D6B9FC",
      fontFamily: '"Poppins", "Segoe UI", sans-serif',
    },
    h4: {
      color: "#D6B9FC",
      fontFamily: '"Poppins", "Segoe UI", sans-serif',
    },
    h5: {
      color: "#D6B9FC",
      fontFamily: '"Poppins", "Segoe UI", sans-serif',
    },
    h6: {
      color: "#D6B9FC",
      fontFamily: '"Poppins", "Segoe UI", sans-serif',
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(131, 140, 229, 0.3)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        contained: {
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
        },
        outlined: {
          borderColor: "#D6B9FC",
          color: "#D6B9FC",
          fontWeight: "bold",
          "&:hover": {
            borderColor: "#D6B9FC",
            backgroundColor: "rgba(214, 185, 252, 0.1)",
            color: "#D6B9FC",
          },
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #50207A 0%, #6a2a9e 100%)",
          padding: "20px 0",
        }}
      >
        <Container maxWidth="xl">
          <Paper
            elevation={3}
            sx={{
              padding: 4,
              marginBottom: 4,
              textAlign: "center",
            }}
          >
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                cursor: "pointer",
                transition: "all 0.3s ease-in-out",
                background: "linear-gradient(45deg, #D6B9FC, #838CE5, #D6B9FC)",
                backgroundSize: "200% 200%",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "gradientShift 3s ease infinite",
                "&:hover": {
                  transform: "scale(1.05) translateY(-5px)",
                  textShadow: "0 0 20px rgba(131, 140, 229, 0.6)",
                  filter: "drop-shadow(0 5px 15px rgba(214, 185, 252, 0.3))",
                  animation:
                    "gradientShift 0.5s ease infinite, pulse 1s ease-in-out infinite",
                },
              }}
            >
              CPU Scheduling Simulator
            </Typography>
          </Paper>

          <CPUScheduler />
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;
