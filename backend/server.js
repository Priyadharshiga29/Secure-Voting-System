const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = './data.json';

// Initialize JSON file if not exists
if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ voters: [], votes: {} }));
}

// Voter Login / Registration
app.post('/voter/login', (req, res) => {
    const { name, dob, voterID, aadhaar } = req.body;
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    let voter = data.voters.find(v => v.voterID === voterID);

    if(!voter){
        voter = { name, dob, voterID, aadhaar, voted: false };
        data.voters.push(voter);
        fs.writeFileSync(DATA_FILE, JSON.stringify(data));
        return res.json({ success: true, message: "Voter verified" });
    }
    res.json({ success: true, message: "Voter already exists" });
});

// Cast Vote
app.post('/voter/vote', (req, res) => {
    const { voterID, candidate } = req.body;
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    const voter = data.voters.find(v => v.voterID === voterID);

    if(!voter) return res.json({ success: false, message: "Voter not found" });
    if(voter.voted) return res.json({ success: false, message: "Already voted" });

    voter.voted = true;
    data.votes[candidate] = (data.votes[candidate] || 0) + 1;
    fs.writeFileSync(DATA_FILE, JSON.stringify(data));

    res.json({ success: true, message: "Vote cast successfully" });
});

// Get Results
app.get('/results', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DATA_FILE));
    res.json(data.votes);
});

// Admin Login
app.post('/admin/login', (req,res)=>{
    const {username, password} = req.body;
    if(username === "admin" && password === "admin123"){
        return res.json({success:true});
    }
    res.json({success:false});
});

app.listen(5000, ()=>console.log("Server running on http://localhost:5000"));
