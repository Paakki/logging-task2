const request = require("supertest");
const expect = require("chai").expect;

process.env.NODE_ENV = "test";
const app = require("../src/main");

describe("Tally Counter REST API", () => {
  it("GET / responds with Hello", async () => {
    const res = await request(app).get("/");
    expect(res.status).to.equal(200);
    expect(res.text).to.equal("Hello");
  });

  it("GET /counter-reset sets count to 0", async () => {
    const res = await request(app).get("/counter-reset");
    expect(res.status).to.equal(200);
    expect(res.body).to.deep.equal({ count: 0 });
  });

  it("GET /counter-increase increments count", async () => {
    await request(app).get("/counter-reset");
    const res = await request(app).get("/counter-increase");
    expect(res.status).to.equal(200);
    expect(res.body.count).to.equal(1);
  });

  it("GET /counter-read returns current count", async () => {
    await request(app).get("/counter-reset");
    await request(app).get("/counter-increase");
    await request(app).get("/counter-increase");
    const res = await request(app).get("/counter-read");
    expect(res.status).to.equal(200);
    expect(res.body.count).to.equal(2);
  });
});
