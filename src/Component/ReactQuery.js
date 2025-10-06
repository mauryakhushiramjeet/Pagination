import {
  Mutation,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import React, { useState } from "react";
import {
  delteData,
  fetchUseData,
  getUserData,
  postData,
  postUserData,
  updateUserData,
} from "../api/dataApi";
import { data } from "react-router-dom";
const ReactQuery = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editIndex, setEditIndex] = useState("");
  const qc = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ["fetchUser"],
    queryFn: fetchUseData,
  });
  console.log(data);

  const postMutation = useMutation({
    mutationFn: postData,
    onSuccess: () => {
      qc.invalidateQueries(["fetchUser"]);
      setEmail("");
      setName("");
    },
  });
  const updateMutation = useMutation({
    mutationFn: updateUserData,
    onSuccess: () => {
      qc.invalidateQueries(["fetchUser"]);
      setEmail("");
      setName("");
      setEditIndex(null);
    },
  });
  const handlePost = () => {
    if (name.trim() === "" || email.trim() === "") {
      console.log(name, email);
      alert("please fill this form");
      return;
    }
    if (editIndex) {
      updateMutation.mutate({ id:editIndex, name, email });
    } else {
      postMutation.mutate({
        name,
        email,
      });
    }
  };
  const delteMutation = useMutation({
    mutationFn: delteData,
    onSuccess: () => {
      qc.invalidateQueries(["fetchUser"]);
    },
  });
  console.log(postMutation.data);
  const handleDelete = (i) => {
    delteMutation.mutate(i);
  };

  const handleUpdate = (id) => {
    setEditIndex(id);
    const newData = data.find((u) => u.id === id);
    console.log(newData);
    setName(newData.name);
    setEmail(newData.email);
  };
  if (isLoading) return <div>Loading....</div>;
  else
    return (
      <div className="flex flex-col gap-5 items-center justify-center">
        <div>
          <input
            type="text"
            value={name}
            placeholder="name"
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="text"
            value={email}
            placeholder="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <button onClick={handlePost}>submit</button>
        </div>
        {(data || []).map((user, i) => (
          <div key={i} className="flex flex-col bg-gray-500 p-5 rounded-md">
            <p className="text-white">{user.name}</p>
            <p className="text-white">{user.email}</p>
            <div className="flex gap-2 mt-3">
              {" "}
              <button
                className="bg-white px-2"
                onClick={() => handleDelete(user.id)}
              >
                del
              </button>
              <button
                className="bg-white px-2"
                onClick={() => handleUpdate(user.id)}
              >
                edit
              </button>
            </div>
          </div>
        ))}
      </div>
    );
};

export default ReactQuery;
