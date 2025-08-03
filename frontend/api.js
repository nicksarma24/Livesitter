
import axios from "axios";

export const fetchJobs = () => axios.get("http://localhost:3001/jobs");

export const updateJobStatus = (id, status) => 
  axios.post(`http://localhost:3001/jobs/${id}/status`, { status });

export const createJob = (role) => 
  axios.post("http://localhost:3001/jobs", { role });
