import React, { useState, useEffect } from "react";


export const SupabaseClient = () => {
  const [pets, setPets] = useState([]);

  const getPets = async () => {
    const url =
      import.meta.env.VITE_SUPABASE_URL + "Pets_Table";
    const token = import.meta.env.VITE_TOKEN;

    const response = await fetch(url, {
      method: "GET",
      headers: {
        apikey: token,
      },
    });

    const data = await response.json();

    setPets(data);
  };

  useEffect(() => {
    getPets();
  }, []);

  return (
    <>
      

      {pets.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>{item.breed}</p>
          <img src={item.image_url} alt={item.name} />
        </div>
      ))}
    </>
  );
};