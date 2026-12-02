
// DEVELOPER: Bisma Tahir, IS117-001, Fall 2026

document.addEventListener("DOMContentLoaded", function () {

    const skillsContainer = document.getElementById("skillsContainer");

    // Only run the analyzer on the Skill Gap page.
    if (!skillsContainer) {
        return;
    }

    const careerSkills = {

        data: [
            {
                name: "Excel",
                icon: "bi-file-earmark-spreadsheet",
                advice: "Practice formulas, pivot tables and data cleaning.",
                link: "https://support.microsoft.com/en-us/excel"
            },
            {
                name: "SQL",
                icon: "bi-database",
                advice: "Learn SELECT statements, filtering, JOINs and aggregate functions.",
                link: "https://www.w3schools.com/sql/"
            },
            {
                name: "Python",
                icon: "bi-code-slash",
                advice: "Learn Python fundamentals and practice data analysis with pandas.",
                link: "https://www.kaggle.com/learn/python"
            },
            {
                name: "Power BI",
                icon: "bi-bar-chart-fill",
                advice: "Create interactive dashboards and explore data visualization.",
                link: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi"
            },
            {
                name: "Tableau",
                icon: "bi-pie-chart",
                advice: "Practice building charts and communicating insights visually.",
                link: "https://www.tableau.com/learn/training"
            },
            {
                name: "Statistics",
                icon: "bi-calculator",
                advice: "Study averages, probability, distributions and regression.",
                link: "https://www.khanacademy.org/math/statistics-probability"
            },
            {
                name: "Data Cleaning",
                icon: "bi-funnel",
                advice: "Practice handling missing values, duplicates and inconsistent data.",
                link: "https://www.kaggle.com/learn/data-cleaning"
            },
            {
                name: "Communication",
                icon: "bi-chat-dots",
                advice: "Practice explaining analytical findings in clear and simple language.",
                link: "https://www.coursera.org/search?query=communication"
            }
        ],

        business: [
            {
                name: "Excel",
                icon: "bi-file-earmark-spreadsheet",
                advice: "Practice spreadsheets, business calculations and reporting.",
                link: "https://support.microsoft.com/en-us/excel"
            },
            {
                name: "Requirements Gathering",
                icon: "bi-clipboard-check",
                advice: "Learn stakeholder interviews, user stories and requirement analysis.",
                link: "https://www.iiba.org/"
            },
            {
                name: "Process Mapping",
                icon: "bi-diagram-3",
                advice: "Practice creating flowcharts and documenting business processes.",
                link: "https://www.lucidchart.com/pages/"
            },
            {
                name: "Jira",
                icon: "bi-kanban",
                advice: "Learn how to manage tasks, requirements and Agile projects.",
                link: "https://www.atlassian.com/software/jira/guides"
            },
            {
                name: "Documentation",
                icon: "bi-file-earmark-text",
                advice: "Practice writing business requirements and functional specifications.",
                link: "https://www.iiba.org/"
            },
            {
                name: "SQL",
                icon: "bi-database",
                advice: "Learn to retrieve and analyze business information from databases.",
                link: "https://www.w3schools.com/sql/"
            },
            {
                name: "ERP Systems",
                icon: "bi-building-gear",
                advice: "Explore how enterprise systems connect different business functions.",
                link: "https://learning.sap.com/"
            },
            {
                name: "Communication",
                icon: "bi-chat-dots",
                advice: "Develop presentation, collaboration and stakeholder communication skills.",
                link: "https://www.coursera.org/search?query=communication"
            }
        ]

    };

    let currentCareer = "data";

    let selectedSkills = {
        data: [],
        business: []
    };

    // Restore previously saved progress.

    try {

        const savedData = localStorage.getItem("careerLensAssessment");

        if (savedData) {

            const saved = JSON.parse(savedData);

            if (careerSkills[saved.career]) {
                currentCareer = saved.career;
            }

            if (saved.skills) {

                Object.keys(careerSkills).forEach(function (career) {

                    if (Array.isArray(saved.skills[career])) {

                        selectedSkills[career] = careerSkills[career]
                            .map(function (skill) {
                                return skill.name;
                            })
                            .filter(function (name) {
                                return saved.skills[career].includes(name);
                            });

                    }

                });

            }

        }

    } catch (error) {
        console.log("Saved assessment could not be loaded.");
    }

    document.getElementById(
        currentCareer === "data" ? "dataOption" : "businessOption"
    ).checked = true;


    // Save assessment progress.

    function saveProgress() {

        const saveStatus = document.getElementById("saveStatus");

        try {

            localStorage.setItem(
                "careerLensAssessment",
                JSON.stringify({
                    career: currentCareer,
                    skills: selectedSkills
                })
            );

            saveStatus.innerHTML =
                '<i class="bi bi-cloud-check"></i> Progress saved on this device';

        } catch (error) {

            saveStatus.textContent =
                "Browser storage unavailable. Progress is not saved.";

        }

    }


    // Display skills for the selected career.

    function displaySkills() {

        skillsContainer.innerHTML = "";

        careerSkills[currentCareer].forEach(function (skill, index) {

            const isSelected =
                selectedSkills[currentCareer].includes(skill.name);

            const column = document.createElement("div");

            column.className = "col-sm-6";

            column.innerHTML = `
                <label class="skill-option ${isSelected ? "selected" : ""}">
                    <input type="checkbox"
                        class="form-check-input skill-checkbox"
                        id="skill${index}"
                        ${isSelected ? "checked" : ""}>

                    <strong>${skill.name}</strong>

                    <i class="bi ${skill.icon}"></i>
                </label>
            `;

            const checkbox = column.querySelector("input");

            checkbox.addEventListener("change", function () {

                if (this.checked) {

                    selectedSkills[currentCareer].push(skill.name);

                } else {

                    selectedSkills[currentCareer] =
                        selectedSkills[currentCareer].filter(
                            function (name) {
                                return name !== skill.name;
                            }
                        );

                }

                column.querySelector("label").classList.toggle(
                    "selected", this.checked
                );

                updateResults();
                saveProgress();

            });

            skillsContainer.appendChild(column);

        });

    }


    // Calculate assessment results.

    function updateResults() {

        const total = careerSkills[currentCareer].length;

        const completed = selectedSkills[currentCareer].length;

        const missing = total - completed;

        const percentage = Math.round((completed / total) * 100);

        document.getElementById("matchScore").textContent =
            percentage + "%";

        document.getElementById("completedCount").textContent =
            completed;

        document.getElementById("missingCount").textContent =
            missing;

        document.getElementById("progressPercentage").textContent =
            percentage + "%";

        document.getElementById("assessmentProgress").style.width =
            percentage + "%";

        document.getElementById("assessmentRing").style.setProperty(
            "--score", percentage + "%"
        );

        document.getElementById("resultCareer").textContent =
            currentCareer === "data" ? "DATA ANALYST" : "BUSINESS ANALYST";

        let title;
        let message;

        if (percentage === 100) {

            title = "All Skills Selected";

            message =
                "Put your knowledge into practice through portfolio projects.";

        } else if (percentage >= 75) {

            title = "Strong Foundation";

            message =
                "Focus on your remaining skills and gain practical experience.";

        } else if (percentage >= 40) {

            title = "Building Momentum";

            message =
                "You have a starting foundation. Keep developing your skills.";

        } else {

            title = "Room to Grow";

            message =
                "Every new skill brings you closer to your career goals.";

        }

        document.getElementById("readinessTitle").textContent = title;

        document.getElementById("readinessMessage").textContent = message;

        displayRecommendations();

    }


    // Generate personalized recommendations.

    function displayRecommendations() {

        const container =
            document.getElementById("recommendationsContainer");

        container.innerHTML = "";

        const missingSkills =
            careerSkills[currentCareer].filter(function (skill) {

                return !selectedSkills[currentCareer].includes(skill.name);

            });

        if (missingSkills.length === 0) {

            container.innerHTML = `
                <div class="col-12">
                    <div class="completed-panel">
                        <i class="bi bi-trophy"></i>
                        <h2 class="mt-3">Assessment Complete!</h2>
                        <p>
                            You selected every skill in this checklist.
                            Continue learning through practical projects.
                        </p>
                        <a href="resources.html" class="btn btn-glow">
                            Explore Resources
                        </a>
                    </div>
                </div>
            `;

            return;

        }

        missingSkills.forEach(function (skill, index) {

            const column = document.createElement("div");

            column.className = "col-md-6 col-lg-4";

            column.innerHTML = `
                <div class="card recommendation-card h-100">

                    <span class="recommendation-number">
                        ${String(index + 1).padStart(2, "0")}
                    </span>

                    <i class="bi ${skill.icon}"></i>

                    <span class="tech-level" style="color:#22d3ee">
                        RECOMMENDED LEARNING
                    </span>

                    <h3>${skill.name}</h3>

                    <p>${skill.advice}</p>

                    <a href="${skill.link}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="feature-link">

                        Start Learning
                        <i class="bi bi-arrow-up-right"></i>

                    </a>

                </div>
            `;

            container.appendChild(column);

        });

    }


    // Switch between career paths.

    document.querySelectorAll('input[name="targetCareer"]')
        .forEach(function (radio) {

            radio.addEventListener("change", function () {

                currentCareer = this.value;

                displaySkills();
                updateResults();
                saveProgress();

            });

        });


    // Reset the selected career assessment.

    document.getElementById("resetAssessment")
        .addEventListener("click", function () {

            selectedSkills[currentCareer] = [];

            displaySkills();
            updateResults();
            saveProgress();

        });


    // Initialize the assessment.

    displaySkills();
    updateResults();
    saveProgress();

});

