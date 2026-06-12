import { useState } from "react";
import { useMutation } from "@apollo/client";
import { CREATE_USER } from "../graphql/mutations";
import { GET_USERS } from "../graphql/queries";

function AddUserForm() {
    const [name, setName] = useState("");
  const [email, setEmail] = useState("");


 const [createUser] = useMutation(CREATE_USER, {
    refetchQueries: [{ query: GET_USERS }],
  });

 const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email) {
      alert("Please fill all fields");
      return;
    }

        createUser({
      variables: { name, email },
    });

    setName("");
    setEmail("");
  };

    return (
    <form onSubmit={handleSubmit} style={{textAlign:"center", justifyContent:"center"}}>
      {/* NAME FIELD */}
      <input style={{marginBottom:"15px"}}
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

        <br />

      {/* EMAIL FIELD */}
      <input style={{marginBottom:"15px"}}
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

        <br />

      <button type="submit">Add User</button>
    </form>
  );
}

export default AddUserForm;

