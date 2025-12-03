import express from 'express';
import dotenv from 'dotenv';
import appRoutes from './routes/appointments';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use('/api/appointments', appRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});