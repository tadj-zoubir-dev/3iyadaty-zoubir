// Doctor Data
const doctors = [
    {
        id: 1,
        name: "Dr. Sarah Johnson",
        specialty: "Cardiologist",
        bio: "Specializing in heart health and cardiovascular diseases with over 15 years of experience.",
        image: "https://images.unsplash.com/photo-1559839734-2b71ca233b0d?auto=format&fit=crop&q=80&w=400&h=500"
    },
    {
        id: 2,
        name: "Dr. Michael Chen",
        specialty: "Dermatologist",
        bio: "Expert in clinical dermatology and skin cancer treatment. Committed to patient care.",
        image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400&h=500"
    },
    {
        id: 3,
        name: "Dr. Emily Rodriguez",
        specialty: "Pediatrician",
        bio: "Dedicated to providing compassionate and comprehensive medical care for children of all ages.",
        image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400&h=500"
    },
    {
        id: 4,
        name: "Dr. James Wilson",
        specialty: "Neurologist",
        bio: "Focused on disorders of the nervous system and brain health with advanced surgical expertise.",
        image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400&h=500"
    }
];

// DOM Elements
const doctorsList = document.getElementById('doctors-list');
const doctorSelect = document.getElementById('doctor');
const appointmentForm = document.getElementById('appointment-form');
const successMsg = document.getElementById('success-msg');
const submitBtn = document.querySelector('.btn-submit');

// Render Doctors
function renderDoctors() {
    doctorsList.innerHTML = doctors.map(doctor => `
        <div class="doctor-card">
            <div class="doctor-img">
                <img src="${doctor.image}" alt="${doctor.name}">
            </div>
            <div class="doctor-info">
                <span class="doctor-specialty">${doctor.specialty}</span>
                <h3>${doctor.name}</h3>
                <p class="doctor-bio">${doctor.bio}</p>
                <a href="#booking" class="btn-book" style="display: block; text-align: center;" onclick="selectDoctor('${doctor.name}')">Book with ${doctor.name.split(' ')[1]}</a>
            </div>
        </div>
    `).join('');

    // Fill Select Options
    doctorSelect.innerHTML += doctors.map(doctor => `
        <option value="${doctor.name}">${doctor.name} (${doctor.specialty})</option>
    `).join('');
}

// Select Doctor from Card
function selectDoctor(doctorName) {
    doctorSelect.value = doctorName;
}

// Form Submission
appointmentForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Disable button and show loading state
    submitBtn.disabled = true;
    submitBtn.innerText = "Processing...";

    const formData = new FormData(appointmentForm);
    const data = Object.fromEntries(formData.entries());

    // Prepare data for Google Sheets (Web App URL will be added later)
    // For now, we simulate the success
    console.log('Sending data:', data);

    try {
        // REPLACE 'YOUR_APPS_SCRIPT_URL' with the URL from the Backend Setup Guide
        const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxjEHIe-v4DCT2haQtbMkvX6N_Z8ds-mBbDQRUa7CODTQk0VpYMqR-AMrsPrXTYEKff5A/exec';

        if (APPS_SCRIPT_URL !== 'https://script.google.com/macros/s/AKfycbxjEHIe-v4DCT2haQtbMkvX6N_Z8ds-mBbDQRUa7CODTQk0VpYMqR-AMrsPrXTYEKff5A/exec') {
            const response = await fetch(APPS_SCRIPT_URL, {
                method: 'POST',
                body: JSON.stringify(data)
            });
            const result = await response.json();

            if (result.result === 'error') {
                alert('Error: ' + result.message);
                return;
            }
        } else {
            console.log('Simulating submission (Connect your Apps Script to enable real booking)');
            await new Promise(resolve => setTimeout(resolve, 1500));
        }

        // Show success
        successMsg.style.display = 'block';
        appointmentForm.reset();

        // Scroll to success message
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Hide success after 5 seconds
        setTimeout(() => {
            successMsg.style.display = 'none';
        }, 5000);

    } catch (error) {
        console.error('Error:', error);
        alert('Something went wrong. Please try again.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerText = "Book Now";
    }
});

// Initialize
window.addEventListener('DOMContentLoaded', renderDoctors);

// Header Scroll Effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        header.style.padding = '20px 0';
        header.style.background = 'rgba(255, 255, 255, 0.8)';
    }
});
