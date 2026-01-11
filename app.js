const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.post('/api/users', (req, res) => {
  const newUser = req.body;
  console.log(newUser)
  res
    .status(201)
    .json({ message: 'New user created successfully.', user: newUser });
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
