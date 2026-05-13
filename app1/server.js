const express = require('express');
const redis = require('redis');

const app = express();

app.use(express.urlencoded({ extended: true }));

const client = redis.createClient({
    url: 'redis://redis:6379'
});

client.connect();

app.get('/', async (req, res) => {

    await client.incr('visit_count');

    res.send(`
        <h1>Message Collector</h1>

        <form method="POST" action="/send">
            <input type="text" name="message" placeholder="Enter message" required>
            <button type="submit">Send</button>
        </form>
    `);
});

app.post('/send', async (req, res) => {

    const message = req.body.message;

    await client.rPush('messages', message);

    res.send(`
        <h2>Message Saved</h2>
        <a href="/">Back</a>
    `);
});

app.listen(3000, () => {
    console.log('App1 running on port 3000');
});