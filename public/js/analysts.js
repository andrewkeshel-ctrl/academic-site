// public/js/analysts.js
const API_URL = 'http://localhost:3000/api';

async function loadAnalysts() {
    try {
        const response = await fetch(`${API_URL}/analysts`);
        const analysts = await response.json();
        
        const container = document.getElementById('analyst-list');
        container.innerHTML = '';

        analysts.forEach(analyst => {
            const card = document.createElement('div');
            card.className = 'analyst-card';
            card.innerHTML = `
                <h3>${analyst.name}</h3>
                <p>Specialty: ${analyst.specialty}</p>
                <button onclick="openModal('${analyst.name}')">Book Meeting</button>
            `;
            container.appendChild(card);
        });
    } catch (err) {
        console.error(err);
        alert("Could not load analysts. Is the server running?");
    }
}

function openModal(name) {
    document.getElementById('bookingModal').style.display = 'block';
    document.getElementById('modalTitle').innerText = `Book with ${name}`;
    document.getElementById('analystName').value = name;
}

function closeModal() {
    document.getElementById('bookingModal').style.display = 'none';
}

// Handle Booking Submission
document.getElementById('bookingForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const bookingData = {
        analystName: document.getElementById('analystName').value,
        userName: document.getElementById('userName').value,
        userEmail: document.getElementById('userEmail').value,
        date: document.getElementById('date').value
    };

    try {
        const response = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(bookingData)
        });

        const result = await response.json();

        if (response.ok) {
            alert('Booking Successful!');
            closeModal();
        } else {
            // Show the exact error from the server
            alert(`Error: ${result.error || "Unknown server error"}`);
        }
    } catch (err) {
        console.error(err);
        alert("Network Error: Check if server is running and you are at http://localhost:3000");
    }
});

loadAnalysts();