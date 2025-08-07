// src/components/DashboardThumba.js
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  LabelList,
} from "recharts";
import "../styles/dashboard.css";

const DashboardThumba = () => {
  const scannedData = [
    { week: "W1", defective: 5, total: 30 },
    { week: "W2", defective: 10, total: 33 },
    { week: "W3", defective: 9, total: 29 },
    { week: "W4", defective: 8, total: 30 },
    { week: "W5", defective: 10, total: 37 },
    { week: "W6", defective: 9, total: 39 },
  ];

  const costSavings = [
    { week: "W1", savings: 50000 },
    { week: "W2", savings: 65000 },
    { week: "W3", savings: 82000 },
    { week: "W4", savings: 100000 },
    { week: "W5", savings: 120000 },
    { week: "W6", savings: 150000 },
  ];

  const scanTime = [
    { week: "W1", time: 2.17 },
    { week: "W2", time: 1.24 },
    { week: "W3", time: 1.8 },
    { week: "W4", time: 1.6 },
    { week: "W5", time: 1.4 },
    { week: "W6", time: 1.3 },
  ];

  const defectReasons = [
    { reason: "Unassignments", percent: 13.57 },
    { reason: "Uniformity", percent: 10.89 },
    { reason: "Unrecognised", percent: 10.57 },
    { reason: "Formatting", percent: 10.53 },
    { reason: "Comprehension", percent: 10.33 },
    { reason: "Anonymity", percent: 9.1 },
  ];

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Scanning Dashboard</h1>

      <div className="charts-row">
        <div className="chart-card large">
          <h2>Scanned Stories Count</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={scannedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="defective" fill="#8E44AD" name="Defective User Stories" />
              <Bar dataKey="total" fill="#BB8FCE" name="Total Scanned Stories" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card large">
          <h2>Cumulative Cost Savings</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={costSavings}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="savings"
                stroke="#F39C12"
                strokeWidth={2}
              >
                <LabelList dataKey="savings" position="top" />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card medium">
          <h2>Avg. Time to Scan (s)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart layout="vertical" data={scanTime}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="week" type="category" />
              <Tooltip />
              <Bar dataKey="time" fill="#6C5CE7" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card medium">
          <h2>Defect Distribution (%)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart layout="vertical" data={defectReasons}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="reason" type="category" />
              <Tooltip />
              <Bar dataKey="percent" fill="#A29BFE" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardThumba;
