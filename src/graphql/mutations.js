import { gql } from "@apollo/client";

/* ADD */
export const CREATE_USER = gql`
  mutation CreateUser($name: String!, $email: String!) {
    createUser(name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

/* UPDATE */
export const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $name: String!) {
    updateUser(id: $id, name: $name) {
      id
      name
      email
    }
  }
`;

/* DELETE */
export const REMOVE_USER = gql`
  mutation RemoveUser($id: ID!) {
    removeUser(id: $id){
       id
      name
      email
    }
  }
`;
