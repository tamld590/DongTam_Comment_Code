// eslint.config.mjs giúp kiểm tra và báo lỗi mã nguồn JavaScript/TypeScript
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);//
const __dirname = dirname(__filename);//

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),//
];

export default eslintConfig;
