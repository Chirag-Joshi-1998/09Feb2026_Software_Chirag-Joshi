import { useState } from "react";
import { useMutation } from "@apollo/client";
import { UPDATE_USER } from "../graphql/mutations";
import { GET_USERS } from "../graphql/queries";



function UpdateUserForm({ id, oldName }) {
  const [name, setName] = useState(oldName);
  const [isEdit, setIsEdit] = useState(false);

  const [updateUser] = useMutation(UPDATE_USER, {
    refetchQueries: [{ query: GET_USERS }],
  });

    const handleUpdate = () => {
    updateUser({
      variables: { id, name },
    });
    setIsEdit(false);
  };

   return (
    <>
      {isEdit ? (
        <>
          <input style={{marginLeft:"10px"}}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button onClick={handleUpdate} style={{marginLeft:"10px"}}>Save</button>
          <button onClick={() => setIsEdit(false)} style={{marginLeft:"10px"}}>Cancel</button>
        </>
      ) : (
        <button onClick={() => setIsEdit(true)} style={{marginLeft:"15px"}}>Edit</button>
      )}
    </>
  );
}

export default UpdateUserForm;
