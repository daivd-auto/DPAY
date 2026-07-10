/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // 静态导出：生成纯 HTML/JS，部署到 Nginx，无需 Node 运行时
  output: 'export',
  images: {
    unoptimized: true,
  },
  // 生产环境 API 与前端同域，走相对路径 /api（由 Nginx 转发给 Flask）
  // 开发环境通过 .env.local 指向 http://localhost:5000
};

module.exports = nextConfig;
