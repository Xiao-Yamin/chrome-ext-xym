# chrome-ext-xym

> 简洁优雅的 Chrome 划词翻译插件，即选即翻。

## 功能

- 划词自动翻译，选中文本后自动弹出翻译结果
- 使用 OpenAI API（兼容任何 OpenAI 格式的翻译后端）
- 暗色主题气泡，视觉舒适
- 配置简单，只需填入 API Key 即可使用

## 安装

1. 克隆本仓库
   ```bash
   git clone https://github.com/Xiao-Yamin/chrome-ext-xym.git
   ```
2. 打开 Chrome，访问 `chrome://extensions/`
3. 开启 **开发者模式**（右上角）
4. 点击 **加载已解压的扩展程序**，选择本项目文件夹
5. 点击插件图标，输入你的 OpenAI API Key 并保存

## 开发

```bash
# 安装依赖
npm install

# 构建生产版本
npm run build

# 开发模式（监听文件变化自动重构建）
npm run dev
```

构建产物输出到 `dist/` 目录，reload Chrome 扩展页面即可看到更新。

## 配置 API Key

1. 点击浏览器工具栏的插件图标
2. 输入 OpenAI API Key（支持 OpenAI 及任何兼容 API）
3. 点击「保存」

## 技术栈

- Manifest V3
- Webpack 5（模块打包）
- 内容脚本 + Popup 分离架构

## License

MIT
