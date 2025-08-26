import useSWR from "swr";
import type { User } from "../types";

export const useGetUsers = () => {
  return useSWR<User[]>("/users");
};
