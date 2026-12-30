"use client";

import { useState } from "react";
import { Upload } from "lucide-react";

export default function FileUpload() {
  const [name, setName] = useState("");
  return (
    <label className="w-full bg-[#333333] rounded px-4 py-3 text-white hover:bg-[#444444] flex items-center cursor-pointer focus-within:outline focus-within:outline-2 focus-within:outline-yellow-400">
      <Upload className="w-5 h-5 mr-2 shrink-0" />
      <span className="truncate">{name || "Upload your Resume"}</span>
      <input
        type="file"
        className="sr-only"
        accept=".pdf,.doc,.docx"
        onChange={(e) => setName(e.target.files?.[0]?.name ?? "")}
        onClick={(e) => {
          e.currentTarget.value = "";
          setName("");
        }}
      />
    </label>
  );
}
