// CPU Scheduling Algorithms Implementation

// First Come First Serve (FCFS) Scheduling
export const fcfsScheduling = (processes) => {
  try {
    // Sort processes by arrival time
    const sortedProcesses = [...processes].sort(
      (a, b) => a.arrivalTime - b.arrivalTime
    );

    let currentTime = 0;
    const ganttChart = [];
    const results = [];

    for (const process of sortedProcesses) {
      // If CPU is idle, advance time to process arrival
      if (currentTime < process.arrivalTime) {
        currentTime = process.arrivalTime;
      }

      const startTime = currentTime;
      const endTime = currentTime + process.burstTime;

      // Add to Gantt chart
      ganttChart.push({
        processId: process.id,
        startTime,
        endTime,
      });

      // Calculate times
      const completionTime = endTime;
      const turnaroundTime = completionTime - process.arrivalTime;
      const waitingTime = turnaroundTime - process.burstTime;
      const responseTime = startTime - process.arrivalTime;

      results.push({
        ...process,
        completionTime,
        turnaroundTime,
        waitingTime,
        responseTime,
      });

      currentTime = endTime;
    }

    // Calculate averages
    const totalTurnaroundTime = results.reduce(
      (sum, p) => sum + p.turnaroundTime,
      0
    );
    const totalWaitingTime = results.reduce((sum, p) => sum + p.waitingTime, 0);
    const avgTurnaroundTime = totalTurnaroundTime / results.length;
    const avgWaitingTime = totalWaitingTime / results.length;

    return {
      processes: results,
      ganttChart,
      averages: {
        totalTurnaroundTime,
        totalWaitingTime,
        avgTurnaroundTime,
        avgWaitingTime,
      },
    };
  } catch (error) {
    throw new Error(`FCFS Scheduling Error: ${error.message}`);
  }
};

// Shortest Job First (SJF) Scheduling - Non-preemptive
export const sjfScheduling = (processes) => {
  try {
    const remainingProcesses = [...processes];
    const completedProcesses = [];
    const ganttChart = [];
    let currentTime = 0;

    while (remainingProcesses.length > 0) {
      // Find processes that have arrived
      const availableProcesses = remainingProcesses.filter(
        (p) => p.arrivalTime <= currentTime
      );

      if (availableProcesses.length === 0) {
        // No process available, advance time to next arrival
        const nextArrival = Math.min(
          ...remainingProcesses.map((p) => p.arrivalTime)
        );
        currentTime = nextArrival;
        continue;
      }

      // Select process with shortest burst time
      const shortestProcess = availableProcesses.reduce((shortest, current) =>
        current.burstTime < shortest.burstTime ? current : shortest
      );

      const startTime = currentTime;
      const endTime = currentTime + shortestProcess.burstTime;

      // Add to Gantt chart
      ganttChart.push({
        processId: shortestProcess.id,
        startTime,
        endTime,
      });

      // Calculate times
      const completionTime = endTime;
      const turnaroundTime = completionTime - shortestProcess.arrivalTime;
      const waitingTime = turnaroundTime - shortestProcess.burstTime;
      const responseTime = startTime - shortestProcess.arrivalTime;

      completedProcesses.push({
        ...shortestProcess,
        completionTime,
        turnaroundTime,
        waitingTime,
        responseTime,
      });

      // Remove completed process and advance time
      const processIndex = remainingProcesses.findIndex(
        (p) => p.id === shortestProcess.id
      );
      remainingProcesses.splice(processIndex, 1);
      currentTime = endTime;
    }

    // Calculate averages
    const totalTurnaroundTime = completedProcesses.reduce(
      (sum, p) => sum + p.turnaroundTime,
      0
    );
    const totalWaitingTime = completedProcesses.reduce(
      (sum, p) => sum + p.waitingTime,
      0
    );
    const avgTurnaroundTime = totalTurnaroundTime / completedProcesses.length;
    const avgWaitingTime = totalWaitingTime / completedProcesses.length;

    return {
      processes: completedProcesses,
      ganttChart,
      averages: {
        totalTurnaroundTime,
        totalWaitingTime,
        avgTurnaroundTime,
        avgWaitingTime,
      },
    };
  } catch (error) {
    throw new Error(`SJF Scheduling Error: ${error.message}`);
  }
};

