const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

app.use(cors());
app.use(express.json());

// 1. DATABASE CONNECTION
// Updated with correct protocol and password to fix previous ERR_INVALID_URL and auth errors
mongoose.connect('mongodb://atambaprecious004acke_db_user:Rescue2026@ac-9zbuq7e-shard-00-00.v70v6sb.mongodb.net:27017,ac-9zbuq7e-shard-00-01.v70v6sb.mongodb.net:27017,ac-9zbuq7e-shard-00-02.v70v6sb.mongodb.net:27017/?ssl=true&replicaSet=atlas-10ak08-shard-0&authSource=admin&appName=Cluster0')
    .then(() => console.log("🚀 DATABASE CONNECTED SUCCESSFULLY"))
    .catch(err => console.log("❌ DATABASE CONNECTION ERROR: ", err));

// 2. DATA SCHEMA
const RequestSchema = new mongoose.Schema({
    serviceType: String,
    status: { type: String, default: "Dispatched" },
    requestTime: { type: Date, default: Date.now }
});

const RequestModel = mongoose.model('ServiceRequest', RequestSchema);

// 3. API ROUTE
app.post('/request-help', async (req, res) => {
    const { serviceNeeded } = req.body;
    try {
        const newEntry = new RequestModel({ serviceType: serviceNeeded });
        await newEntry.save();
        console.log("💾 Saved to MongoDB: " + serviceNeeded);
        
        res.json({ 
            success: true, 
            provider: "Rescue Team Alpha" 
        });
    } catch (err) {
        console.log("Error:", err);
        res.status(500).json({ success: false });
    }
});

app.listen(3000, () => {
    console.log("🚀 SERVER RUNNING: Listening on Port 3000");
});