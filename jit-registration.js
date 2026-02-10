let currentStep = 1;
const totalSteps = 4;
let formData = {};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initializeForm();
    handleFileUploads();
    addValidationListeners();
});

// Initialize Form
function initializeForm() {
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const submitBtn = document.getElementById('submitBtn');
    const form = document.getElementById('registrationForm');
    
    nextBtn.addEventListener('click', () => {
        if (validateStep(currentStep)) {
            saveStepData(currentStep);
            nextStep();
        }
    });
    
    prevBtn.addEventListener('click', prevStep);
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitForm();
    });
}

// Navigate to next step
function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        updateFormDisplay();
    }
}

// Navigate to previous step
function prevStep() {
    if (currentStep > 1) {
        currentStep--;
        updateFormDisplay();
    }
}

// Update form display
function updateFormDisplay() {
    // Update form steps
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    
    const activeStep = document.querySelector(`.form-step[data-step="${currentStep}"]`);
    if (activeStep) {
        activeStep.classList.add('active');
    }
    
    // Update progress bar
    document.querySelectorAll('.progress-step').forEach((step, index) => {
        const stepNumber = index + 1;
        if (stepNumber < currentStep) {
            step.classList.add('completed');
            step.classList.remove('active');
        } else if (stepNumber === currentStep) {
            step.classList.add('active');
            step.classList.remove('completed');
        } else {
            step.classList.remove('active', 'completed');
        }
    });
    
    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    prevBtn.style.display = currentStep === 1 ? 'none' : 'block';
    nextBtn.style.display = currentStep === totalSteps ? 'none' : 'block';
    submitBtn.style.display = currentStep === totalSteps ? 'block' : 'none';
    
    // Populate review section if on last step
    if (currentStep === totalSteps) {
        populateReview();
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Validate current step
function validateStep(step) {
    const currentStepElement = document.querySelector(`.form-step[data-step="${step}"]`);
    const inputs = currentStepElement.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateInput(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Validate individual input
function validateInput(input) {
    const value = input.value.trim();
    const type = input.type;
    let isValid = true;
    let errorMessage = '';
    
    // Check if required field is empty
    if (input.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'This field is required';
    }
    
    // Email validation
    else if (type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    }
    
    // Phone validation
    else if (input.name === 'phone' && value) {
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid 10-digit phone number';
        }
    }
    
    // Pincode validation
    else if (input.name === 'pincode' && value) {
        const pincodeRegex = /^[0-9]{6}$/;
        if (!pincodeRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid 6-digit pincode';
        }
    }
    
    // Percentage validation
    else if (input.name.includes('Percentage') && value) {
        const percentage = parseFloat(value);
        if (percentage < 0 || percentage > 100) {
            isValid = false;
            errorMessage = 'Percentage must be between 0 and 100';
        }
    }
    
    // File validation
    else if (type === 'file' && input.hasAttribute('required')) {
        if (!input.files || input.files.length === 0) {
            isValid = false;
            errorMessage = 'Please upload a file';
        }
    }
    
    // Checkbox validation (for terms)
    else if (type === 'checkbox' && input.hasAttribute('required')) {
        if (!input.checked) {
            isValid = false;
            errorMessage = 'You must accept the terms and conditions';
        }
    }
    
    // Display error
    if (!isValid) {
        input.classList.add('error');
        const errorElement = input.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.style.display = 'block';
        }
    } else {
        input.classList.remove('error');
        const errorElement = input.parentElement.querySelector('.error-message');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }
    
    return isValid;
}

// Add validation listeners
function addValidationListeners() {
    const inputs = document.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => {
            if (input.value.trim()) {
                validateInput(input);
            }
        });
        
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateInput(input);
            }
        });
    });
}

// Save step data
function saveStepData(step) {
    const stepElement = document.querySelector(`.form-step[data-step="${step}"]`);
    const inputs = stepElement.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        if (input.type === 'file') {
            if (input.files && input.files[0]) {
                formData[input.name] = input.files[0].name;
            }
        } else {
            formData[input.name] = input.value;
        }
    });
}

// Handle file uploads
function handleFileUploads() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        input.addEventListener('change', (e) => {
            const fileName = e.target.files[0]?.name || '';
            const fileNameDisplay = input.parentElement.querySelector('.file-name');
            
            if (fileNameDisplay) {
                if (fileName) {
                    fileNameDisplay.textContent = fileName;
                    fileNameDisplay.style.color = '#10b981';
                } else {
                    fileNameDisplay.textContent = '';
                }
            }
            
            // Validate file
            validateInput(input);
        });
    });
}

