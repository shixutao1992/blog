import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // 关闭 type-aware rules — Next 16 的 .d.ts 在中文路径 + Windows 环境下
  // 会触发大量 node_modules 内的虚假报错。真正的类型检查交给 tsc --noEmit
  // 或 IDE。运行时 / 编译时错误由 Next build 捕获。
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "node_modules/**",
    "**/*.d.ts",
  ]),
]);

export default eslintConfig;
