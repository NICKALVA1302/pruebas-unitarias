const request = require('supertest');
const app = require('../src/app');
const { describe, it } = require('mocha');

describe('GET /users', () => {
  it('responde con json y contiene una lista de usuarios', (done) => {
    request(app)
      .get('/users')
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(200, done);
  });
});

describe('GET /users/:id', () => {
  it('Respuesta cuando llamo por id válido U001', (done) => {
    request(app)
      .get('/users/U001')
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(200)
      .expect('"Usuario 001 correcto"', done);
  });

  it('Respuesta cuando llamo por id y no funciona', (done) => {
    request(app)
      .get('/users/afdfdf')
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(404)
      .expect('"Usuario no encontrado"', done);
  });
});

describe('POST /users', () => {
  it('TEST 05 usuario creado', (done) => {
    const data = { username: 'admin', password: 'admin01' };
    request(app)
      .post('/users')
      .send(data)
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(201)
      .end((err) => {
        if (err) return done(err);
        done();
      });
  });
});
