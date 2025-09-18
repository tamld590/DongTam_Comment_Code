import { Server as HTTPServer } from "http";
import { Server as IOServer } from "socket.io";

let io: IOServer;
// khởi tạo socket
export const initSocket = (server: HTTPServer) => {
  io = new IOServer(server, {
    cors: {
      origin: "http://localhost:3000",  // cho phép kết nối từ client
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("Connected:", socket.id);// in ra id của socket

    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.id);// in ra id của socket khi ngắt kết nối
    });
  });
};
// lấy socket
export const getIO = () => {
  if (!io) throw new Error("Socket.IO chưa được khởi tạo");
  return io;// trả về socket
};
