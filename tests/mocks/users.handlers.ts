import { http, HttpResponse } from "msw";

export const mockUsers = [
  {
    id: 1,
    name: "Leanne Graham",
    username: "Bret",
    email: "leanne@example.com",
    company: { name: "Romaguera-Crona" },
    address: { city: "Gwenborough" },
  },
  {
    id: 2,
    name: "Ervin Howell",
    username: "Antonette",
    email: "ervin@example.com",
    company: { name: "Deckow-Crist" },
    address: { city: "Wisokyburgh" },
  },
];

export const usersHandlers = [
  http.get("https://jsonplaceholder.typicode.com/users", () => {
    return HttpResponse.json(mockUsers);
  }),
];
