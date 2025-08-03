
import React, { useEffect, useState } from "react";
import { fetchJobs, updateJobStatus, createJob } from "./api";

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [newJobRole, setNewJobRole] = useState("");

  useEffect(() => {
    fetchJobs().then((res) => {
      setJobs(res.data);
    });
  }, []);

  const updateStatus = async (id, status) => {
    await updateJobStatus(id, status);
    const updated = await fetchJobs();
    setJobs(updated.data);
  };

  const addNewJob = async (e) => {
    e.preventDefault();
    if (!newJobRole.trim()) return;
    
    await createJob(newJobRole);
    setNewJobRole("");
    const updated = await fetchJobs();
    setJobs(updated.data);
  };

  return (
    <div>
      <div style={{ marginBottom: 20, padding: 15, backgroundColor: "#f5f5f5", borderRadius: 5 }}>
        <h3>Add New Job</h3>
        <form onSubmit={addNewJob} style={{ display: "flex", gap: 10 }}>
          <input
            type="text"
            value={newJobRole}
            onChange={(e) => setNewJobRole(e.target.value)}
            placeholder="Enter job role (e.g., Frontend Developer)"
            style={{ flex: 1, padding: 8, borderRadius: 4, border: "1px solid #ccc" }}
          />
          <button type="submit" style={{ padding: 8, backgroundColor: "#007bff", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
            Add Job
          </button>
        </form>
      </div>
      
      {jobs.map((job) => (
        <div key={job._id} style={{ marginBottom: 20, padding: 15, border: "1px solid #ddd", borderRadius: 5, backgroundColor: "white" }}>
          <div style={{ fontSize: "18px", fontWeight: "bold", marginBottom: 5 }}>{job.role}</div>
          <div style={{ marginBottom: 10 }}>
            <span style={{ 
              padding: "4px 8px", 
              borderRadius: "12px", 
              fontSize: "12px", 
              fontWeight: "bold",
              backgroundColor: job.status === "Applied" ? "#fff3cd" : 
                             job.status === "Reviewed" ? "#d1ecf1" : 
                             job.status === "Arrived" ? "#d4edda" : "#f8d7da",
              color: job.status === "Applied" ? "#856404" : 
                     job.status === "Reviewed" ? "#0c5460" : 
                     job.status === "Arrived" ? "#155724" : "#721c24"
            }}>
              {job.status}
            </span>
          </div>
          <div style={{ marginTop: 10 }}>
            <button 
              onClick={() => updateStatus(job._id, "Applied")} 
              style={{ marginRight: 5, padding: "6px 12px", border: "1px solid #007bff", backgroundColor: "white", color: "#007bff", borderRadius: 4, cursor: "pointer" }}
            >
              Applied
            </button>
            <button 
              onClick={() => updateStatus(job._id, "Reviewed")} 
              style={{ marginRight: 5, padding: "6px 12px", border: "1px solid #28a745", backgroundColor: "white", color: "#28a745", borderRadius: 4, cursor: "pointer" }}
            >
              Reviewed
            </button>
            <button 
              onClick={() => updateStatus(job._id, "Arrived")} 
              style={{ marginRight: 5, padding: "6px 12px", border: "1px solid #ffc107", backgroundColor: "white", color: "#856404", borderRadius: 4, cursor: "pointer" }}
            >
              Arrived
            </button>
            <button 
              onClick={() => updateStatus(job._id, "Rejected")} 
              style={{ padding: "6px 12px", border: "1px solid #dc3545", backgroundColor: "white", color: "#dc3545", borderRadius: 4, cursor: "pointer" }}
            >
              Rejected
            </button>
          </div>
          <div style={{ marginTop: 15, padding: 10, backgroundColor: "#f8f9fa", borderRadius: 4 }}>
            <div style={{ fontSize: "14px", fontWeight: "bold", marginBottom: 8, color: "#495057" }}>Status History:</div>
            {job.history?.map((entry, i) => (
              <div key={i} style={{ fontSize: "12px", color: "#6c757d", marginBottom: 4 }}>
                <span style={{ fontWeight: "bold" }}>{entry.status}</span> - {new Date(entry.timestamp).toLocaleString()}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default JobList;