// Priority Scheduling - Non-preemptive (Lower number = Higher priority)
export const priorityScheduling = (processes) => {
  try {
    const remainingProcesses = [...processes];
    const completedProcesses = [];
    const ganttChart = [];
    let currentTime = 0;

    while (remainingProcesses.length > 0) {
      // Find processes that have arrived
      const availableProcesses = remainingProcesses.filter(
        (p) => p.arrivalTime <= currentTime
      );

      if (availableProcesses.length === 0) {
        // No process available, advance time to next arrival
        const nextArrival = Math.min(
          ...remainingProcesses.map((p) => p.arrivalTime)
        );
        currentTime = nextArrival;
        continue;
      }

      // Select process with highest priority (lowest number)
      const highestPriorityProcess = availableProcesses.reduce(
        (highest, current) =>
          current.priority < highest.priority ? current : highest
      );

      const startTime = currentTime;
      const endTime = currentTime + highestPriorityProcess.burstTime;

      // Add to Gantt chart
      ganttChart.push({
        processId: highestPriorityProcess.id,
        startTime,
        endTime,
      });

      // Calculate times
      const completionTime = endTime;
      const turnaroundTime =
        completionTime - highestPriorityProcess.arrivalTime;
      const waitingTime = turnaroundTime - highestPriorityProcess.burstTime;
      const responseTime = startTime - highestPriorityProcess.arrivalTime;

      completedProcesses.push({
        ...highestPriorityProcess,
        completionTime,
        turnaroundTime,
        waitingTime,
        responseTime,
      });

      // Remove completed process and advance time
      const processIndex = remainingProcesses.findIndex(
        (p) => p.id === highestPriorityProcess.id
      );
      remainingProcesses.splice(processIndex, 1);
      currentTime = endTime;
    }

    // Calculate averages
    const totalTurnaroundTime = completedProcesses.reduce(
      (sum, p) => sum + p.turnaroundTime,
      0
    );
    const totalWaitingTime = completedProcesses.reduce(
      (sum, p) => sum + p.waitingTime,
      0
    );
    const avgTurnaroundTime = totalTurnaroundTime / completedProcesses.length;
    const avgWaitingTime = totalWaitingTime / completedProcesses.length;

    return {
      processes: completedProcesses,
      ganttChart,
      averages: {
        totalTurnaroundTime,
        totalWaitingTime,
        avgTurnaroundTime,
        avgWaitingTime,
      },
    };
  } catch (error) {
    throw new Error(`Priority Scheduling Error: ${error.message}`);
  }
};

// Round Robin Scheduling
export const roundRobinScheduling = (processes, timeQuantum) => {
  try {
    if (timeQuantum <= 0) {
      throw new Error("Time quantum must be greater than 0");
    }

    // Initialize process data
    const processQueue = processes
      .map((p) => ({
        ...p,
        remainingTime: p.burstTime,
        responseTime: -1,
        firstRun: true,
      }))
      .sort((a, b) => a.arrivalTime - b.arrivalTime);

    const completedProcesses = [];
    const ganttChart = [];
    const readyQueue = [];
    let currentTime = 0;
    let processIndex = 0;

    while (completedProcesses.length < processes.length) {
      // Add newly arrived processes to ready queue
      while (
        processIndex < processQueue.length &&
        processQueue[processIndex].arrivalTime <= currentTime
      ) {
        readyQueue.push(processQueue[processIndex]);
        processIndex++;
      }

      if (readyQueue.length === 0) {
        // No process in ready queue, advance time to next arrival
        if (processIndex < processQueue.length) {
          currentTime = processQueue[processIndex].arrivalTime;
        }
        continue;
      }

      // Get next process from ready queue
      const currentProcess = readyQueue.shift();
      const startTime = currentTime;

      // Set response time for first run
      if (currentProcess.firstRun) {
        currentProcess.responseTime = startTime - currentProcess.arrivalTime;
        currentProcess.firstRun = false;
      }

      // Execute for time quantum or remaining time, whichever is smaller
      const executionTime = Math.min(timeQuantum, currentProcess.remainingTime);
      const endTime = startTime + executionTime;

      // Add to Gantt chart
      ganttChart.push({
        processId: currentProcess.id,
        startTime,
        endTime,
      });

      // Update times
      currentTime = endTime;
      currentProcess.remainingTime -= executionTime;

      // Check if process is completed
      if (currentProcess.remainingTime === 0) {
        const completionTime = currentTime;
        const turnaroundTime = completionTime - currentProcess.arrivalTime;
        const waitingTime = turnaroundTime - currentProcess.burstTime;

        completedProcesses.push({
          ...currentProcess,
          completionTime,
          turnaroundTime,
          waitingTime,
          remainingTime: undefined,
          firstRun: undefined,
        });
      } else {
        // Add newly arrived processes before putting current process back
        while (
          processIndex < processQueue.length &&
          processQueue[processIndex].arrivalTime <= currentTime
        ) {
          readyQueue.push(processQueue[processIndex]);
          processIndex++;
        }
        // Put process back in ready queue
        readyQueue.push(currentProcess);
      }
    }

    // Calculate averages
    const totalTurnaroundTime = completedProcesses.reduce(
      (sum, p) => sum + p.turnaroundTime,
      0
    );
    const totalWaitingTime = completedProcesses.reduce(
      (sum, p) => sum + p.waitingTime,
      0
    );
    const avgTurnaroundTime = totalTurnaroundTime / completedProcesses.length;
    const avgWaitingTime = totalWaitingTime / completedProcesses.length;

    return {
      processes: completedProcesses,
      ganttChart,
      averages: {
        totalTurnaroundTime,
        totalWaitingTime,
        avgTurnaroundTime,
        avgWaitingTime,
      },
    };
  } catch (error) {
    throw new Error(`Round Robin Scheduling Error: ${error.message}`);
  }
};
