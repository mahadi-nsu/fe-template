import { screen, waitFor } from "@testing-library/react";
import { http, HttpResponse } from "msw";

import { renderWithProviders } from "../../../../tests/utils/render";
import UserList from "../components/UserList";
import { expect, it, describe } from "vitest";
import "@testing-library/jest-dom/vitest";
import { server } from "../../../../tests/mocks/server";

describe("UserList", () => {
  it("renders users after loading", async () => {
    renderWithProviders(<UserList />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();

    expect(await screen.findByText("Leanne Graham")).toBeInTheDocument();
    expect(screen.getByText("Ervin Howell")).toBeInTheDocument();
  });

  it("renders error state on server error", async () => {
    server.use(
      http.get("https://jsonplaceholder.typicode.com/users", () => {
        return HttpResponse.json({ message: "Server error" }, { status: 500 });
      })
    );

    renderWithProviders(<UserList />);

    await waitFor(() => {
      expect(screen.getByText(/error/i)).toBeInTheDocument();
    });
  });
});
