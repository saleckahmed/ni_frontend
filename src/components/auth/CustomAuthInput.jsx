import React from "react";

export default function CustomAuthInput({ text, onChange, type }) {
  return (
    <label for="Email">
      <span class="text-sm font-medium text-gray-700"> {text} </span>

      <input
        onChange={onChange}
        type={type}
        class="my-5 w-full h-10 shadow-xl  rounded border-gray-300 sm:text-sm"
      />
    </label>
  );
}
