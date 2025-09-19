import { Request, Response, NextFunction } from "express";
import { Project } from "../models/project.model";
import { Item } from "../models/item.model";
import amqplib from "amqplib";
import { Result } from "../models/result.model";
import { User } from "../models/user.model";
import { Setting } from "../models/setting.model";
//Logic gửi yêu cầu vào queue (Producer của RabbitMQ)
const sendToQueue = async (data: any) => {
  const conn = await amqplib.connect("amqp://localhost");
  const channel = await conn.createChannel();
  await channel.assertQueue("model_queue");
  channel.sendToQueue("model_queue", Buffer.from(JSON.stringify(data)));
};
//Logic xử lý nghiệp vụ rồi phản hồi yêu cầu tạo item
export const createItem = async (
  req: Request,//Yêu cầu từ client
  res: Response,//Phản hồi từ server
  next: NextFunction
) => {
  try {
    const { projectId, fileUrl, imageUrls, name, pages, size } = req.body;//Lấy thông tin từ request
    if (!fileUrl || !projectId || !imageUrls)
      return res.status(400).json({ message: "Missing projectId or fileUrl" });//Thiếu projectId hoặc fileUrl

    const project = await Project.findById(projectId);//Tìm project theo projectId
    if (!project) return res.status(404).json({ message: "Project not found" });//Project không tồn tại

    const user = await User.findById(project.user);//Tìm user theo projectId
    if (!user) return res.status(404).json({ message: "User not found" });//User không tồn tại

    const setting = await Setting.findOne();//Tìm setting
    console.log(setting);//In setting vào console
    const maxStorage = (setting?.maxStorage ?? 5) * 1024 * 1024;//Tính max storage
    if (user.storageUse + size > maxStorage) {
      return res.status(413).json({ 
        message: "Cannot upload new items because it exceeds maximum storage",
      });
    }
    const item = new Item({
      project: project._id,//ID của project
      fileName: name,
      file: fileUrl,
      fileImage: imageUrls,
      status: "pending",
      size: size,
      result: [],
      userId: user._id,
      modelResponseRaw: null,
      pages: pages,
    });//Tạo item

    project.totalItems = project.totalItems + 1;//Tăng total items
    project.size = project.size + size;//Tăng size

    user.storageUse = user.storageUse + size;//Tăng storage use

    await user.save();//Lưu user
    await item.save();//Lưu item
    await project.save();//Lưu project

    await sendToQueue({ itemId: item._id, fileUrl, pages: pages });//Gửi yêu cầu vào queue

    return res.status(201).json({ message: "Item created", item });//Trả về kết quả thông báo item đã tạo
  } catch (error) {
    next(error);
  }
};
//Logic xử lý nghiệp vụ rồi phản hồi yêu cầu lấy danh sách dung lượng item
export const getItemStorage = async (
  req: Request,//Yêu cầu từ client
  res: Response,//Phản hồi từ server
  next: NextFunction
) => {
  try {
    const userId = (req as any).user.id;//Lấy id của user
    const { sort, type } = req.query;//Lấy sort và type từ query

    let sortOrder: 1 | -1 = -1;
    if (sort === "asc") {
      sortOrder = 1;
    }//Sắp xếp theo tăng dần

    let items = await Item.find({ userId }).sort({
      size: sortOrder,
    });//Tìm item theo userId và sắp xếp theo size

    if (!items || items.length === 0) {
      return res.status(404).json({ message: "No items found" });
    }//Kiểm tra có item không

    if (type === "pdf") {
      items = items.filter((item) => {
        const ext = item.fileName.split(".").pop()?.toLowerCase();
        return ext === type;
      });//Lọc item theo type pdf
    } else if (type !== "pdf" && type !== "all") {
      items = items.filter((item) => {
        const ext = item.fileName.split(".").pop()?.toLowerCase();
        return ext !== "pdf";
      });//Lọc item theo type khác pdf
    }//Lọc item theo type
    res.json({
      success: true,
      count: items.length,
      data: items,
    });//Trả về kết quả
  } catch (error) {
    console.error("getItemStorage error:", error);//In lỗi vào console
    res.status(500).json({ message: "Internal Server Error" });//Trả về lỗi server internal error
  }
};

export const getItemById = async (
  req: Request,//Yêu cầu từ client
  res: Response,//Phản hồi từ server
  next: NextFunction
) => {
  try {
    const id = req.params.id;//Lấy id từ params
    const item = await Item.findOne({ _id: id });//Tìm item theo id
    if (!item) return res.status(404).json({ message: "Not found" });//Item không tồn tại
    res.json(item);
  } catch {
    res.status(500).json({ message: "Server Internal Error" });//Trả về lỗi server internal error
  }
};

export const getResultByItemId = async (
  req: Request,//Yêu cầu từ client
  res: Response,//Phản hồi từ server
  next: NextFunction
) => {
  try {
    const id = req.params.id;//Lấy id từ params
    const page = req.query.page;//Lấy page từ query
    const item = await Result.find({ item: id, page: page });//Tìm result theo item và page

    if (!item) return res.status(404).json({ message: "Not found" });//Result không tồn tại
    res.json(item);
  } catch {
    res.status(500).json({ message: "Server Internal Error" });//Trả về lỗi server internal error
  }
};

export const deleteItem = async (
  req: Request,//Yêu cầu từ client
  res: Response,//Phản hồi từ server
  next: NextFunction
) => {
  try {
    const { id } = req.params;//Lấy id từ params

    const item = await Item.findById(id);//Tìm item theo id
    if (!item) return res.status(404).json({ message: "Item not found" });//Item không tồn tại

    const project = await Project.findById(item.project);//Tìm project theo id
    if (!project) return res.status(404).json({ message: "Project not found" });//Project không tồn tại

    const user = await User.findById(project.user);//Tìm user theo id
    if (!user) return res.status(404).json({ message: "User not found" });//User không tồn tại

    user.storageUse = user.storageUse - item.size;//Giảm storage use

    project.size = project.size - item.size;//Giảm size
    project.totalItems--;//Giảm total items

    if (item.isDelete === true) {
      await item.deleteOne();//Xoá item
    } else {
      item.isDelete = true;//Cập nhật isDelete
      item.deleteDate = new Date();//Cập nhật deleteDate
      item.save();//Lưu item
    }

    await user.save();//Lưu user
    await project.save();//Lưu project

    // TODO: Xoá file trên GCS nếu cần
    return res.status(200).json({ message: "Item deleted" });
  } catch (error) {
    next(error);
  }
};
//Logic xử lý nghiệp vụ rồi phản hồi yêu cầu khôi phục item đã xoá
export const restoreDeleteItem = async (
  req: Request,//Yêu cầu từ client
  res: Response,//Phản hồi từ server
  next: NextFunction
) => {
  try {
    const { id } = req.params;//Lấy id từ parameters

    const item = await Item.findById(id);//Tìm item theo id
    if (item?.isDelete === true) {
      item.isDelete = false;//Cập nhật isDelete
      await item.save();//Lưu item
      return res.status(200).json({ message: "Item store succesfully" });//Trả về kết quả
    }
    return res.status(200).json({ message: "Item deleted" });//Trả về kết quả
  } catch (error) {
    next(error);
  }
};
