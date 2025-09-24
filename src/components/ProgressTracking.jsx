// src/components/ProgressTracking.js
import React from 'react';
import { Bar, Line } from 'react-chartjs-2';
import ErrorBoundary from './ErrorBoundary.jsx';

const ProgressTracking = () => {
  return (
    <section id="progress-tracking" className="progress-tracking">
      <h2>Progress Tracking and Notifications</h2>
      <div className="charts-container">
        <ErrorBoundary>
          <Bar
            data={{
              labels: ['Completed', 'In Progress', 'Pending'],
              datasets: [
                {
                  label: 'Task Completion Overview',
                  data: [75, 45, 90],
                  backgroundColor: ['#4CAF50', '#FFC107', '#F44336'],
                },
              ],
            }}
          />
        </ErrorBoundary>
        <ErrorBoundary>
          <Line
            data={{
              labels: ['Week 1', 'Week 2'],
              datasets: [
                {
                  label: 'Weekly Progress',
                  data: [50, 75],
                  borderColor: '#2196F3',
                  fill: false,
                },
              ],
            }}
          />
        </ErrorBoundary>
      </div>
    </section>
  );
};

export default ProgressTracking;
