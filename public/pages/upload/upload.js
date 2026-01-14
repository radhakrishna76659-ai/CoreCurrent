// --- CONFIGURATION ---
const CLOUD_NAME = "dsjn9hw7h"; 
const UPLOAD_PRESET = "corecurrent_upload"; 

// 1. CHECK TITLES
let existingTitles = [];
fetch('/api/videos')
    .then(res => res.json())
    .then(videos => {
        existingTitles = videos.map(v => v.title.toLowerCase());
    })
    .catch(() => {});

// 2. CHECK AS YOU TYPE
document.getElementById('videoTitle').addEventListener('input', function() {
    const title = this.value.trim().toLowerCase();
    const statusText = document.getElementById('statusText');
    const btn = document.querySelector('.upload-btn-main');

    if (existingTitles.includes(title)) {
        statusText.innerText = "❌ Title already exists!";
        statusText.style.color = "red";
        btn.disabled = true;
        btn.style.opacity = "0.5";
    } else {
        statusText.innerText = "";
        btn.disabled = false;
        btn.style.opacity = "1";
    }
});

document.getElementById('videoInput').addEventListener('change', function() {
    if (this.files[0]) {
        document.getElementById('fileName').innerText = "✅ Selected: " + this.files[0].name;
    }
});

// 3. UPLOAD LOGIC (FIXED)
async function startUploadProcess() {
    const file = document.getElementById('videoInput').files[0];
    const title = document.getElementById('videoTitle').value.trim();
    const btn = document.querySelector('.upload-btn-main');
    const statusText = document.getElementById('statusText');

    if (!file) return alert("Select a file.");
    if (!title) return alert("Enter a title.");
    if (existingTitles.includes(title.toLowerCase())) return alert("Title Taken!");

    // UI Updates
    btn.disabled = true;
    btn.innerText = "STARTING...";
    statusText.innerText = "⏳ Connecting to Cloud...";
    statusText.style.color = "yellow";

    const url = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/video/upload`;
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);
    
    // *** REMOVED THE 'EAGER' LINE THAT CAUSED THE ERROR ***

    const xhr = new XMLHttpRequest();
    xhr.open("POST", url, true);

    xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
            const percent = Math.round((e.loaded / e.total) * 100);
            btn.innerText = `UPLOADING ${percent}%`;
        }
    };

    xhr.onload = async function() {
        if (xhr.status === 200) {
            const result = JSON.parse(xhr.responseText);
            await saveToDatabase(result, title);
        } else {
            const response = JSON.parse(xhr.responseText);
            const errorMsg = response.error ? response.error.message : "Unknown Error";
            
            statusText.innerText = "❌ Failed: " + errorMsg;
            statusText.style.color = "red";
            alert("UPLOAD FAILED: " + errorMsg);
            
            btn.disabled = false;
            btn.innerText = "TRY AGAIN";
        }
    };

    xhr.onerror = () => {
        alert("Network Error.");
        btn.disabled = false;
    };
    
    xhr.send(formData);
}

async function saveToDatabase(cloudData, title) {
    document.getElementById('statusText').innerText = "💾 Saving...";
    try {
        await fetch('/api/save-video', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: title,
                url: cloudData.secure_url,
                id: cloudData.public_id,
                thumbnail: cloudData.secure_url.replace(".mp4", ".jpg")
            })
        });
        document.getElementById('statusText').innerText = "✅ SUCCESS!";
        setTimeout(() => window.location.href = '../../pages/feed/feed.html', 1000);
    } catch (e) {
        alert("Save Error.");
    }
}

function checkPass() {
    if (document.getElementById('passInput').value === "2006") {
        document.getElementById('security-check').style.display = 'none';
        document.getElementById('upload-form').style.display = 'block';
    } else {
        alert("Incorrect Code");
    }
}