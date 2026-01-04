# 快速部署指南

## 🚀 5 分钟部署到 Vercel

### 前置要求

- GitHub 账号
- Vercel 账号（可用 GitHub 登录）

### 步骤

1. **创建 GitHub 仓库**

```bash
cd family-budget-calculator
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <你的GitHub仓库URL>
git push -u origin main
```

2. **部署到 Vercel**

访问 [vercel.com/new](https://vercel.com/new)

- 点击 "Import Git Repository"
- 选择刚创建的仓库
- Vercel 自动识别为 Vite 项目
- 点击 "Deploy"

3. **完成**

等待 1-2 分钟，你的应用就上线了！

Vercel 会提供一个 `*.vercel.app` 域名，也可以绑定自定义域名。

---

## 📱 本地开发

### 安装

```bash
npm install
```

### 开发

```bash
npm run dev
```

打开 http://localhost:5173

### 构建

```bash
npm run build
```

### 预览构建结果

```bash
npm run preview
```

---

## 🔧 常见问题

### PWA 无法安装？

1. 确保使用 HTTPS（本地开发 localhost 除外）
2. 检查浏览器是否支持 PWA
3. 清除浏览器缓存后重试

### 数据丢失了？

1. 检查浏览器是否清除了 localStorage
2. 定期使用"数据管理"页面导出备份
3. 可以从 JSON 备份重新导入

### 计算结果不对？

1. 检查"当前月份"设置是否正确
2. 确认月付型支出和年付型支出分类正确
3. 查看一次性支出的月份设置

---

## 🎯 使用技巧

### 最佳实践

1. **月初更新**
   - 每月 1 号更新"当前月份"
   - 核对月收入是否有变化

2. **定期备份**
   - 每月导出一次 JSON 数据
   - 保存到云盘或其他安全位置

3. **合理规划**
   - 根据"下个月可支配金额"做消费计划
   - 如果数字为负，考虑削减非必要支出

### 数据示例

```json
{
  "currentMonth": 1,
  "monthlyIncome": 20000,
  "extraIncome": 5000,
  "monthlyExpenses": [
    { "name": "房贷", "amount": 5000 },
    { "name": "车贷", "amount": 2000 },
    { "name": "社保", "amount": 1000 }
  ],
  "yearlyExpenses": [
    { "name": "物业费", "amount": 3600 },
    { "name": "保险", "amount": 5000 }
  ],
  "oneTimeExpenses": [
    { "name": "买电脑", "amount": 8000, "month": 6 },
    { "name": "旅游", "amount": 10000, "month": 10 }
  ]
}
```

使用这个示例数据：
- 年固定支出：(5000 + 2000 + 1000) × 12 + 3600 + 5000 = 104600 元
- 1 月时，剩余 12 个月
- 今年剩余收入：20000 × 12 + 5000 = 245000 元
- 未来一次性支出：8000 + 10000 = 18000 元
- 今年剩余可支配：245000 - 104600 - 18000 = 122400 元
- 下个月可支配：122400 ÷ 12 = 10200 元

---

## 🌟 进阶功能

### 跨设备同步

虽然应用是本地存储，但可以通过以下方式实现跨设备同步：

1. 在设备 A 导出 JSON
2. 通过云盘、邮件、即时通讯传输
3. 在设备 B 导入 JSON

### 家庭共享

1. 导出数据生成 JSON
2. 分享给家庭成员
3. 成员各自导入后可独立查看和修改

### 定制化

代码完全开源，可以根据需求修改：

- 调整计算公式
- 添加新的支出类型
- 修改界面样式
- 接入云端存储

---

**记住核心目标：帮助你快速回答"下个月还能花多少钱"这个问题！**
