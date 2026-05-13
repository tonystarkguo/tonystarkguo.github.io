---
title: 'Building RESTful APIs with Express'
date: 2022-02-14
tags:
  - Node.js
  - Express
  - API
  - Backend
---

Express.js is the most popular Node.js framework for building web applications. Let's create a RESTful API from scratch.

## Project Setup

```bash
npm init -y
npm install express cors helmet
```

## Basic Server

```javascript
const express = require('express');
const app = express();

app.use(express.json());
app.use(cors());

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

## CRUD Operations

Implement all CRUD operations:

```javascript
// Create
app.post('/api/users', (req, res) => {
  const newUser = { id: Date.now(), ...req.body };
  users.push(newUser);
  res.status(201).json(newUser);
});

// Read
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  res.json(user);
});

// Update
app.put('/api/users/:id', (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  users[index] = { ...users[index], ...req.body };
  res.json(users[index]);
});

// Delete
app.delete('/api/users/:id', (req, res) => {
  users = users.filter(u => u.id !== parseInt(req.params.id));
  res.status(204).send();
});
```

Express makes API development straightforward and efficient!
