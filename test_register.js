const http = require('http');
const fs = require('fs');

const data = JSON.stringify({
    fullname: 'Test User 2', // Changed name to avoid duplicate if previous worked (unlikely)
    email: 'test2@example.com',
    username: 'testuser2',
    password: 'password123',
    gender: 'male',
    address: '123 Test St',
    mobile: '1234567890'
});

const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/register',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
    }
};

const req = http.request(options, (res) => {
    console.log(`Status: ${res.statusCode}`);
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        console.log('Response saved to response.txt');
        fs.writeFileSync('response.txt', body);
    });
});

req.on('error', (error) => {
    console.error('Error:', error);
    fs.writeFileSync('response.txt', 'Error: ' + error.message);
});

req.write(data);
req.end();
