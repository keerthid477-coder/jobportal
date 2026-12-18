
/* FRESH START WHENEVER WEBSITE OPENS */
localStorage.removeItem("jobs");
localStorage.removeItem("applications");
localStorage.removeItem("resumes");

let jobs = [
    { title: "Frontend Developer", company: "Google", location: "Bangalore", salary: "₹4 - 6 LPA" },
    { title: "Python Developer", company: "Infosys", location: "Chennai", salary: "₹3 - 5 LPA" },
    { title: "Java Developer", company: "TCS", location: "Coimbatore", salary: "₹4 - 7 LPA" },
    { title: "Web Developer", company: "Wipro", location: "Chennai", salary: "₹3 - 5 LPA" }
];

let applications = [];
let resumes = [];

function saveData() {
    localStorage.setItem("jobs", JSON.stringify(jobs));
    localStorage.setItem("applications", JSON.stringify(applications));
    localStorage.setItem("resumes", JSON.stringify(resumes));
}

// DISPLAY JOBS
function displayJobs(list = jobs) {
    const container = document.getElementById("jobList");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<p>No jobs found.</p>";
        return;
    }

    list.forEach(job => {
        const index = jobs.indexOf(job);

        container.innerHTML += `
            <div class="job-card">
                <h3>${job.title}</h3>
                <p>Company: ${job.company}</p>
                <p>Location: ${job.location}</p>
                <p>Salary: ${job.salary}</p>
                <button onclick="applyJob(${index})">Apply Now</button>
            </div>
        `;
    });
}

// SEARCH JOBS
function searchJobs() {
    const value = document.getElementById("searchInput").value.trim().toLowerCase();

    const filtered = jobs.filter(job =>
        job.title.toLowerCase().includes(value) ||
        job.company.toLowerCase().includes(value) ||
        job.location.toLowerCase().includes(value)
    );

    displayJobs(filtered);
}

// APPLY FOR JOB
function applyJob(index) {
    const job = jobs[index];
    const name = prompt("Enter your registered candidate name:");

    if (!name || !name.trim()) return;

    const email = prompt("Enter your registered email:");
    if (!email || !email.trim()) return;

    const resume = resumes.find(r =>
        r.name.toLowerCase() === name.trim().toLowerCase() &&
        r.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!resume) {
        alert("Please upload your resume first with the same name and email.");
        return;
    }

    applications.push({
        title: job.title,
        company: job.company,
        candidateName: resume.name,
        email: resume.email,
        resumeFile: resume.fileName,
        status: "Applied"
    });

    saveData();
    displayApplications();
    displayCandidates();
    displayDashboard();

    alert("Application submitted successfully!");
}

// DISPLAY APPLICATIONS
function displayApplications() {
    const container = document.getElementById("applicationList");
    container.innerHTML = "";

    if (applications.length === 0) {
        container.innerHTML = "<p>No applications yet.</p>";
        return;
    }

    applications.forEach(app => {
        container.innerHTML += `
            <div class="job-card">
                <h3>${app.title}</h3>
                <p>Company: ${app.company}</p>
                <p>Candidate: ${app.candidateName}</p>
                <p>Email: ${app.email}</p>
                <p>Status: ${app.status}</p>
            </div>
        `;
    });
}

// CANDIDATE MANAGEMENT
function displayCandidates() {
    const container = document.getElementById("candidateList");
    container.innerHTML = "<h3>Uploaded Resumes</h3>";

    if (resumes.length === 0) {
        container.innerHTML += "<p>No resumes uploaded.</p>";
    }

    resumes.forEach((resume, index) => {
        container.innerHTML += `
            <div class="job-card">
                <h3>${resume.name}</h3>
                <p>Email: ${resume.email}</p>
                <p>Resume: ${resume.fileName}</p>
                <p>Uploaded Date: ${resume.date}</p>
                <button onclick="editResume(${index})">Update Resume</button>
                <button onclick="deleteResume(${index})">Delete Resume</button>
            </div>
        `;
    });

    container.innerHTML += "<h3>Job Applicants</h3>";

    if (applications.length === 0) {
        container.innerHTML += "<p>No job applicants yet.</p>";
    }

    applications.forEach((app, index) => {
        container.innerHTML += `
            <div class="job-card">
                <h3>${app.candidateName}</h3>
                <p>Job: ${app.title}</p>
                <p>Company: ${app.company}</p>
                <p>Email: ${app.email}</p>
                <p>Status: ${app.status}</p>
                <label>Update Status:</label>
                <select onchange="updateStatus(${index}, this.value)">
                    <option value="Applied" ${app.status === "Applied" ? "selected" : ""}>Applied</option>
                    <option value="Shortlisted" ${app.status === "Shortlisted" ? "selected" : ""}>Shortlisted</option>
                    <option value="Rejected" ${app.status === "Rejected" ? "selected" : ""}>Rejected</option>
                </select>
            </div>
        `;
    });
}

