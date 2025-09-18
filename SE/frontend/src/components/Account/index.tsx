"use client";
import React, { useState } from "react";
import OCRContainer from "../Shared/OCRContainer";
import FormAccount, { AccountInfoFormData } from "./FormAccount";
import useUserInfo from "@/hooks/useUserInfo";
import { toast } from "sonner";
import { uploadFileService } from "@/services/upload.service";
import { UserService } from "@/services/user.service";

const Account = () => {
  const [editMode, setEditMode] = useState<boolean>(false);
  const { user, loading, fetch } = useUserInfo();
  const handleOpenEditMode = () => {
    setEditMode(true);
  };

  const handleCloseEditMode = () => {
    setEditMode(false);
  };

  const handleSubmit = async (value: AccountInfoFormData) => {
    try {
      let avatarUrl;
      if (value.avatar) {
        const response = await uploadFileService(value.avatar);
        avatarUrl = response.imageUrls[0];
      }
      const data = await UserService.updateUser({
        userId: user?._id,
        avatar: avatarUrl,
        name: value.name,
        password: value.password,
      });
      console.log(data);
      fetch();
      toast.success("Update Successfully");
    } catch (err) {
      console.log(err);
      toast.error("Update Failed");
    } finally {
      handleCloseEditMode();
    }
  };

  return (
    <OCRContainer>
      <div className="w-full h-full flex flex-col space-y-6 pb-12">
        <h1 className="text-2xl font-semibold text-blue-700">Account</h1>
        <FormAccount
          loading={loading}
          initData={user}
          onSubmit={handleSubmit}
          disabled={!editMode}
          handleOpenEditMode={handleOpenEditMode}
          handleCloseEditMode={handleCloseEditMode}
        />
      </div>
    </OCRContainer>
  );
};

export default Account;
