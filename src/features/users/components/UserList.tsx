import Layout from "../../../components/common/Layout";
import { useGetUsers } from "../api/useGetUsers";
import Card from "../../../components/ui/Card";

const UserList = () => {
  const { data, error } = useGetUsers();

  const loading = !data && !error;
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <Layout developerName="Mahadi" githubUsername="mahadi-nsu">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data?.map((user) => (
          <Card
            key={user.id}
            title={user.name}
            description={`@${user.username}`}
          >
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-medium">Email:</span> {user.email}
              </p>
              <p>
                <span className="font-medium">Company:</span>{" "}
                {user.company.name}
              </p>
              <p>
                <span className="font-medium">City:</span> {user.address.city}
              </p>
              <a
                href={`http://${user.website}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-2 text-blue-600 hover:underline"
              >
                Website
              </a>
            </div>
          </Card>
        ))}
      </div>
    </Layout>
  );
};

export default UserList;
