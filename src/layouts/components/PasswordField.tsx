"use client";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";

const PasswordField = ({
  label,
  placeholder,
  name,
}: {
  label: string;
  placeholder: string;
  name: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div>
      <label htmlFor={name} className="form-label">
        {label}
      </label>

      <div className="relative">
        <input
          type={isOpen ? "text" : "password"}
          className="form-input bg-lighter"
          placeholder={placeholder}
          name={name}
          id={name}
          required
        />
        <span
          className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <FaEyeSlash className="text-xl text-zinc-400" />
          ) : (
            <FaEye className="text-xl text-zinc-400" />
          )}
        </span>
      </div>
    </div>
  );
};

export default PasswordField;
