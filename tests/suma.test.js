import { suma } from "../src/app.js";

test("La función suma debe retornar la suma de dos números", () => {
  expect(suma(2, 3)).toBe(5);
});
