import useSWR from "swr";
import type { Todo } from "../types";

export const useGetTodos = () => {
  return useSWR<Todo[]>("/todos");
};
