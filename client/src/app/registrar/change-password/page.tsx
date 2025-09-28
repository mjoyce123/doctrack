"use client";

import { TextField, IconButton, InputAdornment } from "@mui/material";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import React, { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import Link from "next/link";
import { useChangePasswordMutation, useGetMeQuery } from "@/state/api";


const ChangePassword = () => {

  const { data: userLoggedIn } = useGetMeQuery();

  const [currPassword, setCurrPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurr, setShowCurr] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userLoggedIn?.user.sub) {
      toast.error("Cannot change password: User ID not found.");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    try {
      const result = await changePassword({
        id: userLoggedIn?.user.sub,
        currPassword,
        newPassword,
      }).unwrap();

      toast.success(result.message);
      setCurrPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: unknown) {
      if (err && typeof err === "object" && "data" in err) {
        toast.error((err as { data?: { message?: string } }).data?.message || "Failed to change password");
      } else {
        toast.error("Failed to change password");
      }
    }
  };


  return (
    <div className="w-full p-5">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="w-full h-[75vh] bg-white rounded-md p-3">
        <div className="flex gap-x-2 items-center">
          <Link href="/registrar">
            <button className="p-2 hover:bg-blue-200 hover:rounded-full">
              <ArrowLeft size={20} />
            </button>
          </Link>
          <p className="text-xl font-semibold">Change Password</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col">
            {/* OLD PASSWORD */}
            <div className="flex items-center gap-x-3 mb-4">
              <label className="block text-md font-medium text-gray-700 mb-1">
                Old Password:
              </label>
              <TextField
                name="currPassword"
                value={currPassword}
                onChange={(e) => setCurrPassword(e.target.value)}
                className="bg-white"
                placeholder="Enter your old password"
                type={showCurr ? "text" : "password"}
                size="small"
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowCurr((prev) => !prev)}>
                        {showCurr ? <EyeOff size={18} /> : <Eye size={18} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            {/* NEW PASSWORD */}
            <div className="flex items-center gap-x-3 mb-4">
              <label className="block text-md font-medium text-gray-700 mb-1">
                New Password:
              </label>
              <TextField
                name="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="bg-white"
                placeholder="Enter your new password"
                type={showNew ? "text" : "password"}
                size="small"
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowNew((prev) => !prev)}>
                        {showNew ? <EyeOff size={18} /> : <Eye size={18} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>

            {/* CONFIRM NEW PASSWORD */}
            <div className="flex items-center gap-x-3 mb-4">
              <label className="block text-md font-medium text-gray-700 mb-1">
                Confirm New Password:
              </label>
              <TextField
                name="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-white"
                placeholder="Confirm your new password"
                type={showConfirm ? "text" : "password"}
                size="small"
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowConfirm((prev) => !prev)}
                      >
                        {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            </div>
          </div>

          <button
            disabled={isLoading}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            {isLoading ? "Saving..." : "SAVE CHANGES"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
