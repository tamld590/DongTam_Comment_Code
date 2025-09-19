import { Server as HTTPServer } from "http";
import { Server as IOServer } from "socket.io";

let io: IOServer;
//Khởi tạo socket
export const initSocket = (server: HTTPServer) => {
  io = new IOServer(server, {
    cors: {
      origin: "http://localhost:3000",//cho phép truy cập từ frontend
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("Connected:", socket.id); //Khi có client kết nối

    socket.on("disconnect", () => {
      console.log("Disconnected:", socket.id);//Khi client ngắt kết nối
    });
  });
};

//Lấy instance của socket
export const getIO = () => {
  if (!io) throw new Error("Socket.IO chưa được khởi tạo");//Nếu chưa khởi tạo socket
  return io;
};
