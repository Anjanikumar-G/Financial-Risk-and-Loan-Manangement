"use client";

import React, { useState } from "react";

export function LoginFields() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [panCard, setPanCard] = useState("");

  const handlePanChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPanCard(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10));
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="username" className="block text-sm font-semibold text-[#060606]">
          Username
        </label>
        <input
          id="username"
          name="username"
          type="text"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter your username"
          className="mt-1 w-full rounded-lg border border-[#565150]/25 bg-white px-3.5 py-2.5 text-[#060606] focus:border-[#3EC5B9] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-semibold text-[#060606]">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="mt-1 w-full rounded-lg border border-[#565150]/25 bg-white px-3.5 py-2.5 text-[#060606] focus:border-[#3EC5B9] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="panCard" className="block text-sm font-semibold text-[#060606]">
          PAN Card
        </label>
        <input
          id="panCard"
          name="panCard"
          type="text"
          required
          pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
          title="Enter a valid 10-character PAN (e.g., ABCDE1234F)"
          value={panCard}
          onChange={handlePanChange}
          placeholder="ABCDE1234F"
          className="mt-1 w-full rounded-lg border border-[#565150]/25 bg-white px-3.5 py-2.5 uppercase text-[#060606] focus:border-[#3EC5B9] focus:outline-none"
        />
      </div>
    </div>
  );
}