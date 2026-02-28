# 📦 GitHub 仓库创建指南

## 方法一：使用 GitHub CLI（推荐，最快）

如果你安装了 GitHub CLI (gh)，运行以下命令：

```bash
# 登录 GitHub（如果还没登录）
gh auth login

# 创建仓库并推送
gh repo create emotionalDiary --public --source=. --remote=origin --push
```

完成！仓库会自动创建并推送代码。

---

## 方法二：手动在 GitHub 网站创建（详细步骤）

### 步骤 1：在 GitHub 创建新仓库

1. 打开浏览器，访问：https://github.com/new
2. 填写仓库信息：
   - **Repository name**: `emotionalDiary`
   - **Description**: `心情日记 v0.1 - 治愈系心情记录 PWA 应用，支持 ABC 模型、证据核查法和情绪冲浪`
   - **Visibility**: 选择 `Public`（公开）或 `Private`（私有）
   - ⚠️ **不要勾选** "Add a README file"
   - ⚠️ **不要勾选** "Add .gitignore"
   - ⚠️ **不要勾选** "Choose a license"
3. 点击 **"Create repository"** 按钮

### 步骤 2：连接本地仓库到 GitHub

创建完成后，GitHub 会显示一个页面，复制页面上的命令，或者使用以下命令：

```bash
# 添加远程仓库（替换 YOUR_USERNAME 为你的 GitHub 用户名）
git remote add origin https://github.com/wanzhiwen-playground/emotionalDiary.git

# 重命名主分支为 main（GitHub 默认使用 main）
git branch -M main

# 推送代码到 GitHub
git push -u origin main
```

### 步骤 3：验证

访问你的仓库页面：
```
https://github.com/wanzhiwen-playground/emotionalDiary
```

你应该能看到所有文件已经上传成功！

---

## 方法三：使用 SSH（如果你配置了 SSH 密钥）

```bash
# 添加远程仓库（SSH 方式）
git remote add origin git@github.com:wanzhiwen-playground/emotionalDiary.git

# 重命名主分支为 main
git branch -M main

# 推送代码
git push -u origin main
```

---

## 🎯 推荐的仓库设置

创建仓库后，建议进行以下设置：

### 1. 添加 Topics（标签）
在仓库页面点击 ⚙️ Settings → 在 About 部分添加 topics：
- `pwa`
- `mental-health`
- `mood-tracker`
- `cognitive-behavioral-therapy`
- `mindfulness`
- `javascript`
- `html-css-javascript`

### 2. 设置 GitHub Pages（可选）
如果想让别人直接访问你的应用：
1. 进入 Settings → Pages
2. Source 选择 `main` 分支
3. 点击 Save
4. 几分钟后，应用会发布到：`https://wanzhiwen-playground.github.io/emotionalDiary/`

### 3. 添加 License（可选）
建议添加 MIT License：
1. 在仓库主页点击 "Add file" → "Create new file"
2. 文件名输入：`LICENSE`
3. 点击右侧的 "Choose a license template"
4. 选择 "MIT License"
5. 填写年份和你的名字
6. 点击 "Commit new file"

---

## 📝 后续更新代码

以后修改代码后，使用以下命令更新：

```bash
# 查看修改的文件
git status

# 添加所有修改
git add .

# 提交修改
git commit -m "描述你的修改"

# 推送到 GitHub
git push
```

---

## ❓ 常见问题

### Q: 推送时要求输入用户名和密码？
A: GitHub 已不再支持密码认证，需要使用 Personal Access Token：
1. 访问：https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. 勾选 `repo` 权限
4. 生成后复制 token
5. 推送时用 token 替代密码

### Q: 推送失败，提示 "remote: Repository not found"？
A: 检查仓库名称和用户名是否正确，确保仓库已在 GitHub 创建。

### Q: 如何删除远程仓库重新设置？
A: 
```bash
git remote remove origin
# 然后重新添加正确的远程仓库
```

---

## 🎉 完成后

仓库创建成功后，你可以：
- 分享仓库链接给朋友
- 在 README.md 中添加仓库徽章
- 邀请其他人协作开发
- 使用 GitHub Issues 跟踪问题和功能请求

祝你使用愉快！🌟
