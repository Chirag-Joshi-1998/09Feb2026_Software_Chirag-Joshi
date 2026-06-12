import { useMutation } from "@apollo/client";
import { REMOVE_USER } from "../graphql/mutations";
import { GET_USERS } from "../graphql/queries";

function DeleteUserButton({ id }) {
      const [removeUser] = useMutation(REMOVE_USER, {
    refetchQueries: [{ query: GET_USERS }],
  });
   return (
    <button style={{marginLeft:"10px"}}
      onClick={() =>
        removeUser({
          variables: { id }, // KEEP AS STRING
        })
      }
    >
      Delete
    </button>
  );
}

export default DeleteUserButton;



