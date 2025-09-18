import { Request, Response, NextFunction } from "express";
import { Project } from "../models/project.model";
import { Item } from "../models/item.model";
import amqplib from "amqplib";
import { Result } from "../models/result.model";
import { User } from "../models/user.model";
import { Setting } from "../models/setting.model";
// gửi thông tin item vào queue để xử lý (rabbitmq). Đây là 1 producer gửi dữ liệu dưới dạng JSON
const sendToQueue = async (data: any) => {
  const conn = await amqplib.connect("amqp://localhost"); // kết nối đến rabbitmq
  const channel = await conn.createChannel();
  await channel.assertQueue("model_queue"); // assert queue
  channel.sendToQueue("model_queue", Buffer.from(JSON.stringify(data)));
};
// Tạo 1 item trong collection Item và gửi thông tin item vào queue để xử lý (rabbitmq)
export const createItem = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { projectId, fileUrl, imageUrls, name, pages, size } = req.body;// lấy thông tin từ request
    if (!fileUrl || !projectId || !imageUrls)
      return res.status(400).json({ message: "Missing projectId or fileUrl" });// trả về lỗi

    const project = await Project.findById(projectId);// tìm kiếm project theo id
    if (!project) return res.status(404).json({ message: "Project not found" });// trả về lỗi

    const user = await User.findById(project.user);// tìm kiếm project theo id của người dùng
    if (!user) return res.status(404).json({ message: "User not found" });// trả về lỗi

    const setting = await Setting.findOne();// cài đặt max storage
    console.log(setting);
    const maxStorage = (setting?.maxStorage ?? 5) * 1024 * 1024; // max storage
    if (user.storageUse + size > maxStorage) {
      return res.status(413).json({
        message: "Cannot upload new items because it exceeds maximum storage",
      });
    }
    const item = new Item({
      project: project._id,// id project
      fileName: name,// tên file
      file: fileUrl,// url file
      fileImage: imageUrls,// url ảnh
      status: "pending",// trạng thái
      size: size,// kích thước
      result: [],// kết quả
      modelResponseRaw: null,// kết quả raw
      pages: pages,
    });

    project.totalItems = project.totalItems + 1; // tổng số item
    project.size = project.size + size; // tổng kích thước item

    user.storageUse = user.storageUse + size; // tổng kích thước item lưu trữ đã sử dụng

    await user.save();// lưu lại thông tin người dùng
    await item.save();// lưu lại thông tin item
    await project.save();// lưu lại thông tin project

    await sendToQueue({ itemId: item._id, fileUrl, pages: pages });// gửi thông tin item vào queue để xử lý (rabbitmq)

    return res.status(201).json({ message: "Item created", item });// trả về thông tin item đã được tạo
  } catch (error) {
    next(error);
  }
};
// Lấy thông tin item theo id
export const getItemById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;// lấy id item
    const item = await Item.findOne({ _id: id });// tìm kiếm item theo id
    if (!item) return res.status(404).json({ message: "Not found" });// trả về lỗi
    res.json(item);// trả về item
  } catch {
    res.status(500).json({ message: "Server Internal Error" });// trả về lỗi
  }
};
// Lấy thông tin result theo item id
export const getResultByItemId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = req.params.id;// lấy id item
    const page = req.query.page;// lấy page
    const item = await Result.find({ item: id, page: page });// tìm kiếm result theo item id và page
    
    if (!item) return res.status(404).json({ message: "Not found" });// trả về lỗi
    res.json(item);// trả về result
  } catch {
    res.status(500).json({ message: "Server Internal Error" });// trả về lỗi
  }
};

// Xóa item
export const deleteItem = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;// lấy id item

    const item = await Item.findById(id);// tìm kiếm item theo id
    if (!item) return res.status(404).json({ message: "Item not found" });// trả về lỗi

    const project = await Project.findById(item.project);// tìm kiếm project theo id
    if (!project) return res.status(404).json({ message: "Project not found" });// trả về lỗi

    const user = await User.findById(project.user);// tìm kiếm user theo id
    if (!user) return res.status(404).json({ message: "User not found" });// trả về lỗi

    user.storageUse = user.storageUse - item.size;// trừ kích thước item lưu trữ đã bị xóa, cho ra kích thước item còn lại mà người dùng lưu trữ

    project.size = project.size - item.size;// trừ kích thước item lưu trữ đã bị xóa, cho ra kích thước item còn lại mà project dự trữ được
    project.totalItems--;// trừ số lượng item còn lại

    await user.save();// lưu lại thông tin người dùng
    await project.save();// lưu lại thông tin project
    await item.deleteOne();// Bắt đầu xóa item

    // TODO: Xoá file trên GCS nếu cần
    return res.status(200).json({ message: "Item deleted" });// trả về thông tin item đã được xóa
  } catch (error) {
    next(error);
  }
};
