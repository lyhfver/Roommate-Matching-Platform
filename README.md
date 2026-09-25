# 室友汇 · 合租室友招募平台

> 课题：基于 Spring Boot 的合租室友招募平台的设计与实现
> 核心理念：以「人」为中心的室友匹配 —— 区别于传统平台以「房源」为中心

## 一、项目简介

面向大城市年轻上班族的合租室友匹配平台。已租房用户可发布合租招募帖子（需上传租赁合同/房东授权证明，平台审核后展示）；找房用户可按**价格、区域、地铁、性别要求、入住时间、生活方式标签**等多维度筛选帖子，并实时查看与发帖人的**生活方式匹配度**（规则引擎计算），通过站内消息沟通，收藏、举报等。

### 功能模块（10 个）

| 模块 | 说明 |
| --- | --- |
| 用户注册登录 | 手机号注册/登录，密保问题找回密码，发帖人/找房人身份自由切换 |
| 个人主页与生活方式标签 | 作息/卫生/吸烟/社交/宠物 5 维度标签，个人简介与头像 |
| 合租招募帖子发布 | 房源信息 + 性别要求 + 室友期望 + 合同/授权上传（自动水印）+ 有效期 |
| 帖子浏览与标签筛选 | 多维筛选 + **标签点击组合筛选（AND 逻辑）** + 时间/匹配度排序 |
| 生活方式匹配度展示 | 规则引擎按维度加权计算，可视化展示匹配/部分/不匹配 |
| 在线沟通 | 站内消息、会话列表、未读提醒 |
| 收藏与浏览记录 | 收藏列表、浏览历史 |
| 用户反馈与举报 | 帖子举报、用户投诉、意见建议，防重复提交 |
| 后台帖子审核 | 审核通过/驳回/下架（含合同图片核验）、发帖统计 |
| 后台用户管理 | 用户列表、封禁/解封（联动下架其帖子）、举报处理、操作日志、数据统计 |

### 创新点

1. **业务创新**：以「人」为核心的室友匹配模式，生活方式标签取代单一的性别/预算筛选
2. **技术创新**：基于多维度标签的规则匹配引擎（兼容矩阵 + 可配置权重 + Redis 缓存），预留 AI 推荐扩展

---

## 二、技术栈

| 层 | 技术 |
| --- | --- |
| 前端 | Vue 3.5 + Vite 6 + Element Plus 2.9 + Pinia + Vue Router + Axios |
| 后端 | Java 17 + Spring Boot 3.4 + Spring Security（JWT）+ MyBatis-Plus 3.5 |
| 数据库 | MySQL 8.0（13 张表，含省市区地区字典） |
| 缓存 | Redis（匹配结果缓存、统计缓存，不可用时自动降级） |
| 文件存储 | 本地磁盘（uploads/），合同图片自动添加「仅供合租验证使用」水印 |

---

## 三、环境要求

- JDK 17（本机使用 `C:\Users\12573\.jdks\ms-17.0.15`，Microsoft OpenJDK 17.0.15；如已安装其他 JDK 17 亦可）
- Maven 3.9+（本机使用 IntelliJ IDEA 内置 Maven：`D:\IDE\IntelliJ IDEA 2023.3.4\plugins\maven\lib\maven3`）
- Node.js 18+（本机 v22）
- MySQL 8.0（本机服务 MySQL80 运行中）
- Redis（本机 6379 端口）

## 四、快速启动

### 1. 初始化数据库

```bash
# 方案一：使用 mysql 客户端（root 密码按本机实际情况）
mysql -uroot -p < sql/schema.sql
mysql -uroot -p < sql/regions.sql     # 省市区地区字典（34省/51市/366区）
mysql -uroot -p < sql/data.sql

# 方案二：PowerShell 管道方式（自动创建 roommate 库与 roommate 用户）
$env:MYSQL_PWD="root"
Get-Content -Raw sql/schema.sql | mysql -uroot --default-character-set=utf8mb4
Get-Content -Raw sql/regions.sql | mysql -uroot --default-character-set=utf8mb4
Get-Content -Raw sql/data.sql | mysql -uroot --default-character-set=utf8mb4
```

