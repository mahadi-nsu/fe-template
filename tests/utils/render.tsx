import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { SWRConfig } from "swr";
import fetcher from "../../src/lib/fetcher";

export function renderWithProviders(ui: ReactNode, { route = "/" } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <SWRConfig
        value={{ provider: () => new Map(), dedupingInterval: 0, fetcher }}
      >
        {ui}
      </SWRConfig>
    </MemoryRouter>
  );
}
