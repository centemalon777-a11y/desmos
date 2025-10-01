const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Placeholder for authentication, lectures, quizzes, scores, etc.
app.get('/', (req, res) => {
  res.send('Student Exam Prep API');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
