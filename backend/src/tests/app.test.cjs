// On utilise require() car c'est un fichier .cjs (CommonJS)
const request = require("supertest"); 
const app = require("../app.js"); // Importez votre application Express

describe("Tests pour l'API", () => {
  // Test pour la route racine GET /
  describe("GET /", () => {
    test("devrait répondre avec un status 200 et un message JSON", async () => {
      const response = await request(app)
        .get("/")
        .expect("Content-Type", /json/) // Vérifie que la réponse est bien du JSON
        .expect(200); // Vérifie que le code de statut est 200 (OK)

      // Vérifie que le corps de la réponse contient le bon message
      expect(response.body).toEqual({
        message: "Backend is running 🚀",
      });
    });
  });
});
