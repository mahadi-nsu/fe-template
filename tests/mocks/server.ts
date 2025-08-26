import { setupServer } from "msw/node";
import { usersHandlers } from "./users/users.handlers";

export const server = setupServer(...usersHandlers);
