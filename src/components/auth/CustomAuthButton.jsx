import React from "react";

export default function CustomAuthButton({ text }) {
  return (
    <button
      type="submit"
      className="inline-block rounded-sm h-10 w-full text-center bg-blue-600 px-8 py-3 text-sm font-medium text-white "
    >
      {text}
    </button>
  );
}