> 脚本会自动创建 `roommate` 数据库、专用账号 `roommate / Roommate@2026` 及 13 张表（含省市区地区字典表 `region`），
> 并写入模拟数据：10 个用户、14 条帖子（含待审核/驳回/下架/过期）、标签字典、消息、收藏、举报等。
> 注意：重复执行会先清空旧表再重建。
> 地区字典如需扩充城市/区县：编辑 `sql/gen-regions.js` 后执行 `cd sql && node gen-regions.js` 重新生成 `regions.sql`。

### 2. 启动后端

```bash
cd backend
# 使用本机 JDK 17 与 Maven（按实际安装路径调整）
$env:JAVA_HOME = "C:\Users\12573\.jdks\ms-17.0.15"
$mvn = "D:\IDE\IntelliJ IDEA 2023.3.4\plugins\maven\lib\maven3\bin\mvn.cmd"
& $mvn spring-boot:run
# 或直接双击项目根目录 start-backend.cmd（已自动探测上述路径）
```

启动成功后：
- API 地址：http://localhost:8080/api
- 上传文件访问：http://localhost:8080/uploads/**
- 数据库连接：`jdbc:mysql://localhost:3306/roommate`（`roommate / Roommate@2026`，见 `application.yml`）

### 3. 启动前端

```bash
cd frontend
npm install
npm run dev
```

浏览器访问 http://localhost:5173 （已配置代理 `/api`、`/uploads` → 8080）

### 4. 演示账号

| 角色 | 账号 | 密码 |
| --- | --- | --- |
| 普通用户（多种标签组合，可用「按匹配度」体验匹配排序） | 13800000001 ~ 13800000010 | 123456 |
| 管理员（运营后台） | admin | admin123 |

### 5. VSCode 调试

项目已内置调试配置（`.vscode/` 目录）：

1. 安装扩展 **Extension Pack for Java**（后端调试必需；前端调试无需额外扩展）
2. 打开项目根目录（`D:\dsh-test\合租实验招募平台`），确认 `.vscode/settings.json` 中的 JDK 17 / Maven 路径与本机一致
3. 按 `F5` 选择调试配置：
   - **全部启动: 后端 + 前端** — 一键同时启动 Spring Boot（8080）与 Vite（5173）
   - **Backend: Spring Boot (调试)** — 后端断点调试（Java 侧打断点）
   - **Frontend: Vite Dev Server** — 仅启动前端
   - **Frontend: Chrome 调试页面 (5173)** — 自动拉起 Vite 并打开 Chrome，可直接在 `.vue` 文件里打断点（需 Chrome 浏览器）

> 说明：后端调试会自动编译源码（依赖 `.vscode/settings.json` 中 `java.configuration.runtimes` 指定的 JDK 17）；启动前请确保 MySQL 与 Redis 已运行。

---

## 五、项目结构

```
├── sql/                    # 数据库脚本（schema.sql 建表 / data.sql 模拟数据）
├── backend/                # Spring Boot 后端
│   ├── src/main/java/com/roommate/
│   │   ├── common/         # 统一返回、异常、常量
│   │   ├── config/         # Security / MyBatis-Plus / Web 配置
│   │   ├── controller/     # 用户端接口 + admin/ 管理端接口
│   │   ├── dto/            # 请求/响应对象
│   │   ├── entity/         # 实体（12 张表）
│   │   ├── mapper/         # MyBatis-Plus Mapper
│   │   ├── matching/       # ★ 匹配引擎（兼容矩阵 + 权重 + 缓存）
│   │   ├── security/       # JWT 工具与认证过滤器
│   │   ├── service/        # 业务层
│   │   ├── task/           # 定时任务（帖子过期）
│   │   └── util/           # 工具类（身份证校验等）
│   └── src/main/resources/application.yml
├── frontend/               # Vue 3 前端
│   └── src/
│       ├── api/            # 接口封装
│       ├── components/     # 公共组件（帖子卡片/匹配面板/头像）
│       ├── layout/         # 用户端/管理端布局
│       ├── router/         # 路由（含登录/管理员守卫）
│       ├── stores/         # Pinia（登录态）
│       ├── styles/         # 全局样式（青绿主色，无渐变）
│       ├── utils/          # axios 封装、格式化
│       └── views/          # 页面（含 admin/ 管理端）
└── README.md
```

## 六、核心设计说明

### 1. 生活方式匹配引擎（答辩重点）

