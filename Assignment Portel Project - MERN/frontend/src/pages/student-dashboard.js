import React, { useEffect, useState } from "react";
import api from "../api/api";
import { Button, TextField } from "@mui/material";
import LogoutButton from "../components/logout-button";

export default function StudentDashboard() {
  const [assignments, setAssignments] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    const fetchAssignments = async () => {
      const res = await api.get("/assignments");
      setAssignments(res.data);
    };
    fetchAssignments();
  }, []);

  const handleSubmit = async (id) => {
    try {
      await api.post(`/assignments/${id}/submit`, { answer: answers[id] });
      alert("Submitted!");
    } catch (err) {
      alert(err.response?.data?.message || "Submission failed");
    }
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <LogoutButton />
      </div>


      <div className="p-4">
        {
          assignments?.length > 0 ? (<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assignments.map((a) => (
              <div
                key={a._id}
                className="border p-4 rounded shadow-md flex flex-col gap-2 bg-white"
              >
                <h2 className="font-bold text-lg">{a.title}</h2>
                <p className="text-gray-700">{a.description}</p>

                <TextField
                  fullWidth
                  placeholder="Your answer"
                  value={answers[a._id] || ""}
                  onChange={(e) =>
                    setAnswers({ ...answers, [a._id]: e.target.value })
                  }
                  disabled={a.submitted}
                />

                <Button
                  variant="contained"
                  onClick={() => handleSubmit(a._id)}
                  disabled={a.submitted}
                >
                  {a.submitted ? "Submitted" : "Submit"}
                </Button>
              </div>
            ))}
          </div>) : (<p>No assignments available.</p>)
        }
      </div>

    </div>
  );
}
