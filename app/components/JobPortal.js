// "use client";
// import { useState, useEffect } from "react";


// const jobsData = [
//   {
//     id: "ux-designer-1",
//     title: "Senior UX Designer",
//     location: "Mohali, Punjab",
//     salary: "$50K - $5K",
//     experience: "4 Years minimum",
//     type: "Full Time",
//     isUrgent: false,
//     skills: ["ux", "figma", "design"],
//     role: "ui-ux-designer",
//     experienceLevel: "3-5",
//   },
//   {
//     id: "ux-designer-2",
//     title: "Senior UX Designer",
//     location: "Mohali, Punjab",
//     salary: "$50K - $5K",
//     experience: "4 Years minimum",
//     type: "Full Time",
//     isUrgent: true,
//     skills: ["ux", "figma", "design"],
//     role: "ui-ux-designer",
//     experienceLevel: "3-5",
//   },
//   // Add more job entries here
// ];

// export default function JobsComponent() {
//   const [currentPage, setCurrentPage] = useState("jobs");
//   const [filteredJobs, setFilteredJobs] = useState(jobsData);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentJob, setCurrentJob] = useState(null);

//   // Filter jobs when searchTerm changes
//   useEffect(() => {
//     const term = searchTerm.toLowerCase();
//     setFilteredJobs(
//       jobsData.filter(
//         (job) =>
//           job.title.toLowerCase().includes(term) ||
//           job.location.toLowerCase().includes(term) ||
//           job.skills.some((skill) => skill.toLowerCase().includes(term))
//       )
//     );
//   }, [searchTerm]);

//   const handleSearch = (e) => setSearchTerm(e.target.value);

//   const selectJob = (job) => {
//     setCurrentJob(job);
//     setCurrentPage("description");
//     window.scrollTo(0, 0);
//   };

//   const applyForJob = () => {
//     setCurrentPage("form");
//     window.scrollTo(0, 0);
//   };

//   const submitApplication = (e) => {
//     e.preventDefault();
//     alert("Application submitted successfully!");
//     setSearchTerm("");
//     setCurrentJob(null);
//     setCurrentPage("jobs");
//   };

//   return (
//     <div className="jobs-container">
//       <div className="container">
//         <div className="row">
//           <div className="col-3">
//             {currentPage === "jobs" && (
//               <div id="jobs-page" className="active">
//                 <input
//                   id="job-search"
//                   type="text"
//                   placeholder="Search jobs..."
//                   value={searchTerm}
//                   onChange={handleSearch}
//                   className="search-input"
//                 />
//                 <div className="jobs-list">
//                   {filteredJobs.map((job) => (
//                     <div
//                       key={job.id}
//                       className={`job-card${job.isUrgent ? " urgent" : ""}`}
//                       onClick={() => selectJob(job)}
//                     >
//                       <div className="job-info">
//                         <h3>{job.title}</h3>
//                         <div className="job-badges">
//                           <span className="badge full-time">{job.type}</span>
//                           {job.isUrgent && (
//                             <span className="badge urgent-hiring">
//                               Urgent hiring
//                             </span>
//                           )}
//                         </div>
//                         <div className="job-meta">
//                           <span>📍 {job.location}</span>
//                           <span>💰 {job.salary}</span>
//                           <span>⏱️ {job.experience}</span>
//                         </div>
//                       </div>
//                       <button className="job-details-btn">Job Details →</button>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//           <div className="col-9">
//             {currentPage === "description" && currentJob && (
//               <div id="description-page" className="active">
//                 <button
//                   id="back-to-jobs"
//                   onClick={() => setCurrentPage("jobs")}
//                 >
//                   ← Back to Jobs
//                 </button>
//                 <h2 id="job-title">{currentJob.title}</h2>
//                 <div className="job-badges-hero">
//                   <span className="badge-hero">{currentJob.role}</span>
//                   <span className="badge-hero">📍 {currentJob.location}</span>
//                   <span className="badge-hero">💰 {currentJob.salary}</span>
//                   <span className="badge-hero">⏱️ {currentJob.experience}</span>
//                 </div>
//                 <button id="apply-for-position" onClick={applyForJob}>
//                   Apply for this position
//                 </button>
//               </div>
//             )}

//             {currentPage === "form" && currentJob && (
//               <div id="form-page" className="active">
//                 <button onClick={() => setCurrentPage("jobs")}>
//                   ← Back to Jobs
//                 </button>
//                 <h3>
//                   Applying for:{" "}
//                   <span id="applying-position">{currentJob.title}</span>
//                 </h3>
//                 <form id="application-form" onSubmit={submitApplication}>
//                   <label>
//                     Name:
//                     <input type="text" name="name" required />
//                   </label>
//                   <label>
//                     Email:
//                     <input type="email" name="email" required />
//                   </label>
//                   <label>
//                     Resume:
//                     <input type="file" name="resume" required />
//                   </label>
//                   <button type="submit">Submit Application</button>
//                 </form>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
