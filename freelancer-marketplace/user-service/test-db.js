const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

console.log('Testing connection to:', process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI, {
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
