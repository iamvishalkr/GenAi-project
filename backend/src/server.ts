import 'dotenv/config'; 
import app from "./app.js";
const PORT = process.env.PORT || 4000;

// Start the server
app.listen(PORT, () => {
    if (process.env.NODE_ENV === "development") {
        console.log(`Server is running on http://localhost:${PORT}`);
    }
});
