"use client";
import OCRContainer from "@/components/Shared/OCRContainer";
import React from "react";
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
  SelectTrigger
} from "@/components/ui/select";
import OCRTable from "@/components/Shared/OCRTable";
import { ITableHeader } from "@/types";
import OCRHeaderCellTable from "@/components/Shared/OCRHeaderCellTable";
import { IUserTopInfo } from "@/types/user";
import Link from "next/link";

const AdminDashboard = () => {
  const data: IStatisticData[] = [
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
      value: "1,245",
    },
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
      value: "19,980",
    },
    {
      icon: (
        <Image
          src={"/icons/icon-storage.svg"}
          height={20}
          width={20}
          alt="icon-project"
        />
      ),
      label: "Total storage",
      value: "15,668 GB",
    },
  ];

  // Dữ liệu cho BarChart
  const barData = [
    { day: "12 Aug", accounts: 80, projects: 10 },
    { day: "13 Aug", accounts: 50, projects: 25 },
    { day: "14 Aug", accounts: 40, projects: 35 },
    { day: "15 Aug", accounts: 60, projects: 45 },
    { day: "16 Aug", accounts: 35, projects: 20 },
    { day: "17 Aug", accounts: 20, projects: 15 },
    { day: "18 Aug", accounts: 70, projects: 50 },
  ];

  // Dữ liệu cho DonutChart
  const donutData = [
    { name: "Success", value: 400 },
    { name: "Pending", value: 200 },
    { name: "Fail", value: 100 },
  ];

  const dataTopUsers: IUserTopInfo[] = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice.johnson@example.com",
      storage: 2500,
      projects: 12,
      items: 120,
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob.smith@example.com",
      storage: 2200,
      projects: 10,
      items: 98,
    },
    {
      id: 3,
      name: "Charlie Lee",
      email: "charlie.lee@example.com",
      storage: 2000,
      projects: 8,
      items: 85,
    },
    {
      id: 4,
      name: "Diana Prince",
      email: "diana.prince@example.com",
      storage: 1900,
      projects: 7,
      items: 80,
    },
    {
      id: 5,
      name: "Ethan Brown",
      email: "ethan.brown@example.com",
      storage: 1800,
      projects: 6,
      items: 75,
    },
  ];

  const COLORS = ["#22c55e", "#eab308", "#ef4444"];

  const getRows = () => {
    const headers: ITableHeader<IUserTopInfo>[] = [
      {
        label: "#",
        renderRow: (data) => (
          <div className="text-sm max-w-[200px] w-fit p-2 flex items-center gap-4 text-start font-medium text-neutral-950">
            <span className="truncate block w-full">{data.id}</span>
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Name",
        renderRow: (data) => (
          <div className="text-sm p-2 flex flex-1 items-center gap-4 text-start text-neutral-600">
            {data.name}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Email",
        renderRow: (data) => (
          <div className="text-sm p-2 flex flex-1 items-center gap-4 text-start text-neutral-600">
            {data.email}
          </div>
        ),
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
      {
        label: "Storage",
        renderRow: (data) => {
          const max = 3000;
          const value = data.storage;
          const percent = Math.min((value / max) * 100, 100);

          return (
            <div className="text-sm p-2 flex flex-1 items-center gap-4 text-start text-neutral-600">
              <div className="flex items-center gap-2 w-full">
                {/* progress bar */}
                <div className="relative w-20 h-2 bg-neutral-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                {/* hiển thị số GB */}
                <span className="whitespace-nowrap">
                  {Math.round(percent)} %
                </span>
              </div>
            </div>
          );
        },
        renderHeader: (label) => <OCRHeaderCellTable label={label} />,
      },
    ];
    return headers;
  };

  return (
    <OCRContainer className="bg-gray-50 overflow-y-scroll ">
      <div className="w-full h-full flex flex-col space-y-6 pb-12">
        <h1 className="text-2xl font-semibold text-blue-700">Dashboard</h1>
        <Statistic data={data} />

        {/* Bar Chart */}
        <div className="w-full h-[500px] min-h-[500px] bg-white rounded-2xl shadow p-4">
          <div className="flex justify-between">
            <h2 className="text-lg font-semibold mb-8">Accounts & Projects</h2>
            <Select defaultValue="7days">
              <SelectTrigger className="w-[100px] text-gray-500 border h-[40px] py-0 rounded-lg">
                <SelectValue placeholder="7 days" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="7days">7 days</SelectItem>
                  <SelectItem value="10days">10 days</SelectItem>
                  <SelectItem value="14days">14 days</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={barData}>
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
                        key={`item-${index}`}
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
        </div>

        {/* Flex chia 2 div */}
        <div className="flex gap-4 pb-6">
          {/* Donut Chart */}
          <div className="w-1/2 h-[370px] bg-white rounded-2xl shadow p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold mb-2">Project Status</h2>

              <Select defaultValue="monthy">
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
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={130}
                  paddingAngle={5}
                  dataKey="value"
                  cornerRadius={8}
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}

                  {/* Label ở giữa */}
                  <Label
                    value={`Total: ${donutData.reduce(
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
                <Legend
                  layout="vertical"
                  align="left"
                  verticalAlign="middle"
                  content={({ payload }) => (
                    <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                      {payload?.map((entry, index) => {
                        const total = donutData.reduce(
                          (sum, item) => sum + item.value,
                          0
                        );

                        // Tìm data gốc theo name
                        const dataItem = donutData.find(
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
          </div>

          {/* Div trống để xử lý sau */}
          <div className="w-1/2 h-[370px] bg-white rounded-2xl shadow p-4 ">
            <div className="flex justify-between mb-4">
              <h2 className="text-lg font-semibold ">Top user storage</h2>
              <Link
                href={"/admin/account"}
                className="text-blue-500 font-medium text-sm"
              >
                See all
              </Link>
            </div>
            <div className="">
              <OCRTable
                className="border-none "
                headers={getRows()}
                data={dataTopUsers}
                isHideBorder={true}
                classNameHeader="bg-gray-100 rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </OCRContainer>
  );
};

export default AdminDashboard;
