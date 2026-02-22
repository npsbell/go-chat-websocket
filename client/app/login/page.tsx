"use client";

import React, { useContext, useEffect, useState } from "react";
import { API_URL } from "@/constants/page";
import { useRouter } from "next/navigation";
import { AuthContext, UserInfo } from "@/modules/auth_provider";

const index = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { authenticated } = useContext(AuthContext)

  const router = useRouter();

  useEffect(() => {
    if (authenticated) {
      router.push('/')
      return
    }
  }, [authenticated])

  const submitHandler = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const user: UserInfo = {
          username: data.username,
          id: data.id,
        };

        localStorage.setItem("user_info", JSON.stringify(user));
        return router.push("/");
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-w-full min-h-screen">
      <form action="" className="flex flex-col md:w-1/5">
        <div className="text-3xl font-bold text-center">
          <span className="text-blue">welcome!</span>
        </div>
        <input
          type="text"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 mt-8 rounded-md border-2 border-gray-300 focus:outline-none focus:border-blue"
        />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-3 mt-8 rounded-md border-2 border-gray-300 focus:outline-none focus:border-blue"
        />
        <button
          type="submit"
          onClick={submitHandler}
          className="p-3 mt-6 rounded-md bg-blue font-bold text-white"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default index;
