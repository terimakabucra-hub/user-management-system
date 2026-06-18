require("dotenv").config();
const mongoose = require("mongoose");
const app = require('./app'); 


const PORT = process.env.PORT || 5000;

// MongoDB connect না করলেও server চলবে — এটা optional
if (process.env.MONGO_URI) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.log("❌ MongoDB error:", err.message));
}

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
