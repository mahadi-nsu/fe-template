import { setupServer } from "msw/node";
import { usersHandlers } from "./users.handlers";

export const server = setupServer(...usersHandlers);
