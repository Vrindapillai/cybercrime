document.addEventListener('DOMContentLoaded', () => {
    const reportForm = document.getElementById('reportForm');

    reportForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Prevents the default form submission and page reload

        // Get form values (for demonstration)
        const incidentType = document.getElementById('incidentType').value;
        const description = document.getElementById('description').value;
        const incidentTime = document.getElementById('incidentTime').value;
        const incidentLocation = document.getElementById('incidentLocation').value;
        const isAnonymous = document.getElementById('anonymous').checked;

        // Simple validation to ensure required fields are filled
        if (incidentType === "" || description.trim() === "" || incidentTime === "") {
            alert('Please fill in all required fields (Incident Type, Description, and Time).');
            return;
        }

        // In a real application, you would send this data to a server using fetch() or a similar method.
        // For this demo, we'll just log it to the console.
        console.log('Form submitted with the following data:');
        console.log('Incident Type:', incidentType);
        console.log('Description:', description);
        console.log('Time:', incidentTime);
        console.log('Location:', incidentLocation);
        console.log('Report Anonymously:', isAnonymous);
        console.log('Evidence:', document.getElementById('evidence').files.length > 0 ? 'Files attached' : 'No files attached');

        // Show a success message to the user
        alert('Report submitted successfully! (This is a frontend demo; no data was saved.)');
        
        // Reset the form after "submission"
        reportForm.reset();
    });
});