const express = require('express');
const redis = require('redis');

const app = express();

const client = redis.createClient({
    url: 'redis://redis:6379'
});

client.connect();

app.get('/', async (req, res) => {

    const messageCount = await client.lLen('messages');
    const visitCount = await client.get('visit_count') || 0;

    res.send(`
        <h1>Dashboard</h1>

        <p><strong>Total Messages:</strong> ${messageCount}</p>
        <p><strong>Total Visits:</strong> ${visitCount}</p>

        <a href="/">Refresh</a>
    `);
});

app.listen(3000, () => {
    console.log('App2 running on port 3000');
});