import React, { useEffect, useState } from "react";
import api from "../api/api";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer,
  Typography,
  CircularProgress,
  Button,
} from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import LogoutButton from "../components/logout-button";

export default function SubmissionsPage() {
  const { id } = useParams();
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); 

  const fetchSubmissions = async () => {
    try {
      const res = await api.get(`/assignments/${id}/submissions`);
      setSubmissions(res.data);
      console.log(res,"resesesees")
    } catch (err) {
      console.error("Error fetching submissions:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, [id]);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <Typography variant="h4" fontWeight="bold">
          Submissions
        </Typography>
        <LogoutButton />
      </div>
  <Button
        variant="outlined"
        sx={{ mb: 3 }}
        onClick={() => navigate("/teacher-dashboard")}
      >
        Back to Dashboard
      </Button>
      {loading ? (
        <div className="flex justify-center mt-20">
          <CircularProgress />
        </div>
      ) : submissions.length === 0 ? (
        <Typography variant="body1" align="center" sx={{ mt: 4 }}>
          No submissions yet.
        </Typography>
      ) : (
        <TableContainer component={Paper} className="shadow-md">
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
                <TableCell><strong>Student Name</strong></TableCell>
                <TableCell><strong>Answer</strong></TableCell>
                <TableCell><strong>Submitted On</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {submissions.map((s) => (
                <TableRow key={s._id}>
                  <TableCell>{s.student?.name || "Unknown"}</TableCell>
                  <TableCell>{s.answer}</TableCell>
                  <TableCell>{new Date(s.submittedAt).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
}
