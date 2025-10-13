import request from "supertest";
import app from "../app.js"; // Use import

describe("Tests pour l'API", () => {
  describe("GET /", () => {
    test("devrait répondre avec un status 200 et un message JSON", async () => {
      const response = await request(app)
        .get("/")
        .expect("Content-Type", /json/)
        .expect(200);

      expect(response.body).toEqual({
        message: "Backend is running 🚀",
      });
    });
  });
});

//this is line is for testing