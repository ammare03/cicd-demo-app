const request = require('supertest');
const { app, server } = require('./index'); // Import the app and server

describe('GET /', () => {
    // After all tests are done, close the server to exit Jest
    afterAll((done) => {
        server.close(done);
    });

    it('should respond with Hello, world!', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.text).toBe('Hello, world!');
    });
});