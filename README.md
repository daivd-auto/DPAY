# 飞道充值平台 - 前端应用

## 项目简介

飞道充值平台的现代化前端应用，使用 Next.js 14 + React 18 + Tailwind CSS 开发。

## 技术栈

- **框架**：Next.js 14
- **UI 库**：React 18
- **样式**：Tailwind CSS
- **语言**：TypeScript
- **HTTP 客户端**：Axios
- **部署**：Vercel

## 项目结构

```
src/
├── app/                    # Next.js 应用目录
│   ├── layout.tsx         # 全局布局
│   ├── page.tsx           # 首页（充值页面）
│   ├── payment/
│   │   └── page.tsx       # 支付确认页面
│   └── result/
│       └── page.tsx       # 结果展示页面（待实现）
├── components/            # 可复用组件（待完善）
├── services/              # API 调用服务
├── types/                 # TypeScript 类型定义
├── utils/                 # 工具函数
├── globals.css           # 全局样式
```

## 快速开始

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 本地开发

```bash
npm run dev
# 或
yarn dev
```

访问 http://localhost:3000

### 构建生产版本

```bash
npm run build
npm start
```

## 环境配置

创建 `.env.local` 文件：

```env
# 后端 API 地址
NEXT_PUBLIC_API_BASE=http://localhost:5000

# 生产环境
# NEXT_PUBLIC_API_BASE=https://api.feidao.example.com
```

## 功能清单

### 第 1 周（已完成框架）
- [x] Next.js 项目初始化
- [x] Tailwind CSS 配置
- [x] 首页充值表单（运营商、电话、面值）
- [x] 支付确认页面
- [x] API 服务层
- [x] 类型定义和验证函数

### 第 2 周（待开发）
- [ ] 结果展示页面
- [ ] 订单状态实时查询（轮询）
- [ ] 错误处理和重试
- [ ] UI 优化和响应式设计
- [ ] 部署到 Vercel
- [ ] 集成测试

## 业务流程

```
用户输入 → 选择运营商 → 输入电话号码 → 选择充值面值
    ↓
创建订单（后端）
    ↓
确认订单信息
    ↓
跳转到支付网关（FucentGateway）
    ↓
支付成功 → 后端调用上游充值
    ↓
显示充值结果（实时轮询查询状态）
```

## API 端点

- `POST /api/recharge/create` - 创建充值订单
- `POST /api/payment/create` - 获取支付链接
- `GET /api/recharge/status/:orderNo` - 查询订单状态
- `GET /api/recharge/plans` - 获取充值套餐

## 部署

### 部署到 Vercel

```bash
# 连接 GitHub 仓库
vercel link

# 部署
vercel deploy

# 生产部署
vercel deploy --prod
```

环境变量配置在 Vercel 面板：Settings → Environment Variables

## 浏览器支持

- Chrome (最新)
- Firefox (最新)
- Safari (最新)
- Edge (最新)

## 开发指南

### 添加新页面

在 `src/app/` 下创建新的 `page.tsx` 文件

### 添加新组件

在 `src/components/` 下创建 React 组件

### 调用 API

使用 `apiClient` 服务：

```typescript
import { apiClient } from '@/services/api';

// 创建订单
const response = await apiClient.createRechargeOrder(phone, operator, amount);
```

## 故障排除

### API 连接错误

检查 `NEXT_PUBLIC_API_BASE` 环境变量是否正确设置

### 样式不显示

确保 Tailwind CSS 配置正确，运行 `npm run dev` 重新启动

## 许可

内部项目，版权归飞道平台所有

## 联系方式

开发团队：[团队邮箱]
