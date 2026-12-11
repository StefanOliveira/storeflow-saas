import express from 'express';
import path from 'node:path';

const PORT = process.env.PORT || 3000;
const app = express()

app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, 'public')));

app.get('/api/health', (req, res) => {
    res.status(200).json({
        status: 'ok', service: 'storeflow-saas', timestamp: new Date().toISOString()
    })
})

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
})