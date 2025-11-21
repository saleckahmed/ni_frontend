import React, { useEffect, useState } from "react";
import CustomAuthButton from "../../components/auth/CustomAuthButton";
import CustomAuthInput from "../../components/auth/CustomAuthInput";
import apiClient from "../../services/apiService";

export default function LoginPage() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const handleLogin = (e) => {
    e.preventDefault();
    try{
const response =  apiClient.post('https://dummyjson.com/auth/login', {
    email: email,
    password: password
})
console.log(response)
    }catch(error){
        console.error(error)
    }
  };
  return (
    <div className="w-full  flex jflex items-center justify-center h-screen  bg-gray-500">
      <form
        onSubmit={handleLogin}
        class="max-w-sm mx-auto space-y-4 px-3 py-4 bg-white"
      >
        <h1 className="text-xl">Login Form</h1>
        <CustomAuthInput
          text={"email"}
          onChange={(e) => setEmail(e.target.value)}
        />
        <CustomAuthInput
          text={"email"}
          onChange={(e) => setPassword(e.target.value)}
        />
        <CustomAuthButton text={"Login"} />
      </form>
    </div>
  );
}
