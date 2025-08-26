import Layout from "../../../components/common/Layout";
import { useGetTodos } from "../api/useGetTodos";
import TodoCard from "./TodoCard";

const TodoList = () => {
  const { data, error } = useGetTodos();

  const loading = !data && !error;
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <Layout developerName="Mahadi" githubUsername="mahadi-nsu">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((todo) => (
          <TodoCard key={todo.id} todo={todo} />
        ))}
      </div>
    </Layout>
  );
};

export default TodoList;
