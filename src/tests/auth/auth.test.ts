import request from 'supertest';
import { server } from '../../server';

describe("Auth", ()=> {
    it('should register user', async() => {
        const response = await request(server)
        .post('/api/v1/auth/register')
        .send({
            name: 'shyam',
            email: 'shyam@gmail.com',
            password: 'password123',
        });
        console.log(response.error, response.text);
        expect(response.status).toBe(201);
    });

    it('should login user', async()=>{
        // Register the user first since DB is cleared after each test
        await request(server)
        .post('/api/v1/auth/register')
        .send({
            name: 'shyam',
            email: 'shyam@gmail.com',
            password: 'password123',
        });

        const response = await request(server)
        .post('/api/v1/auth/login')
        .send({
            email: 'shyam@gmail.com',
            password: 'password123',
        });
        expect(response.status).toBe(200);
    });
});