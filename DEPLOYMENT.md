# 儿童游戏乐园 - 部署和使用指南

## 项目概述
这是一个专门为6岁儿童设计的H5游戏集合，包含四个寓教于乐的小游戏。

## 文件结构
```
kids-games-collection/
├── index.html (主页面)
├── css/style.css (样式文件)
├── js/main.js (游戏逻辑)
├── games/ (各个游戏子目录)
│   ├── tic-tac-toe/ (井字棋)
│   ├── memory-match/ (记忆配对)
│   ├── number-match/ (数字配对)
│   └── color-game/ (颜色识别)
└── README.md (说明文档)
```

## 启动方法

### 方法一：使用Python (推荐)
```bash
cd kids-games-collection
python3 -m http.server 8000
```
然后在浏览器中访问 http://localhost:8000

### 方法二：使用Node.js (如果已安装)
```bash
cd kids-games-collection
npx serve .
```

### 方法三：使用PHP (如果已安装)
```bash
cd kids-games-collection
php -S localhost:8000
```

### 方法四：在线托管
您可以将整个 kids-games-collection 目录上传至以下任意平台免费托管：
- GitHub Pages
- Netlify
- Vercel
- 任何支持静态网站托管的服务

## 在iPad上使用
1. 将此目录托管到网络上（如方法四）
2. 在iPad的Safari浏览器中访问该网址
3. 点击分享按钮 → "添加到主屏幕"，即可像应用一样使用

## 游戏介绍
1. **井字棋** - 经典的X和O游戏，训练策略思维
2. **记忆配对** - 翻转卡片找到相同图案，锻炼记忆力
3. **数字配对** - 简单数学题游戏，提升计算能力
4. **颜色识别** - 识别不同颜色，帮助认知发展

## 技术说明
- 纯HTML/CSS/JavaScript实现
- 无需数据库或复杂后端
- 响应式设计，适配移动设备
- 所有数据保存在浏览器本地