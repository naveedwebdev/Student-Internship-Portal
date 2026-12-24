
const internships = [
    {
        id: 1,
        title: "Frontend Developer Intern",
        company: "Tech Solutions",
        category: "Web Development",
        location: "Remote",
        duration: "3 Months",
        stipend: "Rs. 15,000"
    },
    {
        id: 2,
        title: "Graphic Designer Intern",
        company: "Creative Studio",
        category: "Graphic Design",
        location: "Lahore",
        duration: "2 Months",
        stipend: "Rs. 12,000"
    },
    {
        id: 3,
        title: "Digital Marketing Intern",
        company: "Growth Agency",
        category: "Marketing",
        location: "Multan",
        duration: "3 Months",
        stipend: "Rs. 10,000"
    },
    {
        id: 4,
        title: "Data Science Intern",
        company: "DataTech",
        category: "Data Science",
        location: "Remote",
        duration: "4 Months",
        stipend: "Rs. 20,000"
    }
];

let applications = JSON.parse(
    localStorage.getItem("applications")
) || [];

const internshipList = document.getElementById("internshipList");
const applicationList = document.getElementById("applicationList");

function displayInternships(data) {
    internshipList.innerHTML = "";

    if (data.length === 0) {
        internshipList.innerHTML = "<p>No internships found.</p>";
        return;
    }

    data.forEach(job => {
        internshipList.innerHTML += `
            <div class="card">
                <h3>${job.title}</h3>
                <p><strong>Company:</strong> ${job.company}</p>
                <p><strong>Category:</strong> ${job.category}</p>
                <p><strong>Location:</strong> ${job.location}</p>
                <p><strong>Duration:</strong> ${job.duration}</p>
                <p><strong>Stipend:</strong> ${job.stipend}</p>
                <button onclick="viewDetails(${job.id})">
                    View Details
                </button>
                <button onclick="applyInternship(${job.id})">
                    Apply Now
                </button>
            </div>
        `;
    });
}

function viewDetails(id) {
    const job = internships.find(item => item.id === id);

    alert(
        "Internship Details\n\n" +
        "Title: " + job.title + "\n" +
        "Company: " + job.company + "\n" +
        "Category: " + job.category + "\n" +
        "Location: " + job.location + "\n" +
        "Duration: " + job.duration + "\n" +
        "Stipend: " + job.stipend
    );
}

function applyInternship(id) {
    const job = internships.find(item => item.id === id);

    if (applications.some(app => app.id === id)) {
        alert("You have already applied for this internship!");
        return;
    }

    applications.push({
        ...job,
        status: "Pending"
    });

    localStorage.setItem(
        "applications",
        JSON.stringify(applications)
    );

    displayApplications();
    alert("Application submitted successfully!");
}

function displayApplications() {
    applicationList.innerHTML = "";

    if (applications.length === 0) {
        applicationList.innerHTML = "<p>No applications yet.</p>";
        return;
    }

    applications.forEach(app => {
        applicationList.innerHTML += `
            <div class="application">
                <h3>${app.title}</h3>
                <p>Company: ${app.company}</p>
                <p>Status: ${app.status}</p>
            </div>
        `;
    });
}

function filterInternships() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const category = document.getElementById("categoryFilter").value;

    const filtered = internships.filter(job => {
        const matchesSearch =
            job.title.toLowerCase().includes(search) ||
            job.company.toLowerCase().includes(search);

        const matchesCategory =
            category === "all" || job.category === category;

        return matchesSearch && matchesCategory;
    });

    displayInternships(filtered);
}

document.getElementById("searchInput")
    .addEventListener("input", filterInternships);

document.getElementById("categoryFilter")
    .addEventListener("change", filterInternships);

displayInternships(internships);
displayApplications();
