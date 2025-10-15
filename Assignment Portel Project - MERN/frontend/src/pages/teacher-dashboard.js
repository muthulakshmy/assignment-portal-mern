import React, { useEffect, useState } from "react";
import api from "../api/api";
import {
  Button,
  Select,
  MenuItem,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer,
  Typography,
  IconButton,
  Menu, Chip
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";
import LogoutButton from "../components/logout-button";
import CreateAssignment from "./create-assignment";

export default function TeacherDashboard() {
  const [assignments, setAssignments] = useState([]);
  const [filter, setFilter] = useState("All");
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const navigate = useNavigate();
  const [open, setOpen] = useState(false)

  const fetchAssignments = async () => {
    const res = await api.get("/assignments");
    setAssignments(res.data);
  };

  useEffect(() => { fetchAssignments(); }, []);
  const handleMenuOpen = (event, assignment) => {
    setAnchorEl(event.currentTarget);
    setSelectedAssignment(assignment);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedAssignment(null);
  };
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this draft?")) return;
    await api.delete(`/assignments/${id}`);
    fetchAssignments();
  };

  const handlePublish = async (id) => {
    await api.post(`/assignments/${id}/publish`);
    fetchAssignments();
  };

  const handleComplete = async (id) => {
    await api.post(`/assignments/${id}/complete`);
    fetchAssignments();
  };

  const filtered = assignments.filter(
    (a) => filter === "All" || a.status === filter
  );

  return (

    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <Typography variant="h4" fontWeight="bold">
          Teacher Dashboard
        </Typography>
        <LogoutButton />
      </div>

      <div className="flex justify-end items-center gap-2 mb-4">
        <Button
          variant="contained"
          color="primary"
          onClick={() => setOpen(true)}
        >
          Create Assignment
        </Button>

        <Select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          size="small"
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Draft">Draft</MenuItem>
          <MenuItem value="Published">Published</MenuItem>
          <MenuItem value="Completed">Completed</MenuItem>
        </Select>
      </div>

      <TableContainer component={Paper} className="shadow-md">
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
              <TableCell><strong>Title</strong></TableCell>
              <TableCell><strong>Description</strong></TableCell>
              <TableCell><strong>Due Date</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.length > 0 ? (
              filtered.map((a) => (
                <TableRow key={a._id}>
                  <TableCell>{a.title}</TableCell>
                  <TableCell>{a.description}</TableCell>
                  <TableCell>
                    {new Date(a.dueDate).toLocaleDateString()}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={a.status}
                      color={
                        a.status === "Draft"
                          ? "warning"
                          : a.status === "Published"
                            ? "info"
                            : "success"
                      }
                      variant="filled"
                    />
                  </TableCell>

                  <TableCell align="center">
                    <IconButton
                      onClick={(e) => handleMenuOpen(e, a)}
                      size="small"
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>





                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No assignments found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        onMouseLeave={handleMenuClose}
      >
        {selectedAssignment && selectedAssignment.status === "Draft" && (
          <>
            <MenuItem
              onClick={() => handlePublish(selectedAssignment._id)}
            >
              Publish
            </MenuItem>
            <MenuItem
              onClick={() => handleDelete(selectedAssignment._id)}
              sx={{ color: "red" }}
            >
              Delete
            </MenuItem>
          </>
        )}

        {selectedAssignment && selectedAssignment.status === "Published" && (
          <MenuItem
            onClick={() => handleComplete(selectedAssignment._id)}
          >
            Mark Complete
          </MenuItem>
        )}

        <MenuItem
          onClick={() => {
            navigate(`/submissions/${selectedAssignment._id}`);
            handleMenuClose();
          }}
        >
          View Submissions
        </MenuItem>
      </Menu>
      <CreateAssignment open={open} setOpen={setOpen} fetchAssignments={fetchAssignments} />
    </div>


  );
}
