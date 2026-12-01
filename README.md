# Omni Chain Trading Center INC — GitHub Pages 网站

全站语言：德语。技术：纯 HTML、CSS、JavaScript，无需安装依赖、无需构建。

## 上传方法

1. 解压本文件。
2. 将解压得到的全部文件和文件夹上传到 `OmniINC-official.github.io` 仓库根目录。`index.html` 必须直接位于根目录，不要多套一层文件夹。
3. 在 GitHub 的 Settings → Pages 中，选择从分支发布，选择实际使用的分支和 `/ (root)`。
4. 发布地址已按 `https://OmniINC-official.github.io/` 配置。请保留 `.nojekyll` 文件。
5. 更新后如浏览器仍显示旧样式，可强制刷新或清除缓存。

## 六个主导航

- Start：首页，`index.html`
- Unternehmen：公司介绍，`unternehmen.html`
- Journal：文章栏目，`journal.html`
- FAQ：30 条完整问答，`faq.html`
- Dokumente & Sicherheit：MSB 文件、登记信息与安全说明，`dokumente.html`
- Kontakt：联系方式和三个社媒入口，`kontakt.html`

附带 Impressum、Datenschutz、Risikohinweise 和 404 页面。全站共有 15 个正常内容页面，另有 404 页面。

## 后续填写官网、邮箱和社媒链接

打开 `assets/contact-config.js`，只修改引号内的值：

```js
window.OMNI_CONTACT = {
  website: "",
  email: "",
  x: "",
  facebook: "",
  instagram: ""
};
```

- `website`、`x`、`facebook`、`instagram`：填写完整的 `https://...` 链接。
- `email`：只填写邮箱本身，不加 `mailto:`。
- 保持为空时，页面显示“尚未发布 / 尚未链接”，不会跳向虚构账号。
- 填好并上传后，联系页会自动生成可点击的官网、邮件和社媒链接。
- 当前 FAQ 第 26、27、28 条说明了联系资料尚未补充；取得资料后，请同步更新这些问答、联系页中提及尚未发布的文字，以及需要补充的法律信息。

## 文章与 FAQ

六篇文章正文分别为 1,019、1,060、1,048、1,066、1,082、1,075 个德语词，不包含标题、目录和页脚；每篇标题均包含完整公司名。

FAQ 共 30 条，问题与回答均含完整公司名；每条回答为 87–98 个德语词。正文直接存在 HTML 中，不依赖 JavaScript 加载，搜索引擎可读取。

文章文件位于 `artikel/`。编辑正文时保留原有结构、标题 ID 和目录链接。FAQ 编辑 `faq.html` 时，需要同时修改该页的 FAQPage JSON-LD，使结构化数据与可见答案一致。首页和文档页还展示了部分 FAQ 摘要，请在相关内容变化时同步更新。

## SEO 文件

每个正常内容页面均含德语 title、description、完整公司关键词、canonical、hreflang、Open Graph、Twitter Card 和 JSON-LD。文章额外包含 Article 数据；FAQ 包含 FAQPage 数据。

- `sitemap.xml`：15 个正常内容页面，使用指定域名。
- `robots.txt`：允许抓取并声明 Sitemap。
- `404.html`：noindex，不列入 Sitemap。
- Logo 已用于 favicon、ICO、Apple Touch Icon 和网站标识。

新增或删除页面时同步更新 Sitemap。更换域名时，需要统一修改所有页面的 canonical、Open Graph、hreflang、JSON-LD、Sitemap 和 robots。

## 交互与动效

包括吸顶导航、窄屏菜单、入场动画、首屏图片缩放、按钮与卡片悬停、主题标签切换、装饰轨道呼吸动画、文章筛选与搜索、FAQ 分类搜索与展开、PDF 预览弹窗、地址复制、返回顶部、文章阅读进度与目录定位。系统启用“减少动态效果”时自动减弱动画。

## 图片与证书

- 三张品牌样机：会议室、前台、建筑入口，位于 `assets/images/`，WebP 格式。
- 样机为生成的品牌场景示意，并非真实办公场所或所列地址的证明；页面已明确标注。
- 提供的 MSB 原始 PDF 原样放在 `assets/documents/msb-registration.pdf`，可以打开和下载。
- PDF 文件中的登记信息与日期已据原件显示；未声称独立核实其真实性或当前登记状态。
- MSB 登记不等于 FinCEN 背书、全面金融牌照、德国或欧盟业务许可，网站按其真实含义说明。
- 公司介绍中的用户量、交易量与覆盖地区保留为公司自述，已注明未独立审计。

## 待补充资料

官网、邮箱、社媒链接均按要求预留。Impressum 与 Datenschutzhinweise 根据已提供资料制作；正式营业发布前，还需补充实际负责人、公司登记资料、有效直接联系方式，以及适用于实际运营的隐私信息。未编造缺失资料。

## 本地查看

可以直接打开 `index.html` 查看主要内容。若要使用浏览器完整的剪贴板功能，建议通过本地 HTTP 服务或 GitHub Pages 访问。网站不包含账户、支付或真实交易功能。
