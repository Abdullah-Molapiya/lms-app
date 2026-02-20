const api = require('axios');

async function seed() {
    try {
        await api.post('http://localhost:5000/api/seed');
        console.log('Database seeded successfully');
    } catch (err) {
        console.error('Seeding failed', err.message);
    }
}

seed();
