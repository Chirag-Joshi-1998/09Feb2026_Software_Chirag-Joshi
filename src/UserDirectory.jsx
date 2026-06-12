import React from 'react'
import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";


export default function UserDirectory() {

       const GET_POKEMON_NAMES = gql`
    query {
      pokemons(first: 5) {
        id
        name
        image
      }
    }
  `
      const { loading, error, data } = useQuery(GET_POKEMON_NAMES);
      if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error fetching users!</p>;

  return (
    <div>
      <h2>User Directory</h2>
      <ul>
        {data.pokemons.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> 
          </li>
        ))}
      </ul>
    </div>
  );
}






