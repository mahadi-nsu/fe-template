import type { Todo } from "../types";
import { useGetUserById } from "../api/useGetUserById";

interface TodoCardProps {
  todo: Todo;
}

const TodoCard = ({ todo }: TodoCardProps) => {
  const { data: user } = useGetUserById(todo.userId);

  return (
    <div className="rounded-lg border bg-white shadow-sm p-4">
      <div className="flex items-start justify-between">
        <h3 className="text-base font-semibold">{todo.title}</h3>
        <span aria-label={todo.completed ? "Completed" : "Incomplete"}>
          {todo.completed ? "✅" : "❌"}
        </span>
      </div>
      <div className="mt-3 text-sm text-gray-600">
        <p>
          <span className="font-medium">User:</span>{" "}
          {user ? user.name : "Loading..."}
        </p>
        {user && (
          <p className="mt-1">
            <span className="font-medium">Email:</span> {user.email}
          </p>
        )}
      </div>
    </div>
  );
};

export default TodoCard;
