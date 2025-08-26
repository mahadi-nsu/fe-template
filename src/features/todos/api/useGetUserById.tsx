import useSWR from "swr";
import type { User } from "../../users/types";

export const useGetUserById = (userId: number | undefined) => {
  const shouldFetch = typeof userId === "number" && userId > 0;
  return useSWR<User>(shouldFetch ? `/users/${userId}` : null);
};
