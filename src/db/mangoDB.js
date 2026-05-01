const mongoose = require('mongoose');

const connectMangoDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS : 5000
        });
        console.log("Connected to MongoDB", connection.connection.host);
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
    }
}


module.exports = connectMangoDB;
