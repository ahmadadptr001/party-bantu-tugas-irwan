"use client";
import React from "react";

export default function AuthFormInput({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  children,
}) {
  return (
    <div className="flex flex-col">
      {label && <label htmlFor={id} className="text-sm font-medium text-gray-700">{label}</label>}
      <div className="relative mt-1">
        <input
          id={id}
          name={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-black focus:outline-none"
        />
        {children}
      </div>
    </div>
  );
}
