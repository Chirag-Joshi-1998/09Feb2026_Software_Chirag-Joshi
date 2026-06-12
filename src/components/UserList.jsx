
import { useQuery } from "@apollo/client";
import { GET_USERS } from "../graphql/queries";
import AddUserForm from "./AddUserForm";
import DeleteUserButton from "./DeleteUserButton";
import UpdateUserForm from "./UpdateUserForm";

function UserList() {
     const { data, loading, error } = useQuery(GET_USERS);
     
     
      if (loading) return <p>Loading...</p>;
  if (error) return <p>Error loading users</p>;

   return (
    <div style={{ textAlign: "center", justifyContent: "center" }}>
      <AddUserForm />
      <br />
      <br />
      {data.allUsers.map((u) => (
        <div key={u.id} style={{ marginBottom: "15px" }}>
          {u.name} - {u.email}
          <UpdateUserForm id={u.id} oldName={u.name} />
          <DeleteUserButton id={u.id} />
        </div>
      ))}
    </div>
  );
}

export default UserList;




