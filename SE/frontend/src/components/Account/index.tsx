"use client";
import React, { useState } from "react";
import OCRContainer from "../Shared/OCRContainer";
import FormAccount, { AccountInfoFormData } from "./FormAccount";
import useUserInfo from "@/hooks/useUserInfo";
import { toast } from "sonner";
import { uploadFileService } from "@/services/upload.service";
import { UserService } from "@/services/user.service";
//Hiển thị form thông tin tài khoản của người dùng
const Account = () => {
  const [editMode, setEditMode] = useState<boolean>(false);//editMode = true thì mở form edit (password và confirm password), editMode = false thì đóng form edit
  const { user, loading, fetch } = useUserInfo();//Lấy thông tin user
  const handleOpenEditMode = () => {
    setEditMode(true);//Mở form edit
  };

  const handleCloseEditMode = () => {
    setEditMode(false);//Đóng form edit
  };

  const handleSubmit = async (value: AccountInfoFormData) => {
    try {
      let avatarUrl;
      if (value.avatar) {
        const response = await uploadFileService(value.avatar);
        avatarUrl = response.imageUrls[0];
      }//Upload avatar
      const data = await UserService.updateUser({
        userId: user?._id,
        avatar: avatarUrl,
        name: value.name,
        password: value.password,
      });//Cập nhật thông tin user
      console.log(data);
      fetch();//Tải lại thông tin user
      toast.success("Update Successfully");//Thông báo cập nhật thành công
    } catch (err) {
      console.log(err);//In ra lỗi
      toast.error("Update Failed");//Thông báo cập nhật thất bại
    } finally {
      handleCloseEditMode();//Đóng form edit
    }
  };

  return (
    <OCRContainer>{/* Hiển thị trọn bộ cả screen của form thông tin tài khoản */}
      <div className="w-full h-full flex flex-col space-y-6 pb-12">
        <h1 className="text-2xl font-semibold text-blue-700">Account</h1>
        <FormAccount
          loading={loading}
          initData={user}
          onSubmit={handleSubmit}
          disabled={!editMode}
          handleOpenEditMode={handleOpenEditMode}
          handleCloseEditMode={handleCloseEditMode}
        />{/*Hiển thị form thông tin tài khoản*/}
      </div>
    </OCRContainer>
  );
};

export default Account;
