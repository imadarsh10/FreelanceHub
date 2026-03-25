const mongoose = require('mongoose');
const MONGO_URI='mongodb+srv://bangeraadarsh45_db_user:QpeK1DwgSHC0V97y@cluster0.dkjpgua.mongodb.net/freelancer_users?appName=Cluster0';

console.log('Testing direct connection to:', MONGO_URI);

mongoose.connect(MONGO_URI, {
    serverSelectionTimeoutMS: 5000 // 5 seconds timeout
})
.then(() => {
    console.log('✅ Connection Successful!');
    process.exit(0);
})
.catch(err => {
    console.error('❌ Connection Failed:', err.message);
    process.exit(1);
});
