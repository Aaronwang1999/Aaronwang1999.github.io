# Weizhe (Aaron) Wang 学术网站

极简的经济学学术主页，由 Claude 按最新 CV 和论文维护。日常更新只需要告诉 Claude「更新网站」，它会先列出改动，确认后再改。

## 结构

- `content/profile.toml`：姓名、身份、简介、领域、联系方式
- `content/research.toml`：全部论文、合作者链接、报告记录
- `content/resources.toml`：学习笔记
- `static/`：样式、照片、论文 PDF
- `build.py`：生成网站到 `_site/`，只用 Python 标准库

## 本地预览

```powershell
py build.py
py -m http.server 4321 --directory _site
```

然后打开 http://localhost:4321 。

## 发布

推送到 GitHub 仓库 `Aaronwang1999/Aaronwang1999.github.io` 的 `main` 分支后，`.github/workflows/deploy-pages.yml` 会自动构建并发布到 https://aaronwang1999.github.io 。

旧的 React/Vinext 版本保存在本地 `_legacy_vinext/`，不进入仓库。
