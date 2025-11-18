const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());
app.get('/', (req, res) => {
  res.send('Welcome');
});
app.get('/greet', (req, res) => {
  const name = req.query.name || 'Guest';
  res.send(`Hello, ${name}! 👋`);
});
app.post('/say', (req, res) => {
  const { message } = req.body;
  res.send(`You said: ${message || 'Nothing!'}`);
});
app.use((req, res) => {
  res.status(404).send('Oops! Page not found.');
});
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
