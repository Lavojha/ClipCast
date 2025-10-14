import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const ViewPaste = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);
  const paste = allPastes.find((p) => p._id === id);

  if (!paste) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Paste not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex justify-center bg-gray-50 dark:bg-gray-900 py-10 px-4">
  <div className="w-full max-w-3xl bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-2xl shadow-lg p-6">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {paste.title}
          </h1>
          <p className="text-sm text-gray-500">
            Created on{" "}
            {new Date(paste.createdAt).toLocaleString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        {/* Content */}
        <div>
          <textarea
            value={paste.content}
            disabled
            className="border border-gray-300 rounded-xl p-4 w-full h-80 text-gray-700 bg-gray-50 resize-none focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
