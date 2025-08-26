import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/common/Navbar";
import TodoList from "./features/todos";
import UserList from "./features/users";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main className="max-w-6xl mx-auto p-6">
          <Routes>
            <Route path="/users" element={<UserList />} />
            <Route path="/todos" element={<TodoList />} />
            <Route path="/" element={<Navigate to="/users" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
