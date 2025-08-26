import Layout from "../../../components/common/Layout";
import { useGetTodos } from "../api/useGetTodos";

const TodoList = () => {
  const { data, error } = useGetTodos();

  const loading = !data && !error;
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <Layout developerName="Mahadi" githubUsername="mahadi-nsu">
      <div>
        {data?.map((todo) => (
          <div key={todo.id}>
            {todo.title} <span>{todo.completed ? "✅" : "❌"}</span>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default TodoList;
