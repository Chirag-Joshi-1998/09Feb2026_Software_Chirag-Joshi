import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

import "./App.css";

import UserList from "./components/UserList";

function App() {
  return (
    <>
     <UserList/>
    </>
  );
}

export default App;
