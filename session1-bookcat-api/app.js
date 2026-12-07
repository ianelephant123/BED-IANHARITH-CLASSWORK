const express = require('express');
const sql = require('mssql');
const dbConfig = require('./dbConfig');

const app = express();
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to the Book Category API');
});

// About route
app.get('/about', (req, res) => {
    res.send('Hello, I am a Year 1 polytechnic student. I am learning backend development using JavaScript and Express.');
});

// Categories route
app.get('/categories', (req, res) => {
    res.json([
        { id: 1, name: 'Fiction' },
        { id: 2, name: 'Non-Fiction' },
        { id: 3, name: 'Biography' }
    ]);
});

// GET - Retrieve all authors
app.get('/authors', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .query('SELECT AuthorID, Name FROM Author');

        res.json(result.recordset);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// GET - Retrieve an individual author
app.get('/authors/:id', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('SELECT AuthorID, Name FROM Author WHERE AuthorID = @id');

        if (result.recordset.length === 0) {
            return res.status(404).json({ error: 'Author not found' });
        }

        res.json(result.recordset[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// POST - Create a new author
app.post('/authors', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.body.id)
            .input('name', sql.NVarChar, req.body.name)
            .query('INSERT INTO Author (AuthorID, Name) OUTPUT INSERTED.* VALUES (@id, @name)');

        res.status(201).json(result.recordset[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// PUT - Update an existing author
app.put('/authors/:id', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .input('name', sql.NVarChar, req.body.name)
            .query('UPDATE Author SET Name = @name OUTPUT INSERTED.* WHERE AuthorID = @id');

        if (result.recordset.length === 0) {
            return res.status(404).json({ error: 'Author not found' });
        }

        res.json(result.recordset[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// DELETE - Remove an author
app.delete('/authors/:id', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('DELETE FROM Author WHERE AuthorID = @id');

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ error: 'Author not found' });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// GET - Retrieve all publishers
app.get('/publishers', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .query('SELECT PublisherID, Name FROM Publisher');

        res.json(result.recordset);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// GET - Retrieve an individual publisher
app.get('/publishers/:id', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('SELECT PublisherID, Name FROM Publisher WHERE PublisherID = @id');

        if (result.recordset.length === 0) {
            return res.status(404).json({ error: 'Publisher not found' });
        }

        res.json(result.recordset[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// POST - Create a publisher
app.post('/publishers', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.body.id)
            .input('name', sql.NVarChar, req.body.name)
            .query('INSERT INTO Publisher (PublisherID, Name) OUTPUT INSERTED.* VALUES (@id, @name)');

        res.status(201).json(result.recordset[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// PUT - Update a publisher
app.put('/publishers/:id', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .input('name', sql.NVarChar, req.body.name)
            .query('UPDATE Publisher SET Name = @name OUTPUT INSERTED.* WHERE PublisherID = @id');

        if (result.recordset.length === 0) {
            return res.status(404).json({ error: 'Publisher not found' });
        }

        res.json(result.recordset[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// DELETE - Remove a publisher
app.delete('/publishers/:id', async (req, res) => {
    try {
        const pool = await sql.connect(dbConfig);

        const result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('DELETE FROM Publisher WHERE PublisherID = @id');

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ error: 'Publisher not found' });
        }

        res.status(204).send();

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

// Start server
app.listen(3000, () => {
    console.log('Listening on port 3000');
});