const API = "http://localhost:5000";

// Voter Verify
function verifyVoter() {
    const voterData = {
        name: document.getElementById('name').value,
        dob: document.getElementById('dob').value,
        voterID: document.getElementById('voterID').value,
        aadhaar: document.getElementById('aadhaar').value
    };

    fetch(`${API}/voter/login`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(voterData)
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById('message').innerText = data.message;
        if(data.success){
            document.getElementById('vote-section').style.display = 'block';
        }
    });
}

// Cast Vote
function castVote() {
    const voterID = document.getElementById('voterID').value;
    const candidate = document.getElementById('candidate').value;

    fetch(`${API}/voter/vote`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ voterID, candidate })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById('message').innerText = data.message;
        document.getElementById('vote-section').style.display = 'none';
    });
}

// Admin Login
function loginAdmin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    fetch(`${API}/admin/login`, {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        if(data.success){
            document.getElementById('dashboard').style.display = 'block';
        } else {
            alert("Login Failed");
        }
    });
}

// Show Results (for results.html)
function showResults() {
    fetch(`${API}/results`)
        .then(res => res.json())
        .then(data => {
            const resultsDiv = document.getElementById('results');
            resultsDiv.innerHTML = "";

            if(Object.keys(data).length === 0){
                resultsDiv.innerHTML = "<h3>No votes cast yet.</h3>";
                return;
            }

            const totalVotes = Object.values(data).reduce((a,b)=>a+b,0);
            const sortedCandidates = Object.entries(data).sort((a,b)=>b[1]-a[1]);

            sortedCandidates.forEach(([candidate, votes]) => {
                const percent = ((votes/totalVotes)*100).toFixed(1);
                const card = document.createElement('div');
                card.className = "result-card";
                card.innerHTML = `
                    <h3>${candidate} - ${votes} votes</h3>
                    <div class="bar" style="width:${percent}%">${percent}%</div>
                `;
                resultsDiv.appendChild(card);
            });
        });
}

// Auto refresh results every 3 sec
if(document.getElementById('results')){
    setInterval(showResults, 3000);
    showResults();
}
