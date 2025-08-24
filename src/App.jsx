import { useEffect, useState } from "react";
import "./App.css";
import UserCard from "./Component/UserCard/UserCard";
import { fetchUser } from "./Api/userApi";
import { url } from "./Api/userApi";

function App() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  

  const deleteData = async (id) => {
    const response = await fetch(`${url}/${id}`, {
      method: "delete",
    });
    console.log("respo",id);
    
    setData((prev) => prev.filter((data) => data.id !== id));
    console.log("data",data)
  };

  const createUser = async (userData) => {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    const newResponse = await response.json();

    setData((prev) => [...prev, newResponse]);
  };

  useEffect(() => {
    const getDate = async () => {
      const res = await fetchUser();
      setData(res);
    };
    getDate();
  },[] );

  return (
    <>
      <div>
        <label>create user</label>
        <br />
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button onClick={() => createUser({ name })}>create</button>
      </div>
      <div className="d-flex">
        {data.map((data) => (
          <UserCard data={data} del={deleteData} key={data.id} />
        ))}
      </div>
    </>
  );
}

export default App;
