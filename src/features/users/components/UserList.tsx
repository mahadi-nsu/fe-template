import Layout from "../../../components/common/Layout";
import { useGetUsers } from "../api/useGetUsers";

const UserList = () => {
  const { data, error } = useGetUsers();

  const loading = !data && !error;
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <Layout developerName="Mahadi" githubUsername="mahadi-nsu">
      <div>
        {data?.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <p>Username: {user.username}</p>
            <p>Email: {user.email}</p>
            <p>Company: {user.company.name}</p>
          </div>
        ))}
      </div>
    </Layout>
  );
};

export default UserList;