- **5 个维度与默认权重**：作息 25、卫生 25、吸烟 20、社交 15、宠物 15（权重存于 `config` 表，可配置）
- **兼容矩阵**：同一维度下标签两两打分（如 早睡×早睡=1.0、早睡×晚睡=0.1、整洁×随意=0.15），对称矩阵，规则见 `matching/MatchEngine.java`
- **计分规则**：
  - 任一方未设置某维度 → 该维度不参与计分（UNSET）
  - 总分 = Σ(维度分 × 权重) / Σ(权重) × 100
  - 阈值：≥85 匹配 / ≥40 部分匹配 / <40 不匹配
- **性别硬性条件**：帖子性别要求与找房人性别冲突时单独标记（不参与打分），前端红标提示
- **缓存**：结果缓存至 Redis（`match:{viewer}:{poster}`，5 分钟 TTL），Redis 故障自动降级直查

### 2. 标签组合筛选（AND 逻辑）

多标签筛选使用子查询实现，帖子发帖人必须**同时拥有全部所选标签**：

```sql
SELECT * FROM post WHERE status = 1 AND user_id IN (
  SELECT user_id FROM user_tag
  WHERE tag_id IN (1, 4, 7)
  GROUP BY user_id HAVING COUNT(DISTINCT tag_id) = 3
)
```

### 3. 帖子状态机

```
发布 → 待审核 ──审核通过──→ 招募中 ──到期──→ 已过期
         │                  │
         ├─驳回→ 已驳回 ──编辑──→ 待审核（重新审核）
         └─下架→ 已下架（不可编辑，需重新发布）
```

- 编辑任何状态的帖子都会重新进入待审核
- 定时任务每小时将过期帖子置为「已过期」
- 封禁用户时其招募中帖子自动下架

### 4. 安全与严谨性

- 密码/密保答案 BCrypt 加密存储；JWT 无状态认证（7 天有效期）
- 身份证号 18 位校验（GB 11643-1999 校验位算法）
- 实名信息认证后不可修改；同目标重复举报拦截
- 合同图片自动加水印（「仅供合租验证使用」），保护隐私
- 后台所有敏感操作写操作日志（operation_log）

## 七、主要接口速览

| 方法 | 路径 | 说明 |
| --- | --- | --- |
| POST | /api/auth/register | 注册（含密保） |
| POST | /api/auth/login | 用户登录 |
| POST | /api/auth/admin/login | 管理员登录 |
| GET | /api/auth/security-question?phone= | 查询密保问题 |
| POST | /api/auth/reset-password | 密保找回密码 |
| GET/PUT | /api/user/me · /profile · /tags · /realname · /password | 个人中心 |
| GET | /api/tags | 标签字典（按维度） |
| POST | /api/upload/image?purpose=room/contract/avatar | 图片上传 |
| GET | /api/posts | 帖子列表（多维筛选+标签组合+排序） |
| GET/POST/PUT | /api/posts/{id} · /api/posts · /api/posts/mine | 帖子详情/发布/编辑/我的 |
| GET/POST | /api/messages/conversations · /api/messages | 会话/发消息 |
| GET/POST/DELETE | /api/favorites[/{postId}] | 收藏 |
| GET | /api/history | 浏览记录 |
| POST | /api/reports | 举报/投诉/反馈 |
| GET/POST | /api/admin/posts[/{id}/approve|reject|offline] | 帖子审核 |
| GET/POST | /api/admin/users[/{id}/ban|unban] | 用户管理 |
| GET/POST | /api/admin/reports[/{id}/handle|ignore] | 举报处理 |
| GET | /api/admin/stats · /api/admin/logs | 统计/日志 |

## 八、常见问题

1. **Redis 未启动**：系统仍可运行（匹配/统计缓存自动降级为直查），建议启动 Redis 获得缓存能力
2. **端口占用**：后端 8080 / 前端 5173，可在 `application.yml` 与 `vite.config.js` 调整
3. **上传目录**：默认 `backend/uploads/`（相对启动目录），如需修改配置 `app.upload.path`
4. **JWT 密钥**：生产环境务必替换 `app.jwt.secret` 并通过环境变量注入
5. **模拟图片**：种子数据使用占位 SVG（`uploads/seed/`），正式使用请在发帖时上传真实照片
