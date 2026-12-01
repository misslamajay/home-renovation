# 住记 · 装修与铝型材设计

按用户2026-12-01的要求，v10.9.0完整住记使用链接直达、无需密码，并补齐西昊工学椅的已购质保换新服务；另保留只含铝型材设计的分享版。历史已发布版本保持原样。

- [完整住记（线上当前版本）](https://misslamajay.github.io/home-renovation/)
- [铝型材公开分享](https://misslamajay.github.io/home-renovation/aluminum/)
- [所有版本与下载](https://github.com/misslamajay/home-renovation/releases)
- [住记 · 移动电视支架基础框架](https://misslamajay.github.io/home-renovation/aluminum/?space=aluminum&project=mobile-tv-stand&view=foundation)
- [原独立移动电视架 V9](https://misslamajay.github.io/home-renovation/tv-stand.html)

## 版本与回退

| 版本 | 内容 | 定位 |
| --- | --- | --- |
| v10.9.0 | 完整住记链接直达；西昊5年换新服务、20元E卡×10次补贴规则、6张详情原图；保留最新50项已完成进度 | `versions/v10.9.0/`、同名 Git 标签和 Release |
| v10.8.0 | 同步当前采购台账、订单替换、赠品归属与待办进度；管理员加密资料及独立铝型材分享版 | `versions/v10.8.0/`、同名 Git 标签和 Release |
| v10.7.1 | 修正三维图状态栏旧净深标注，加入可见文字回归检查；保留420/360总深与入槽核定 | `versions/v10.7.1/`、同名 Git 标签和 Release |
| v10.7.0 | 鞋柜无背板、左总深420/右360、净深360/300、入槽参考截面376/316与交互SVG | `versions/v10.7.0/`、同名 Git 标签和 Release |
| v10.6.0 | 鞋柜净深400/350、左下并排双凳、最新净高、18厚纵向隔板封隔交集归右、137根型材、独立分享入口 | `versions/v10.6.0/`、同名 Git 标签和 Release |
| v10.5.0 | 鞋柜门板到顶、横向侧挂灯箱、独立固定三格、凳子落地、133根型材尺寸 | `versions/v10.5.0/`、同名 Git 标签和 Release |
| v10.4.0 | 福马轮电视基础框架、800/1000深度比较、完整型材尺寸、鞋柜对开门与白色洞洞板、加密全屋灯光 | `versions/v10.4.0/`、同名 Git 标签和 Release |
| v10.3.0 | 电梯鞋柜九层净高、透明踢脚抽、500高换鞋凳、怪兽小屋灯箱；铝型材导航置顶 | `versions/v10.3.0/`、同名 Git 标签和 Release |
| v10.2.0 | 电梯鞋柜阴角框架、三维旋转与俯视和立面尺寸 | `versions/v10.2.0/`、同名 Git 标签和 Release |
| v10.1.1 | 电视支架整合发布，并修复管理员页首次加载过早点击解锁会刷新的问题 | `versions/v10.1.1/`、同名 Git 标签和 Release |
| v10.1.0 | 移动电视支架 V9 接入住记；铝型材空间支持镜柜与电视支架两个项目 | `versions/v10.1.0/`、同名 Git 标签和 Release |
| v10.0.1 | 管理员口令轮换、重新加密资料与原图、迁移在线草稿 | `versions/v10.0.1/`、同名 Git 标签和 Release |
| v10.0.0 | 住记完整管理员版、独立铝型材公开版、镜柜方案二展示净高400 | `versions/v10.0.0/`、同名 Git 标签和 Release |
| v9.0.0 | 原移动电视架 V9、材料页及 Excel | 原发布提交 `6fb048992c1a8216ebdc297fee2a54451fb9346e`，同名标签与 Release |

稳定入口指向当前版本；历史版本有独立路径、标签、更新记录、校验值和下载包。已发布的版本目录和标签不覆盖。回退时只修改稳定入口指向，不改写历史。`releases.json` 是版本索引，`CHANGELOG.md` 记录变更。

管理员口令轮换是安全例外：旧管理员线上入口、当前发布分支的旧密文及旧管理员下载包可停用；保留历史标签、公开展示和本机归档。v10.0.0的管理员线上入口已停用，改密不能撤回Git历史及已下载的旧副本。

## 访问范围

新的完整入口打开即显示全部居家空间、采购、待办、规则、在用证据原图、全屋灯光及铝型材设计，不显示密码表单，也不依赖解锁会话。完整版本按链接开放查看，采购台账和在用原图随版本提供。编辑仍保存在各自浏览器，不自动修改其他访问者的内容或跨设备同步；发布前使用当次导出的最新台账，保留已完成进度。

独立铝型材分享版只有设计导航、三维交互、尺寸说明和公开设计材料清单，不包含采购台账、在用原图或其他居家空间。包括客厅镜柜方案二、福马轮电视基础框架及原V9、电梯鞋柜九层方案；鞋柜当前为无背板的红黄对开门方案，左下双凳并排落地和两个开放鞋格，转角纵隔板归右柜，保留横向侧挂“怪兽小屋”灯箱。入槽截面页以具体厂家数据作尺寸核定示意；主三维图仍保留18厚托梁层板对照。全屋灯光和完整参考原图由完整住记提供，独立设计包继续隔离这些资源。两个入口都不需要 GitHub 账号。

旧的v10.8.0及以前口令版本保留原加密机制和固定路径，不因新版本发布而覆盖。新完整版本不包含口令文件、历史草稿、已删除项目归档、台账备份或测试截图；完整版本的资料可由持有链接的人直接查看。

## 后续发布

日常先在本地制作和检查，在 Chrome 打开完整住记本地预览 `http://127.0.0.1:4173/` 供确认。用户明确确认当前版本可以发布后，才执行以下发布命令、推送 GitHub 和更新线上版本；制作过程中的尺寸确认或普通“继续”不自动触发发布。本地调整不必逐次建立正式发布版本。

设计优化也需提供可交互的本地预览；未确定的占地或结构取舍以保留原方案的候选预览呈现，明确标注尺寸和影响，不自动发布。

需要 Node.js、Git、GitHub CLI 和系统 `zip`。本机源台账与历史口令文件仍放在此仓库之外；新完整版本的构建不读取或生成口令文件。

先生成可反复覆盖的本地免密预览，不新增正式版本、标签，不改动线上入口：

```sh
npm run release:preview -- --source ../住记/Web --source-data ../住记/私密发布/发布台账-20261201-v10.9.0.json
npm run release:check -- --directory .artifacts/link-preview
node scripts/preview.mjs --directory .artifacts/link-preview --port 4176
```

完整源页面仍在 `http://127.0.0.1:4173/`；构建后的免密预览在 `http://127.0.0.1:4176/home-renovation/`，可验证部署到子路径后的直接访问、原图、灯光和设计模块。

```sh
# 以下仅在用户确认本次版本可发布后执行；示例版本需高于当前正式版本。
# 默认构建链接直达的完整住记，同时生成独立铝型材分享版。
npm run release -- --version 10.9.0 --source ../住记/Web --source-data ../住记/私密发布/发布台账-20261201-v10.9.0.json
npm run release:check

# 审核构建及差异后提交；不得提交口令文件、备份或测试截图。
git add .
git commit -m "Release v10.9.0"
git tag -a v10.9.0 -m "住记 v10.9.0"
git push origin HEAD:main
git push origin v10.9.0
gh release create v10.9.0 .artifacts/v10.9.0/*.zip .artifacts/v10.9.0/SHA256SUMS-packages.txt --verify-tag --title "住记 v10.9.0" --notes-file release-notes/v10.9.0.md
```

每次应先补充 `CHANGELOG.md` 与对应 `release-notes/` 文档，并保持版本号递增。构建拒绝覆盖带 Git 标签的版本；`--rebuild` 仅用于尚未标记、尚未发布的本地构建，`--preview`只写被忽略的临时预览目录。新完整下载包名称为 `zhuji-vX.Y.Z-full.zip`，独立设计包为 `zhuji-vX.Y.Z-aluminum.zip`。完整免密版使用跨版本稳定的本机草稿键；旧加密浏览器草稿不会自动解密，首次切换须通过原版导出备份，再用`--source-data`构建，保留实际进度。本次使用最新导出的14笔商品采购、1项已购服务、69张在用原图和50项已完成待办。

`--access passphrase`仅用于显式构建历史口令机制的兼容版本，才接受`--credentials`；默认链接版拒绝口令参数，防止混用。历史已发布目录不因默认访问方式改变而重写。

```sh
npm run preview
```

在 Chrome 中打开 `http://127.0.0.1:4175/home-renovation/` 查看完整发布预览。使用 HTTP(S) 地址，不能用 `file://` 打开。发布完成后提供完整线上预览地址，并在 Chrome 打开它。

`npm run release:login-check`仅用于历史口令版的兼容检查；新链接版通过`release:check`与Chrome首次打开检查验证。测试截图和报告保存在被忽略的`.qa/`中。

## 文件

- `publishing/`：独立设计版及历史口令版模板。
- `scripts/build-release.mjs`：默认免密完整构建、独立设计版、本地预览与下载包；显式保留历史口令兼容构建。
- `scripts/check-release.mjs`：校验文件完整性、免密访问所需资源及独立设计包内容隔离。
- `versions/`：固定版本，每版自带 `release.json` 与 `SHA256SUMS`。
- `tv-stand.html`、`materials.html`、`assets/`、`downloads/`：保留的电视架 V9 内容，旧版限制见 [原说明](./tv-stand-v9-readme.md)。

铝型材模型用于空间、构造及运动审阅，滑轨额定承重和整柜稳定性仍需按实物选型核算，不作为可直接加工或承重认证的图纸。

鞋柜独立公开预览（免登录）：https://misslamajay.github.io/home-renovation/shoe-cabinet/ 。每次发布随构建更新此入口；固定版本通过对应版本目录和 Release 查找。
