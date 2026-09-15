# Weizhe Wang academic website

这是一个以研究展示为核心的个人学术网站。项目使用 React、TypeScript、Vinext 和 Tailwind CSS，内容与版式分离，适合长期维护。

## 本地运行

1. 安装 Node.js 22 或更高版本。
2. 在项目目录运行 `pnpm install`。
3. 运行 `pnpm dev`。
4. 浏览器访问 `http://localhost:3000`。

生产检查使用 `pnpm build`。

## 最常修改的位置

- 个人信息：`data/site.ts`
- 论文、作者、摘要与链接：`data/research.ts`
- 首页：`app/page.tsx`
- 研究页：`app/research/page.tsx`
- 资料页：`app/resources/page.tsx`
- 个人页：`app/personal/page.tsx`
- 联系页：`app/contact/page.tsx`
- 全站视觉：`app/globals.css`
- 照片与 PDF：`public/images` 与 `public/documents`
- 设计说明：`docs/方案与维护说明.md`
- 预览图：`previews`
- 风格样本：`/concepts/institutional` 与 `/concepts/minimal`

## 内容更新原则

论文更新时，只需在 `data/research.ts` 的对应数组里添加或修改一个对象。首页的精选论文从 `featured: true` 的工作论文中自动读取，不必重复编辑。

请勿把私人数据、密码或服务密钥放入代码仓库。公开部署前，应再次核对邮箱、职位、论文状态和外部链接。
