require('dotenv').config(); // Load .env here too
const mongoose = require('mongoose');

const databaseConnection = () => {
    console.log('MONGO_URI:', process.env.MONGODB_URI); // Debug
    mongoose.connect(process.env.MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    })
    .then(() => console.log('Database connected successfully'))
    .catch((err) => {
        console.error('Database connection failed:', err.message);
        process.exit(1);
    });
};

module.exports = databaseConnection;
