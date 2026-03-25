const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

console.log('--- DB CONNECTION TEST ---');
console.log('URI:', process.env.MONGO_URI);

mongoose.connection.on('connecting', () => console.log('...Connecting to MongoDB...'));
mongoose.connection.on('connected', () => console.log('✅ Connected successfully!'));
mongoose.connection.on('error', (err) => console.log('❌ Error Event:', err.message));
mongoose.connection.on('disconnected', () => console.log('⚠️ Disconnected from MongoDB.'));

mongoose.connect(process.env.MONGO_URI, {
    serverSelectionTimeoutMS: 5000,
    heartbeatFrequencyMS: 1000
})
.then(() => {
    console.log('✅ Connection Promise Resolved');
    process.exit(0);
})
.catch(err => {
    console.error('❌ Connection Promise Rejected:', err.message);
    console.log('\nPlease check:');
    console.log('1. IP Whitelist on Atlas (Network Access)');
    console.log('2. Database User Permissions (Database Access)');
    console.log('3. Password correctness (no special chars like # or @ that need encoding)');
    process.exit(1);
});
