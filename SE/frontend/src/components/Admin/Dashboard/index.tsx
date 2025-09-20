"use client";
import OCRContainer from "@/components/Shared/OCRContainer";
import React, { useState } from "react";
import Statistic, { IStatisticData } from "./Statistic";
import Image from "next/image";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
  Label,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectValue,
  SelectTrigger,
} from "@/components/ui/select";
import OCRTable from "@/components/Shared/OCRTable";
import { ITableHeader } from "@/types";
import OCRHeaderCellTable from "@/components/Shared/OCRHeaderCellTable";
import { IUserTopInfo } from "@/types/user";
import Link from "next/link";
import useStatistic from "@/hooks/admin/useStatistic";
import { formatSizeStorage } from "@/utils/utils";
import useAccountAndProject from "@/hooks/admin/useAccountAndProjects";
import useProjectStatus from "@/hooks/admin/useProjectStatus";
import { BounceLoader } from "react-spinners";
import useAccountTopStorage, {
  ITopUserStorageClient,
} from "@/hooks/admin/useAccountTopStorage";
//Hiển thị trang thống kê của admin, bao gồm các thông tin thống kê và các biểu đồ
const AdminDashboard = () => {
  const [getDays, setGetDays] = useState<string>("7");//Lấy số ngày để hiển thị thông tin
  const [range, setRange] = useState<string>("weekly");//Lấy khoảng thời gian để hiển thị thông tin

  const { dataProject, loading: loadingAccountAndProject } =
    useAccountAndProject(getDays);//Lấy thông tin user và project
  const { statistic, loading: loadingStatistic } = useStatistic();//Lấy thông tin thống kê
  const { projectStatus, loading: loadingProjectStatus } =
    useProjectStatus(range);//Lấy thông tin trạng thái project
  const { accountTopStorage, loading: loadingAccountTopStorage } =
    useAccountTopStorage();//Lấy thông tin top storage
  const mappedData = () => {
    const data: IStatisticData[] = [//Lấy thông tin thống kê ở bên trên bảng thống kê biểu đồ cột
      {
        icon: (
          <Image
            src={"/icons/icon-user.svg"}
            height={20}
            width={20}
            alt="icon-project"
          />
        ),
        label: "Total users",
        value: statistic.totalUsers,
      },//Hiển thị thông tin tổng số user sử dụng hệ thống
      {
        icon: (
          <Image
            src={"/icons/icon-project.svg"}
            height={20}
            width={20}
            alt="icon-project"
          />
        ),
        label: "Total projects",
        value: statistic.totalProjects,
      },//Hiển thị thông tin tổng số project được tạo ra
      {
        icon: (
          <Image
            src={"/icons/icon-storage.svg"}
            height={20}
            width={20}
            alt="icon-project"
          />
        ),
        label: "Total storage used",
        value: formatSizeStorage(statistic.totalStorage),
      },//Hiển thị thông tin tổng dung lượng storage đã sử dụng
    ];
    return data;
  };

  const COLORS = ["#22c55e", "#eab308", "#ef4444"];

  const getRows = () => {//Hiển thị bảng danh sách thông tin top storage
    const headers: ITableHeader<ITopUserStorageClient>[] = [
      {
        label: "#",
        renderRow: (data) => (
          <div className="text-sm max-w-[200px] w-fit p-2 flex items-center gap-4 text-start font-medium text-neutral-950">
            <span className="truncate block w-full">{data.id}</span>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },//Hiển thị thông tin số thứ tự
      {
        label: "Name",
        renderRow: (data) => (
          <div className="text-sm p-2 flex flex-1 items-center gap-4 text-start text-neutral-600">
            {data.name}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },//Hiển thị thông tin tên user
      {
        label: "Email",
        renderRow: (data) => (
          <div className="text-sm p-2 flex flex-1 items-center gap-4 text-start text-neutral-600">
            {data.email}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },//Hiển thị thông tin email user
      {
        label: "Storage",
        renderRow: (data) => (
          <div className="text-nowrap">
            {" "}
            <p className="text-xl inline-block">{formatSizeStorage(data.storageUse)}</p>{"/"}
            <p className="text-xs inline-block">2GB</p>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },//Hiển thị thông tin dung lượng storage mà người dùng đã sử dụng
    ];
    return headers;
  };

  return (//Hiển thị toàn bộ trang thống kê
    <OCRContainer className="bg-gray-50 overflow-y-scroll ">
      <div className="w-full h-full flex flex-col space-y-6 pb-12">
        <h1 className="text-2xl font-semibold text-blue-700">Dashboard</h1>
        <Statistic data={mappedData()} loading={loadingStatistic} />{/*Lấy thông tin thống kê ở bên trên bảng thống kê biểu đồ cột*/}

        {/* Bar Chart */}
        <div className="w-full h-[500px] min-h-[500px] bg-white rounded-2xl shadow p-4">
          <div className="flex justify-between">
            <h2 className="text-lg font-semibold mb-8">Accounts & Projects</h2>
            <Select onValueChange={setGetDays} defaultValue="7"> {/*Lấy số ngày để hiển thị thông tin*/}
              <SelectTrigger className="w-[100px] text-gray-500 border h-[40px] py-0 rounded-lg">
                <SelectValue placeholder="7 days" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="7">7 days</SelectItem>
                  <SelectItem value="10">10 days</SelectItem>
                  <SelectItem value="14">14 days</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
          {loadingAccountAndProject ? (
            <div className="w-full h-full flex items-center justify-center">
              <BounceLoader />
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={dataProject}>{/*Hiển thị biểu đồ cột*/}
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip cursor={false} />
                <Legend
                  layout="horizontal"
                  verticalAlign="top"
                  align="center"
                  content={({ payload }) => (
                    <ul className="flex justify-center gap-4">
                      {payload?.map((entry, index) => (
                        <li
                          key={`item-${index}`}/*Hiển thị legend của biểu đồ cột*/
                          className="flex items-center gap-2"
                        >
                          <span
                            style={{
                              display: "inline-block",
                              width: 16,
                              height: 16,
                              borderRadius: "50%", // làm tròn
                              backgroundColor: entry.color,
                            }}
                          />
                          <span className="text-sm">{entry.value}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                />
                <Bar
                  dataKey="accounts"
                  barSize={20}
                  fill="#3b82f6"
                  radius={[3, 3, 0, 0]}
                />
                <Bar
                  dataKey="projects"
                  barSize={20}
                  fill="#f97316"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Flex chia 2 div */}
        <div className="flex gap-4 pb-6">
          {/* Donut Chart */}
          <div className="w-1/2 h-[370px] bg-white rounded-2xl shadow p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold mb-2">Project Status</h2>

              <Select onValueChange={setRange} defaultValue="monthy">
                <SelectTrigger className="w-[100px] text-gray-500 border h-[40px] py-0 rounded-lg">
                  <SelectValue placeholder="Weekly" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthy">Monthly</SelectItem>
                    <SelectItem value="all">All</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
            {loadingProjectStatus ? (
              <div className="w-full h-full flex items-center justify-center">
                <BounceLoader />
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>{/*Hiển thị biểu đồ tròn */}
                  <Pie
                    data={projectStatus}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={130}
                    paddingAngle={5}
                    dataKey="value"
                    cornerRadius={8}
                  >
                    {projectStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}

                    {/* Label ở giữa */}
                    <Label
                      value={`Total: ${projectStatus.reduce(
                        (acc, cur) => acc + cur.value,
                        0
                      )}`}
                      position="center"
                      style={{
                        fontSize: "24px",
                        fontWeight: "bold",
                        fill: "#333",
                      }}
                    />
                  </Pie>
                  <Tooltip />
                  <Legend /*Hiển thị legend của biểu đồ tròn*/
                    layout="vertical"
                    align="left"
                    verticalAlign="middle"
                    content={({ payload }) => (
                      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                        {payload?.map((entry, index) => {
                          const total = projectStatus.reduce(
                            (sum, item) => sum + item.value,
                            0
                          );

                          // Tìm data gốc theo name
                          const dataItem = projectStatus.find(
                            (item) => item.name === entry.value
                          );
                          const value = dataItem ? dataItem.value : 0;

                          const percent =
                            total > 0
                              ? ((value / total) * 100).toFixed(1)
                              : "0.0";

                          return (
                            <li
                              key={`item-${index}`}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: "16px",
                                borderRadius: "8px",
                                padding: "4px 8px",
                                backgroundColor: "rgba(0,0,0,0.05)",
                              }}
                            >
                              <span
                                style={{
                                  display: "inline-block",
                                  width: 12,
                                  height: 12,
                                  borderRadius: "50%",
                                  backgroundColor: entry.color,
                                  marginRight: 8,
                                }}
                              />
                              <span style={{ fontSize: 14, fontWeight: 500 }}>
                                {entry.value} - {percent}%
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Nơi hiển thị bảng danh sách thông tin top storage bên phải dưới màn hình*/}
          <div className="w-1/2 h-[370px] bg-white rounded-2xl shadow p-4 ">
            <div className="flex justify-between mb-4">
              <h2 className="text-lg font-semibold ">Top user storage</h2>
              <Link
                href={"/admin/account"}
                className="text-blue-500 font-medium text-sm"
              >
                See all
              </Link>{/*Hiển thị link sang trang account của admin để xem tất cả thông tin user*/}
            </div>
            {loadingAccountTopStorage ? (
              <div className="w-full h-full flex items-center justify-center">
                <BounceLoader />
              </div>
            ) : (
              <OCRTable
                className="border-none "
                headers={getRows()}
                data={accountTopStorage}
                isHideBorder={true}
                classNameHeader="bg-gray-100 rounded-lg"
              />/*Hiển thị bảng thông tin top storage*/
            )}
          </div>
        </div>
      </div>
    </OCRContainer>
  );
};

export default AdminDashboard;
