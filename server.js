const express = require('express');
const app = express();

const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

let storedName = '';

const getBaseHtml = (content) => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Greeting App</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        body {
            margin: 0;
            padding: 0;
            background-color: #121324;
            color: #ffffff;
            font-family: 'Inter', sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
        }

        .card {
            background-color: #1f203a;
            border-radius: 16px;
            padding: 40px;
            width: 100%;
            max-width: 360px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
            border: 1px solid rgba(255, 255, 255, 0.05);
            box-sizing: border-box;
        }

        h1 {
            color: #b091ff;
            font-size: 2.2rem;
            margin-top: 0;
            margin-bottom: 20px;
            font-weight: 600;
        }

        p {
            color: #9496a8;
            font-size: 1rem;
            margin-bottom: 30px;
            line-height: 1.5;
        }

        input {
            width: 100%;
            padding: 14px 16px;
            margin-bottom: 24px;
            border-radius: 10px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            background-color: rgba(0, 0, 0, 0.2);
            color: #ffffff;
            font-size: 1rem;
            box-sizing: border-box;
            font-family: inherit;
        }

        input:focus {
            outline: none;
            border-color: #b091ff;
            background-color: rgba(0, 0, 0, 0.3);
        }

        input::placeholder {
            color: #5b5c6f;
        }

        button {
            background-color: #6a6ef4;
            color: #ffffff;
            border: none;
            padding: 14px;
            width: 100%;
            border-radius: 10px;
            font-size: 1.05rem;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.2s ease, transform 0.1s ease;
            box-sizing: border-box;
            font-family: inherit;
        }

        button:hover {
            background-color: #5a5edd;
        }

        button:active {
            transform: translateY(2px);
        }

        a.back-link {
            color: #9496a8;
            text-decoration: none;
            margin-top: 20px;
            display: inline-block;
            transition: color 0.2s;
            font-size: 0.95rem;
        }

        a.back-link:hover {
            color: #ffffff;
        }
    </style>
</head>
<body>
    <div class="card">
        ${content}
    </div>
</body>
</html>
`;

app.get('/', (req, res) => {
    const formContent = `
        <h1>Welcome</h1>
        <p>Please enter your name to receive a greeting.</p>
        <form action="/submit-name" method="POST">
            <input type="text" name="name" placeholder="Enter your name" required autocomplete="off">
            <button type="submit">Get Greeting</button>
        </form>
    `;
    res.send(getBaseHtml(formContent));
});

app.post('/submit-name', (req, res) => {
    storedName = req.body.name;
    res.redirect('/greeting');
});

app.get('/greeting', (req, res) => {
    const display = storedName || 'Guest';
    const greetContent = `
        <h1 style="margin-bottom: 10px;">Hello, ${display}!</h1>
        <a href="/" class="back-link">Go Back</a>
    `;
    res.send(getBaseHtml(greetContent));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
