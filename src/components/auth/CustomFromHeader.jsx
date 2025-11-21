import React from "react";

export default function CustomFromHeader({head, body}) {
  return (
    <>
      <h1 className="text-3xl font-semibold text-gray-900 mb-2">
        {head} 
      </h1>
      <p className="text-gray-500 text-sm mb-8">
        {body}
      </p>
    </>
  );
}