// =====================================
// JOB MARKET INSIGHTS DASHBOARD
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const marketCareer = document.getElementById("marketCareer");

    if (!marketCareer) {
        return;
    }

    // Fictional market data for educational demonstration.

    const marketData = {

        data: {

            salary: "$85,000",
            growth: "18%",
            remote: 35,
            hybrid: 45,
            onsite: 20,
            topSkill: "SQL",

            salaries: [60, 85, 120],

            skills: [
                ["SQL", 95],
                ["Excel", 90],
                ["Power BI", 85],
                ["Python", 80],
                ["Statistics", 75],
                ["Communication", 70]
            ],

            title: "Data Analyst",
            icon: "bi-bar-chart-line",

            description:
                "Transform complex data into meaningful insights that support better business decisions.",

            jobs: [
                "Data Analyst",
                "BI Analyst",
                "Reporting Analyst",
                "Junior Data Analyst"
            ],

            page: "data-analyst.html"

        },

        business: {

            salary: "$90,000",
            growth: "15%",
            remote: 25,
            hybrid: 50,
            onsite: 25,
            topSkill: "Requirements",

            salaries: [65, 90, 130],

            skills: [
                ["Requirements Gathering", 95],
                ["Communication", 90],
                ["Process Mapping", 85],
                ["Excel", 80],
                ["Jira", 75],
                ["SQL", 70]
            ],

            title: "Business Analyst",
            icon: "bi-diagram-3",

            description:
                "Connect business needs with technology solutions and help organizations improve their processes.",

            jobs: [
                "Business Analyst",
                "Systems Analyst",
                "Process Analyst",
                "Junior Business Analyst"
            ],

            page: "business-analyst.html"

        }

    };


    function updateMarketDashboard() {

        const selected = marketData[marketCareer.value];

        document.getElementById("marketSalary").textContent =
            selected.salary;

        document.getElementById("marketGrowth").textContent =
            selected.growth;

        document.getElementById("marketRemote").textContent =
            selected.remote + "%";

        document.getElementById("marketTopSkill").textContent =
            selected.topSkill;


        // Update salary chart.

        const salaryLabels = [
            "entrySalary",
            "midSalary",
            "seniorSalary"
        ];

        const salaryBars = [
            "entryBar",
            "midBar",
            "seniorBar"
        ];

        selected.salaries.forEach(function (salary, index) {

            document.getElementById(
                salaryLabels[index]
            ).textContent = "$" + salary + "K";

            document.getElementById(
                salaryBars[index]
            ).style.height = (salary / 150 * 100) + "%";

        });


        // Update work environment chart.

        document.getElementById("remotePercent").textContent =
            selected.remote + "%";

        document.getElementById("hybridPercent").textContent =
            selected.hybrid + "%";

        document.getElementById("onsitePercent").textContent =
            selected.onsite + "%";

        const hybridEnd = selected.remote + selected.hybrid;

        document.getElementById("workDonut").style.background =
            `conic-gradient(
                #a78bfa 0% ${selected.remote}%,
                #22d3ee ${selected.remote}% ${hybridEnd}%,
                #475569 ${hybridEnd}% 100%
            )`;


        // Generate priority skill bars.

        const skillsContainer =
            document.getElementById("marketSkills");

        skillsContainer.innerHTML = "";

        selected.skills.forEach(function (skill) {

            const row = document.createElement("div");

            row.className = "market-skill-row";

            row.innerHTML = `
                <div class="market-skill-label">
                    <span>${skill[0]}</span>
                    <span>${skill[1]}/100</span>
                </div>

                <div class="market-skill-track">
                    <div class="market-skill-fill"
                        style="width:${skill[1]}%">
                    </div>
                </div>
            `;

            skillsContainer.appendChild(row);

        });


        // Update career spotlight.

        document.getElementById("spotlightTitle").textContent =
            selected.title;

        document.getElementById("spotlightDescription").textContent =
            selected.description;

        document.getElementById("spotlightIcon").className =
            "bi " + selected.icon;

        document.getElementById("marketCareerLink").href =
            selected.page;

        const jobTitles =
            document.getElementById("marketJobTitles");

        jobTitles.innerHTML = "";

        selected.jobs.forEach(function (job) {

            const tag = document.createElement("span");

            tag.textContent = job;

            jobTitles.appendChild(tag);

        });

    }


    // Update dashboard when career changes.

    marketCareer.addEventListener(
        "change", updateMarketDashboard
    );


    // Display initial dashboard.

    updateMarketDashboard();

});

