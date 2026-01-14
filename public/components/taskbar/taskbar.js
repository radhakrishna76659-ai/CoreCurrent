// Function to load the sidebar
function loadTaskbar() {
    // 1. Find the placeholder in the HTML
    const placeholder = document.getElementById('taskbar-placeholder');

    // 2. Fetch the HTML file
    if (placeholder) {
        fetch('../../components/taskbar/taskbar.html')
            .then(response => response.text())
            .then(data => {
                placeholder.innerHTML = data;
            })
            .catch(error => console.error('Error loading taskbar:', error));
    }
}

// Run the function immediately
loadTaskbar();