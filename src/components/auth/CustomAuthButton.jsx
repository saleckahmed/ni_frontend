import React from "react";

export default function CustomAuthButton({ text }) {
  return (
    <button
      type="submit"
      className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition duration-200 ease-in-out"
    >
      {text}
    </button>
  );
}
