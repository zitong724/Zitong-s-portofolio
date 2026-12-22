# Zitong Wang 个人网站 · GitHub Pages 版

这份代码可以直接交给 GitHub Pages 构建和发布，无需 Vercel。网站支持中英文切换，保留已脱敏的内容和当前设计。代码已经准备好，尚未实际发布到你的 GitHub 账号。

## 1. 创建仓库

打开 https://github.com/new，Owner 选择自己的个人账号，仓库名填 `zitong-portfolio`。

如果使用 GitHub 免费账号，选择 **Public**。GitHub Pages 对 Private 仓库的支持需要 GitHub Pro、Team 等付费方案。网站代码中的 `package.json` 的 `private: true` 只表示不发布 npm 包，不影响仓库或网站的访问权限。

## 2. 上传代码

下载本项目文件夹，上传文件夹里的内容到仓库根目录。不要再套一层 `portfolio-github` 文件夹。

必须上传：

- `src` 文件夹。
- `package.json`、`package-lock.json`、`index.html`、`tsconfig.json`、`vite.config.ts`。
- `.github/workflows/deploy.yml`：这是自动构建和发布的配置，不能遗漏。

macOS 的 Finder 默认隐藏以点开头的文件夹。按 **Command + Shift + .** 显示隐藏文件，再将 `.github` 文件夹和其他文件一起拖到 GitHub 的 **uploading an existing file / Add file → Upload files** 页面。最后点击 **Commit changes**。

上传后，在仓库文件列表中打开 `.github → workflows → deploy.yml`，确认文件确实存在。如果 `.github` 没有上传成功，可点击 **Add file → Create new file**，文件名填 `.github/workflows/deploy.yml`，粘贴本项目里这个文件的完整内容，再提交。

## 3. 开启 GitHub Pages

在仓库中进入 **Settings → Pages**。在 **Build and deployment → Source** 选择 **GitHub Actions**。不需要再添加 GitHub 推荐的 Jekyll 或其他工作流。

## 4. 发布网站

1. 打开仓库 **Actions**。
2. 选择 **Publish portfolio to GitHub Pages**。
3. 点击 **Run workflow**，选择默认分支，再点击 **Run workflow**。
4. 等待 `build` 和 `deploy` 两个任务都变绿。
5. 回到 **Settings → Pages**，点击页面显示的网站链接。

如果 GitHub 显示工作流被禁用，先按页面提示启用 Actions。首次上传时，Pages 可能还没有开启，因此首次自动运行可能失败；完成第 3 步后手动运行即可。

普通仓库的网站地址类似 `https://你的用户名.github.io/zitong-portfolio/`。也可以将仓库命名为 `你的用户名.github.io`，这样网站地址就是 `https://你的用户名.github.io/`。

配置会自动读取 GitHub Pages 的路径，适配这两种仓库命名方式，不需要手动修改用户名或仓库名。以后向 `main` 或 `master` 分支提交修改，网站会自动更新。

## 5. 分享项目详情

首页、项目详情和简历使用 `#` 路由，可以直接分享对应页面。例如普通仓库的 EU 项目链接为：

```text
https://你的用户名.github.io/zitong-portfolio/#project/eu-business-zero-to-one
```

德国案例的后缀是 `#project/germany-performance-ads-launch`，简历后缀是 `#resume`。这些路由不需要服务器重写，刷新后仍可打开。

## 本地预览与内容修改

安装 Node.js 22，在本项目文件夹中运行：

```bash
npm ci
npm run dev
```

查看生产构建：

```bash
npm run build
npm run preview
```

布局采用暖白与黑灰配色、双列项目卡片、可展开的经历摘要和分组能力展示。

默认显示英文。桌面端左下角可切换中文，手机端入口在顶部。首页、项目详情和简历均随语言切换，浏览器会记住选择；切换保留当前页面和阅读位置。

主要内容文件：

- `src/data/portfolio.ts`：姓名、职业定位、经历、精选项目、学历和能力。
- `src/data/projectImages.ts`：项目中英文头图的映射；图片已包含标题时隐藏重复的可见标题，保留文字标题供搜索与辅助阅读使用。
- `src/data/euBusiness.ts`：EU 三个部分（业务与运营基础、产品策略与市场推广、重点客户管理）、业务分析及德国市场案例。
- `src/data/portfolio.zh.ts`、`src/data/euBusiness.zh.ts`：对应的中文内容，项目 slug 和章节 ID 与英文一致。
- `src/i18n/labels.ts`：中英文导航、按钮和界面文案。
- `src/portfolio.css`、`src/components/euBusiness.css`：页面样式。

`.github/workflows/deploy.yml` 会把 GitHub Pages 返回的 `base_path` 传给构建配置，发布 `dist` 文件夹。项目没有需要填写的密钥，也不需要企业登录。

## 已脱敏的内容

这份代码保留个人职业经历及项目的定性描述，已移除飞书和公司系统链接、客户名单、业务金额和未获确认的增长率、内部工具名称及详细组织机制。商家教育与赋能、客服 IM 与 Chatbot 两个项目的成果指标按本人提供的信息保留，`ppt` 表示百分点。

没有包含原始简历附件、旧版本历史、企业登录组件、私有依赖或环境变量文件。生产构建不生成 source maps。
