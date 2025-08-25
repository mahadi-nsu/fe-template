import { useGetTodos } from "../api/useGetTodos";

const TodoList = () => {
  const { data, error } = useGetTodos();

  const loading = !data && !error;
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  console.log("data", data);

  return <div>TodoList</div>;
};

export default TodoList;