// Populate review section
function populateReview() {
    const reviewSection = document.getElementById('reviewSection');
    
    const personalInfo = `
        <div class="review-category">
            <h3>Personal Information</h3>
            <div class="review-item">
                <span class="review-label">Full Name:</span>
                <span class="review-value">${formData.firstName || ''} ${formData.lastName || ''}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Email:</span>
                <span class="review-value">${formData.email || ''}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Phone:</span>
                <span class="review-value">${formData.phone || ''}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Date of Birth:</span>
                <span class="review-value">${formData.dob || ''}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Gender:</span>
                <span class="review-value">${capitalizeFirst(formData.gender) || ''}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Address:</span>
                <span class="review-value">${formData.address || ''}, ${formData.city || ''}, ${formData.state || ''} - ${formData.pincode || ''}</span>
            </div>
        </div>
    `;
    
    const academicInfo = `
        <div class="review-category">
            <h3>Academic Information</h3>
            <div class="review-item">
                <span class="review-label">Program:</span>
                <span class="review-value">${getProgramName(formData.program)}</span>
            </div>
            <div class="review-item">
                <span class="review-label">10th School:</span>
                <span class="review-value">${formData.tenthSchool || ''}</span>
            </div>
            <div class="review-item">
                <span class="review-label">10th Percentage:</span>
                <span class="review-value">${formData.tenthPercentage || ''}% (${formData.tenthYear || ''})</span>
            </div>
            <div class="review-item">
                <span class="review-label">12th School:</span>
                <span class="review-value">${formData.twelfthSchool || ''}</span>
            </div>
            <div class="review-item">
                <span class="review-label">12th Percentage:</span>
                <span class="review-value">${formData.twelfthPercentage || ''}% (${formData.twelfthYear || ''})</span>
            </div>
            ${formData.jeeScore ? `
            <div class="review-item">
                <span class="review-label">JEE Score:</span>
                <span class="review-value">${formData.jeeScore || 'N/A'}</span>
            </div>
            ` : ''}
            ${formData.rank ? `
            <div class="review-item">
                <span class="review-label">JEE Rank:</span>
                <span class="review-value">${formData.rank || 'N/A'}</span>
            </div>
            ` : ''}
        </div>
    `;
    
    const documentInfo = `
        <div class="review-category">
            <h3>Documents Uploaded</h3>
            <div class="review-item">
                <span class="review-label">Photo:</span>
                <span class="review-value">${formData.photo || 'Not uploaded'}</span>
            </div>
            <div class="review-item">
                <span class="review-label">10th Marksheet:</span>
                <span class="review-value">${formData.tenthMarksheet || 'Not uploaded'}</span>
            </div>
            <div class="review-item">
                <span class="review-label">12th Marksheet:</span>
                <span class="review-value">${formData.twelfthMarksheet || 'Not uploaded'}</span>
            </div>
            <div class="review-item">
                <span class="review-label">Aadhar Card:</span>
                <span class="review-value">${formData.aadhar || 'Not uploaded'}</span>
            </div>
        </div>
    `;
    
    reviewSection.innerHTML = personalInfo + academicInfo + documentInfo;
}

// Submit form
function submitForm() {
    // Validate terms checkbox
    const termsCheckbox = document.getElementById('termsAccept');
    if (!termsCheckbox.checked) {
        alert('Please accept the terms and conditions to proceed.');
        return;
    }
    
    // Save final step data
    saveStepData(currentStep);
    
    // Generate application ID
    const applicationId = 'JIT' + Date.now().toString().slice(-8);
    
    // Show success modal
    showSuccessModal(applicationId);
    
    // Log form data (in real application, this would be sent to server)
    console.log('Form submitted successfully!', formData);
}

// Show success modal
function showSuccessModal(applicationId) {
    const modal = document.getElementById('successModal');
    const applicationIdElement = document.getElementById('applicationId');
    
    applicationIdElement.textContent = applicationId;
    modal.classList.add('active');
    
    // Add confetti effect
    createConfetti();
}

// Helper function to capitalize first letter
function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Helper function to get program name
function getProgramName(programCode) {
    const programs = {
        'cse': 'B.Tech - Computer Science Engineering',
        'ee': 'B.Tech - Electrical Engineering',
        'me': 'B.Tech - Mechanical Engineering',
        'ce': 'B.Tech - Civil Engineering'
    };
    return programs[programCode] || programCode;
}

// Create confetti effect
function createConfetti() {
    const colors = ['#fbbf24', '#3b82f6', '#10b981', '#ef4444', '#8b5cf6'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.zIndex = '9999';
        confetti.style.borderRadius = '50%';
        
        document.body.appendChild(confetti);
        
        const fall = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 10}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        fall.onfinish = () => {
            confetti.remove();
        };
    }
}

// Auto-save to localStorage
function autoSave() {
    setInterval(() => {
        saveStepData(currentStep);
        localStorage.setItem('jit_registration_draft', JSON.stringify(formData));
    }, 30000); // Save every 30 seconds
}

// Load saved data
function loadSavedData() {
    const savedData = localStorage.getItem('jit_registration_draft');
    if (savedData) {
        formData = JSON.parse(savedData);
        // Populate form fields with saved data
        Object.keys(formData).forEach(key => {
            const input = document.querySelector(`[name="${key}"]`);
            if (input && input.type !== 'file') {
                input.value = formData[key];
            }
        });
    }
}

// Initialize auto-save
autoSave();

// Load saved data on page load
window.addEventListener('load', loadSavedData);