// =====================================
// LEARNING RESOURCE HUB
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const resourceGrid = document.getElementById("resourceGrid");

    if (!resourceGrid) {
        return;
    }

    const resources = [

        {
            title: "Master SQL",
            platform: "W3Schools",
            category: "data",
            type: "TUTORIAL",
            level: "Beginner",
            icon: "bi-database",
            color: "#a78bfa",
            description: "Learn database queries, filtering, joins and aggregate functions through interactive examples.",
            link: "https://www.w3schools.com/sql/"
        },

        {
            title: "Python for Analytics",
            platform: "Kaggle Learn",
            category: "data",
            type: "COURSE",
            level: "Beginner",
            icon: "bi-code-slash",
            color: "#fbbf24",
            description: "Develop Python programming skills through practical exercises and real-world data examples.",
            link: "https://www.kaggle.com/learn/python"
        },

        {
            title: "Power BI Essentials",
            platform: "Microsoft Learn",
            category: "data",
            type: "LEARNING PATH",
            level: "Beginner",
            icon: "bi-bar-chart-fill",
            color: "#facc15",
            description: "Create interactive reports, visualize information and transform data into business insights.",
            link: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi"
        },

        {
            title: "Excel Skills",
            platform: "Microsoft Support",
            category: "data",
            type: "TUTORIAL",
            level: "All Levels",
            icon: "bi-file-earmark-spreadsheet",
            color: "#34d399",
            description: "Explore formulas, pivot tables, charts and spreadsheet techniques for everyday analysis.",
            link: "https://support.microsoft.com/en-us/excel"
        },

        {
            title: "Data Visualization",
            platform: "Tableau",
            category: "data",
            type: "TRAINING",
            level: "All Levels",
            icon: "bi-pie-chart",
            color: "#60a5fa",
            description: "Learn to communicate complex information through visual dashboards and meaningful charts.",
            link: "https://www.tableau.com/learn/training"
        },

        {
            title: "Business Analysis",
            platform: "IIBA",
            category: "business",
            type: "RESOURCE",
            level: "All Levels",
            icon: "bi-briefcase",
            color: "#22d3ee",
            description: "Explore business analysis concepts, professional development and industry standards.",
            link: "https://www.iiba.org/"
        },

        {
            title: "Agile and Jira",
            platform: "Atlassian",
            category: "business",
            type: "GUIDE",
            level: "Beginner",
            icon: "bi-kanban",
            color: "#60a5fa",
            description: "Understand Agile workflows, task management, project tracking and team collaboration.",
            link: "https://www.atlassian.com/software/jira/guides"
        },

        {
            title: "Process Mapping",
            platform: "Lucidchart",
            category: "business",
            type: "TOOL",
            level: "Beginner",
            icon: "bi-diagram-3",
            color: "#fb923c",
            description: "Visualize business processes, create flowcharts and identify opportunities for improvement.",
            link: "https://www.lucidchart.com/pages/"
        },

        {
            title: "Enterprise Systems",
            platform: "SAP Learning",
            category: "business",
            type: "LEARNING PATH",
            level: "All Levels",
            icon: "bi-building-gear",
            color: "#38bdf8",
            description: "Discover enterprise resource planning and how technology connects business operations.",
            link: "https://learning.sap.com/"
        },

        {
            title: "Build Your Portfolio",
            platform: "GitHub",
            category: "career",
            type: "PLATFORM",
            level: "All Levels",
            icon: "bi-github",
            color: "#c4b5fd",
            description: "Showcase your projects, document your progress and create a professional technical portfolio.",
            link: "https://github.com/"
        },

        {
            title: "Professional Networking",
            platform: "LinkedIn",
            category: "career",
            type: "PLATFORM",
            level: "All Levels",
            icon: "bi-linkedin",
            color: "#60a5fa",
            description: "Connect with professionals, discover career opportunities and develop your professional presence.",
            link: "https://www.linkedin.com/"
        },

        {
            title: "Career Research",
            platform: "Bureau of Labor Statistics",
            category: "career",
            type: "RESEARCH",
            level: "All Levels",
            icon: "bi-graph-up-arrow",
            color: "#34d399",
            description: "Research occupations, educational requirements, salary information and employment outlooks.",
            link: "https://www.bls.gov/ooh/"
        }

    ];

    let currentCategory = "all";

    const searchInput =
        document.getElementById("resourceSearch");

    const filterButtons =
        document.querySelectorAll(".resource-filter");


    function displayResources() {

        const searchTerm =
            searchInput.value.toLowerCase().trim();

        const filtered = resources.filter(function (resource) {

            const matchesCategory =
                currentCategory === "all" ||
                resource.category === currentCategory;

            const searchableText = [
                resource.title,
                resource.platform,
                resource.description,
                resource.category,
                resource.type
            ].join(" ").toLowerCase();

            return matchesCategory &&
                searchableText.includes(searchTerm);

        });

        resourceGrid.innerHTML = "";

        document.getElementById("resourceCount").textContent =
            "SHOWING " + filtered.length +
            " OF " + resources.length + " RESOURCES";

        if (filtered.length === 0) {

            resourceGrid.innerHTML = `
                <div class="col-12">
                    <div class="resource-empty">
                        <i class="bi bi-search"></i>
                        <h3 class="mt-3">No resources found</h3>
                        <p>Try another keyword or category.</p>
                    </div>
                </div>
            `;

            return;

        }

        filtered.forEach(function (resource) {

            const column = document.createElement("div");

            column.className = "col-md-6 col-lg-4";

            column.innerHTML = `
                <div class="card resource-card h-100"
                    style="--resource-color:${resource.color}">

                    <div class="resource-card-top">

                        <div class="resource-icon">
                            <i class="bi ${resource.icon}"></i>
                        </div>

                        <span class="resource-type">
                            ${resource.type}
                        </span>

                    </div>

                    <h3>${resource.title}</h3>

                    <span class="resource-platform">
                        ${resource.platform}
                    </span>

                    <p>${resource.description}</p>

                    <div class="resource-card-bottom">

                        <span class="resource-level">
                            <i class="bi bi-bar-chart me-1"></i>
                            ${resource.level}
                        </span>

                        <a href="${resource.link}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="feature-link">

                            Explore
                            <i class="bi bi-arrow-up-right"></i>

                        </a>

                    </div>

                </div>
            `;

            resourceGrid.appendChild(column);

        });

    }


    filterButtons.forEach(function (button) {

        button.setAttribute(
            "aria-pressed",
            button.classList.contains("active")
        );

        button.addEventListener("click", function () {

            currentCategory = this.dataset.category;

            filterButtons.forEach(function (item) {

                item.classList.remove("active");
                item.setAttribute("aria-pressed", "false");

            });

            this.classList.add("active");
            this.setAttribute("aria-pressed", "true");

            displayResources();

        });

    });


    searchInput.addEventListener("input", displayResources);

    displayResources();

});

// =====================================
// CAREERLENS CONTACT FORM
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const contactForm =
        document.getElementById("careerContactForm");

    if (!contactForm) {
        return;
    }

    const message =
        document.getElementById("contactMessage");

    const messageCount =
        document.getElementById("messageCount");

    const successPanel =
        document.getElementById("contactSuccess");

    const anotherMessage =
        document.getElementById("sendAnotherMessage");


    // Live character counter

    message.addEventListener("input", function () {

        messageCount.textContent = message.value.length;

    });


    // Demonstration form submission

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();
            return;

        }

        contactForm.reset();

        messageCount.textContent = "0";

        contactForm.hidden = true;

        successPanel.hidden = false;

        anotherMessage.focus();

    });


    // Display the form again

    anotherMessage.addEventListener("click", function () {

        successPanel.hidden = true;

        contactForm.hidden = false;

        document.getElementById("firstName").focus();

    });

});
