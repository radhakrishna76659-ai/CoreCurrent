// 1. Load the Header HTML into the page
function loadHeader() {
    const placeholder = document.getElementById('header-placeholder');
    if (placeholder) {
        fetch('../../components/header/header.html')
            .then(response => response.text())
            .then(data => {
                placeholder.innerHTML = data;
            });
    }
}

// 2. The Upload Logic (Password Protection)
function handleUploadClick() {
    const password = prompt("Enter Administrator Password:");
    
    if (password === "2006") {
        // Redirect to upload page if password is correct
        window.location.href = '../../pages/upload/upload.html';
    } else {
        alert("Access Denied. Incorrect Password.");
    }
}

// Run immediately
loadHeader();