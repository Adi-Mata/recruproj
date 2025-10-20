// Job data - You can easily add/edit jobs here
const jobs = [
    {
        id: 1,
        title: "Live Game Presenter",
        company: "Premium Gaming Studio",
        category: "presenter",
        location: "Remote",
        salary: "$1,500 - $2,500 USD",
        type: "Full Time",
        description: "We're looking for charismatic presenters to host live casino games. Experience in television or streaming is valued.",
        requirements: [
            "Excellent on-camera presence",
            "Fluency in Spanish and English",
            "Experience in entertainment or media",
            "Availability for rotating shifts",
            "Basic knowledge of casino games"
        ]
    },
    {
        id: 2,
        title: "Customer Service Agent",
        company: "SportsBet International",
        category: "customer-service",
        location: "Remote",
        salary: "$800 - $1,200 USD",
        type: "Full Time",
        description: "Join our support team to provide exceptional assistance to sports betting players 24 hours a day.",
        requirements: [
            "Customer service experience",
            "Knowledge of sports and betting",
            "Excellent communication skills",
            "24/7 shift availability",
            "Multiple language skills (plus)"
        ]
    },
    {
        id: 3,
        title: "Sports Betting Trader",
        company: "Elite Sportsbook",
        category: "trader",
        location: "Remote",
        salary: "$2,000 - $4,000 USD",
        type: "Full Time",
        description: "We're looking for experienced traders to manage odds and risks in international sporting events.",
        requirements: [
            "Sports trading experience",
            "Deep knowledge of sports",
            "Advanced analytical skills",
            "Ability to work under pressure",
            "Experience with trading software"
        ]
    },
    {
        id: 4,
        title: "Live Casino Presenter",
        company: "Live Casino Pro",
        category: "presenter",
        location: "Remote",
        salary: "$1,800 - $2,800 USD",
        type: "Full Time",
        description: "Opportunity for presenters with live casino experience. Professional environment and cutting-edge technology.",
        requirements: [
            "Previous live casino experience",
            "Excellent presence and communication",
            "Knowledge of table games",
            "Schedule flexibility",
            "Professional and friendly attitude"
        ]
    },
    {
        id: 5,
        title: "VIP Support Specialist",
        company: "Premium Betting House",
        category: "customer-service",
        location: "Remote",
        salary: "$1,200 - $1,800 USD",
        type: "Full Time",
        description: "Personalized attention for VIP clients of premium betting house. Requires luxury service experience.",
        requirements: [
            "VIP customer service experience",
            "Excellent English level",
            "Knowledge of betting products",
            "Negotiation skills",
            "Flexible availability"
        ]
    },
    {
        id: 6,
        title: "Virtual Sports Trader",
        company: "Virtual Sports Exchange",
        category: "trader",
        location: "Remote",
        salary: "$1,800 - $3,200 USD",
        type: "Full Time",
        description: "Specialist in trading for virtual sports and esports. Growth opportunity in emerging market.",
        requirements: [
            "Trading or analysis experience",
            "Knowledge of esports",
            "Mathematical skills",
            "Experience with APIs and data",
            "Strategic thinking"
        ]
    }
];

// DOM elements
const jobsGrid = document.getElementById('jobsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('applicationModal');
const closeModal = document.querySelector('.close');
const applicationForm = document.getElementById('applicationForm');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayJobs(jobs);
    setupEventListeners();
});

// Display jobs
function displayJobs(jobsToShow) {
    jobsGrid.innerHTML = '';
    
    jobsToShow.forEach(job => {
        const jobCard = createJobCard(job);
        jobsGrid.appendChild(jobCard);
    });
}

// Create job card HTML
function createJobCard(job) {
    const jobCard = document.createElement('div');
    jobCard.className = 'job-card';
    jobCard.setAttribute('data-category', job.category);
    
    jobCard.innerHTML = `
        <div class="job-header">
            <div>
                <h3 class="job-title">${job.title}</h3>
                <p class="job-company">${job.company}</p>
            </div>
            <span class="job-badge">${getCategoryName(job.category)}</span>
        </div>
        
        <div class="job-details">
            <div class="job-detail">
                <strong>📍 Location:</strong> ${job.location}
            </div>
            <div class="job-detail">
                <strong>💰 Salary:</strong> ${job.salary}
            </div>
            <div class="job-detail">
                <strong>⏰ Type:</strong> ${job.type}
            </div>
        </div>
        
        <div class="job-description">
            ${job.description}
        </div>
        
        <div class="job-requirements">
            <h4>Requirements:</h4>
            <ul>
                ${job.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>
        </div>
        
        <button class="apply-btn" onclick="openApplicationModal(${job.id})">
            Apply Now
        </button>
    `;
    
    return jobCard;
}

// Get category display name
function getCategoryName(category) {
    const categoryNames = {
        'presenter': 'Presenter',
        'customer-service': 'Customer Service',
        'trader': 'Trader'
    };
    return categoryNames[category] || category;
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            filterJobs(category);
        });
    });
    
    // Modal close events
    closeModal.addEventListener('click', closeApplicationModal);
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeApplicationModal();
        }
    });
    
    // Form submission
    applicationForm.addEventListener('submit', handleFormSubmission);
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Filter jobs by category
function filterJobs(category) {
    if (category === 'all') {
        displayJobs(jobs);
    } else {
        const filteredJobs = jobs.filter(job => job.category === category);
        displayJobs(filteredJobs);
    }
}

// Open application modal
function openApplicationModal(jobId) {
    const job = jobs.find(j => j.id === jobId);
    if (job) {
        document.getElementById('jobId').value = jobId;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        
        // Update modal title to include job title
        const modalTitle = modal.querySelector('h2');
        modalTitle.textContent = `Apply for: ${job.title}`;
    }
}

// Close application modal
function closeApplicationModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
    applicationForm.reset();
}

// Handle form submission
function handleFormSubmission(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(applicationForm);
    const jobId = formData.get('jobId');
    const job = jobs.find(j => j.id == jobId);
    
    // Validate file size (5MB limit)
    const cvFile = formData.get('cv');
    if (cvFile && cvFile.size > 5 * 1024 * 1024) {
        alert('The CV file is too large. Maximum size is 5MB.');
        return;
    }
    
    // Here you would normally send the data to your server
    // For now, we'll just show a success message
    
    // Create application object
    const application = {
        jobId: jobId,
        jobTitle: job.title,
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        country: formData.get('country'),
        experience: formData.get('experience'),
        coverLetter: formData.get('coverLetter'),
        cvFileName: cvFile ? cvFile.name : null,
        submittedAt: new Date().toISOString()
    };
    
    // Store application locally (in a real app, send to server)
    storeApplication(application);
    
    // Show success message
    alert(`Thank you ${application.fullName}! Your application for ${job.title} has been submitted successfully. We will contact you soon.`);
    
    // Close modal
    closeApplicationModal();
    
    // Optional: Send email notification (would be done on server)
    console.log('New application received:', application);
}

// Store application (in real app, this would be sent to server)
function storeApplication(application) {
    let applications = JSON.parse(localStorage.getItem('applications') || '[]');
    applications.push(application);
    localStorage.setItem('applications', JSON.stringify(applications));
}

// Utility function to get all applications (for admin use)
function getAllApplications() {
    return JSON.parse(localStorage.getItem('applications') || '[]');
}

// Add some interactive animations
document.addEventListener('DOMContentLoaded', function() {
    // Animate job cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Initially hide job cards for animation
    setTimeout(() => {
        const jobCards = document.querySelectorAll('.job-card');
        jobCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(card);
        });
    }, 100);
});