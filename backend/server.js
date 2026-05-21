import 'dotenv/config';
import express from 'express';
import cors from 'cors';

const app = express();

// Enable cross-origin requests from any origin
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Returns a simple health check response to confirm the server is running
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Starts the HTTP server on the configured port
app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});