// EDIT RESUME
function editResume(index) {
    const resume = resumes[index];

    document.getElementById("candidateName").value = resume.name;
    document.getElementById("candidateEmail").value = resume.email;
    document.getElementById("resumeEditIndex").value = index;
    document.getElementById("resumeButton").textContent = "Update Resume";
    document.getElementById("cancelButton").hidden = false;
    document.getElementById("resumeMessage").textContent =
        "Select a new PDF file to update your resume.";

    document.getElementById("resume").scrollIntoView({ behavior: "smooth" });
}

// CANCEL UPDATE
function cancelResumeEdit() {
    document.getElementById("resumeForm").reset();
    document.getElementById("resumeEditIndex").value = "-1";
    document.getElementById("resumeButton").textContent = "Upload Resume";
    document.getElementById("cancelButton").hidden = true;
    document.getElementById("resumeMessage").textContent = "";
}

// DELETE RESUME
function deleteResume(index) {
    if (!confirm("Are you sure you want to delete this resume?")) return;

    const resume = resumes[index];

    resumes.splice(index, 1);

    applications = applications.filter(app =>
        !(app.email === resume.email && app.resumeFile === resume.fileName)
    );

    saveData();
    displayCandidates();
    displayApplications();
    displayDashboard();

    alert("Resume deleted successfully!");
}

// UPDATE APPLICATION STATUS
function updateStatus(index, status) {
    applications[index].status = status;

    saveData();
    displayCandidates();
    displayApplications();
    displayDashboard();
}

// RECRUITER DASHBOARD
function displayDashboard() {
    const shortlisted = applications.filter(a => a.status === "Shortlisted").length;
    const rejected = applications.filter(a => a.status === "Rejected").length;

    document.getElementById("dashboardStats").innerHTML = `
        <div class="job-card"><h3>Total Jobs</h3><h2>${jobs.length}</h2></div>
        <div class="job-card"><h3>Total Applications</h3><h2>${applications.length}</h2></div>
        <div class="job-card"><h3>Shortlisted</h3><h2>${shortlisted}</h2></div>
        <div class="job-card"><h3>Rejected</h3><h2>${rejected}</h2></div>
    `;
}

// POST JOB
document.getElementById("jobForm").addEventListener("submit", function(event) {
    event.preventDefault();

    jobs.push({
        title: document.getElementById("jobTitle").value.trim(),
        company: document.getElementById("company").value.trim(),
        location: document.getElementById("location").value.trim(),
        salary: document.getElementById("salary").value.trim()
    });

    saveData();
    displayJobs();
    displayDashboard();
    this.reset();

    alert("Job posted successfully!");
});

// UPLOAD OR UPDATE RESUME
document.getElementById("resumeForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("candidateName").value.trim();
    const email = document.getElementById("candidateEmail").value.trim();
    const file = document.getElementById("resumeFile").files[0];
    const index = Number(document.getElementById("resumeEditIndex").value);

    if (!file || file.type !== "application/pdf") {
        alert("Please select a PDF file.");
        return;
    }

    const newResume = {
        name,
        email,
        fileName: file.name,
        date: new Date().toLocaleDateString()
    };

    if (index >= 0) {
        const oldResume = resumes[index];

        applications.forEach(app => {
            if (app.email === oldResume.email && app.resumeFile === oldResume.fileName) {
                app.candidateName = name;
                app.email = email;
                app.resumeFile = file.name;
            }
        });

        resumes[index] = newResume;
        alert("Resume updated successfully!");
    } else {
        const duplicate = resumes.some(r => r.email.toLowerCase() === email.toLowerCase());

        if (duplicate) {
            alert("This email already has a resume. Please use Update Resume.");
            return;
        }

        resumes.push(newResume);
        alert("Resume uploaded successfully!");
    }

    saveData();
    cancelResumeEdit();
    displayCandidates();
    displayApplications();
    displayDashboard();
});

// INITIAL DISPLAY
displayJobs();
displayApplications();
displayCandidates();
displayDashboard();
