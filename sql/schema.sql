-- ============================================================
-- 合租室友招募平台 数据库初始化脚本
-- MySQL 8.0+ / utf8mb4
-- 执行方式: mysql -uroot -p < schema.sql  (或先执行本文件再执行 data.sql)
-- ============================================================

CREATE DATABASE IF NOT EXISTS roommate DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE roommate;

-- 若重复执行，先清理旧表（按依赖倒序）
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS operation_log;
DROP TABLE IF EXISTS report;
DROP TABLE IF EXISTS browse_history;
DROP TABLE IF EXISTS favorite;
DROP TABLE IF EXISTS message;
DROP TABLE IF EXISTS post_attachment;
DROP TABLE IF EXISTS post;
DROP TABLE IF EXISTS user_tag;
DROP TABLE IF EXISTS tag_dict;
DROP TABLE IF EXISTS region;
DROP TABLE IF EXISTS config;
DROP TABLE IF EXISTS admin;
DROP TABLE IF EXISTS `user`;
SET FOREIGN_KEY_CHECKS = 1;

-- ------------------------------------------------------------
-- 1. 用户表（发帖人 / 找房人 共用，角色可随时切换）
-- ------------------------------------------------------------
CREATE TABLE `user` (
  id                BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  phone             VARCHAR(20)     NOT NULL COMMENT '手机号（登录账号）',
  password          VARCHAR(100)    NOT NULL COMMENT '密码（BCrypt加密）',
  nickname          VARCHAR(30)     NOT NULL COMMENT '昵称',
  avatar            VARCHAR(255)    DEFAULT NULL COMMENT '头像URL',
  gender            TINYINT         NOT NULL DEFAULT 0 COMMENT '性别：0保密 1男 2女',
  real_name         VARCHAR(30)     DEFAULT NULL COMMENT '实名姓名',
  id_card           VARCHAR(18)     DEFAULT NULL COMMENT '身份证号（加密存储字段，当前为格式校验后原文）',
  real_name_verified TINYINT        NOT NULL DEFAULT 0 COMMENT '实名认证状态：0未认证 1已认证',
  security_question VARCHAR(100)    NOT NULL COMMENT '密保问题',
  security_answer   VARCHAR(100)    NOT NULL COMMENT '密保答案（BCrypt加密）',
  bio               VARCHAR(200)    DEFAULT NULL COMMENT '个人简介',
  status            TINYINT         NOT NULL DEFAULT 1 COMMENT '账号状态：1正常 0封禁',
  create_time       DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '注册时间',
  update_time       DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (id),
  UNIQUE KEY uk_phone (phone)
) ENGINE = InnoDB COMMENT ='用户表';

-- ------------------------------------------------------------
-- 2. 管理员表（平台运营者）
-- ------------------------------------------------------------
CREATE TABLE admin (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '管理员ID',
  username    VARCHAR(30)     NOT NULL COMMENT '登录账号',
  password    VARCHAR(100)    NOT NULL COMMENT '密码（BCrypt加密）',
  nickname    VARCHAR(30)     NOT NULL COMMENT '昵称',
  status      TINYINT         NOT NULL DEFAULT 1 COMMENT '状态：1正常 0禁用',
  create_time DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (id),
  UNIQUE KEY uk_username (username)
) ENGINE = InnoDB COMMENT ='管理员表';

-- ------------------------------------------------------------
-- 3. 标签字典表（生活方式标签的唯一来源）
--    dimension: SLEEP作息 HYGIENE卫生 SMOKING吸烟 SOCIAL社交 PET宠物
-- ------------------------------------------------------------
CREATE TABLE tag_dict (
  id        BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '标签ID',
  dimension VARCHAR(20)     NOT NULL COMMENT '维度编码',
  tag_key   VARCHAR(20)     NOT NULL COMMENT '标签键（英文，匹配引擎使用）',
  name      VARCHAR(20)     NOT NULL COMMENT '标签显示名',
  sort_order INT            NOT NULL DEFAULT 0 COMMENT '排序',
  PRIMARY KEY (id),
  UNIQUE KEY uk_dim_key (dimension, tag_key)
) ENGINE = InnoDB COMMENT ='标签字典表';

-- ------------------------------------------------------------
-- 4. 用户-标签关联表（每位用户每维度最多一个标签，由业务层保证）
-- ------------------------------------------------------------
CREATE TABLE user_tag (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
  user_id     BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  tag_id      BIGINT UNSIGNED NOT NULL COMMENT '标签ID',
  create_time DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '设置时间',
  PRIMARY KEY (id),
  UNIQUE KEY uk_user_tag (user_id, tag_id),
  KEY idx_user (user_id)
) ENGINE = InnoDB COMMENT ='用户标签关联表';

-- ------------------------------------------------------------
-- 5. 合租招募帖子表
--    status: 0待审核 1招募中 2已驳回 3已下架 4已过期
-- ------------------------------------------------------------
CREATE TABLE post (
  id                  BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '帖子ID',
  user_id             BIGINT UNSIGNED NOT NULL COMMENT '发帖人ID',
  title               VARCHAR(60)     NOT NULL COMMENT '标题',
  city                VARCHAR(30)     NOT NULL DEFAULT '' COMMENT '城市（如：北京市）',
  province            VARCHAR(30)     NOT NULL DEFAULT '' COMMENT '省份（如：北京市 / 广东省）',
  district            VARCHAR(30)     NOT NULL DEFAULT '' COMMENT '行政区（如：海淀区）',
  address             VARCHAR(120)    NOT NULL COMMENT '详细地址',
  metro_line          VARCHAR(50)     DEFAULT NULL COMMENT '附近地铁线路',
  house_type          VARCHAR(20)     NOT NULL COMMENT '户型，如：两室一厅',
  room_desc           VARCHAR(200)    NOT NULL COMMENT '出租房间描述',
  rent                DECIMAL(10, 2)  NOT NULL COMMENT '月租金（元）',
  deposit_type        VARCHAR(20)     NOT NULL COMMENT '押金方式，如：押一付三',
  gender_requirement  TINYINT         NOT NULL DEFAULT 0 COMMENT '性别要求：0不限 1仅限男 2仅限女',
  roommate_expectation VARCHAR(500)   DEFAULT NULL COMMENT '室友期望描述',
  move_in_time        VARCHAR(20)     DEFAULT NULL COMMENT '入住时间，如：2026-08 或 随时',
  valid_until         DATE            NOT NULL COMMENT '帖子有效期截止日',
  status              TINYINT         NOT NULL DEFAULT 0 COMMENT '状态：0待审核 1招募中 2已驳回 3已下架 4已过期',
  reject_reason       VARCHAR(200)    DEFAULT NULL COMMENT '驳回/下架原因',
  view_count          INT             NOT NULL DEFAULT 0 COMMENT '浏览量',
  favorite_count      INT             NOT NULL DEFAULT 0 COMMENT '收藏数（冗余，便于列表展示）',
  create_time         DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发布时间',
  update_time         DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (id),
  KEY idx_user (user_id),
  KEY idx_status_create (status, create_time),
  KEY idx_valid_until (valid_until)
) ENGINE = InnoDB COMMENT ='合租招募帖子表';

-- ------------------------------------------------------------
-- 6. 帖子附件表（房源照片 / 合同或房东授权证明）
--    type: 1房源照片 2合同/授权证明
-- ------------------------------------------------------------
CREATE TABLE post_attachment (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
  post_id     BIGINT UNSIGNED NOT NULL COMMENT '帖子ID',
  type        TINYINT         NOT NULL COMMENT '附件类型：1房源照片 2合同/授权证明',
  url         VARCHAR(255)    NOT NULL COMMENT '文件访问URL',
  create_time DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '上传时间',
  PRIMARY KEY (id),
  KEY idx_post (post_id)
) ENGINE = InnoDB COMMENT ='帖子附件表';

-- ------------------------------------------------------------
-- 7. 站内消息表
-- ------------------------------------------------------------
CREATE TABLE message (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '消息ID',
  sender_id   BIGINT UNSIGNED NOT NULL COMMENT '发送者ID',
  receiver_id BIGINT UNSIGNED NOT NULL COMMENT '接收者ID',
  content     VARCHAR(1000)   NOT NULL COMMENT '消息内容',
  is_read     TINYINT         NOT NULL DEFAULT 0 COMMENT '是否已读：0未读 1已读',
  create_time DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发送时间',
  PRIMARY KEY (id),
  KEY idx_receiver_read (receiver_id, is_read),
  KEY idx_sender_receiver (sender_id, receiver_id, create_time)
) ENGINE = InnoDB COMMENT ='站内消息表';

-- ------------------------------------------------------------
-- 8. 收藏表
-- ------------------------------------------------------------
CREATE TABLE favorite (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
  user_id     BIGINT UNSIGNED NOT NULL COMMENT '收藏用户ID',
  post_id     BIGINT UNSIGNED NOT NULL COMMENT '帖子ID',
  create_time DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '收藏时间',
  PRIMARY KEY (id),
  UNIQUE KEY uk_user_post (user_id, post_id),
  KEY idx_post (post_id)
) ENGINE = InnoDB COMMENT ='收藏表';

-- ------------------------------------------------------------
-- 9. 浏览记录表（同一用户同一帖子仅保留最新一条）
-- ------------------------------------------------------------
CREATE TABLE browse_history (
  id        BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
  user_id   BIGINT UNSIGNED NOT NULL COMMENT '用户ID',
  post_id   BIGINT UNSIGNED NOT NULL COMMENT '帖子ID',
  view_time DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '浏览时间',
  PRIMARY KEY (id),
  UNIQUE KEY uk_user_post (user_id, post_id),
  KEY idx_user_time (user_id, view_time)
) ENGINE = InnoDB COMMENT ='浏览记录表';

-- ------------------------------------------------------------
-- 10. 举报/投诉/反馈表
--     type: 1帖子举报 2用户投诉 3意见建议
--     status: 0待处理 1已处理 2已忽略
-- ------------------------------------------------------------
CREATE TABLE report (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
  reporter_id  BIGINT UNSIGNED NOT NULL COMMENT '举报人ID',
  type         TINYINT         NOT NULL COMMENT '类型：1帖子举报 2用户投诉 3意见建议',
  target_id    BIGINT UNSIGNED NOT NULL COMMENT '目标ID（帖子ID或用户ID，意见建议填0）',
  reason       VARCHAR(200)    NOT NULL COMMENT '举报/反馈原因',
  detail       VARCHAR(1000)   DEFAULT NULL COMMENT '补充说明',
  status       TINYINT         NOT NULL DEFAULT 0 COMMENT '状态：0待处理 1已处理 2已忽略',
  handle_result VARCHAR(200)   DEFAULT NULL COMMENT '处理结果说明',
  handler_id   BIGINT UNSIGNED DEFAULT NULL COMMENT '处理管理员ID',
  handle_time  DATETIME        DEFAULT NULL COMMENT '处理时间',
  create_time  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '提交时间',
  PRIMARY KEY (id),
  KEY idx_status (status),
  KEY idx_type (type)
) ENGINE = InnoDB COMMENT ='举报投诉反馈表';

-- ------------------------------------------------------------
-- 11. 操作日志表（审核/封禁等敏感操作留痕）
-- ------------------------------------------------------------
CREATE TABLE operation_log (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
  admin_id    BIGINT UNSIGNED NOT NULL COMMENT '操作管理员ID',
  action      VARCHAR(50)     NOT NULL COMMENT '操作类型：POST_APPROVE/POST_REJECT/POST_OFFLINE/USER_BAN/USER_UNBAN/REPORT_HANDLE/REPORT_IGNORE',
  target_type VARCHAR(20)     NOT NULL COMMENT '目标类型：POST/USER/REPORT',
  target_id   BIGINT UNSIGNED NOT NULL COMMENT '目标ID',
  detail      VARCHAR(500)    DEFAULT NULL COMMENT '操作说明',
  create_time DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '操作时间',
  PRIMARY KEY (id),
  KEY idx_target (target_type, target_id)
) ENGINE = InnoDB COMMENT ='操作日志表';

-- ------------------------------------------------------------
-- 12. 省市区地区字典表（三级联动：省 → 市 → 区）
--     level: 1省 2市 3区；parent_id: 父级ID（省级为 0）
--     数据见 regions.sql（由 gen-regions.js 生成）
-- ------------------------------------------------------------
CREATE TABLE region (
  id          BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '地区ID',
  parent_id   BIGINT UNSIGNED NOT NULL DEFAULT 0 COMMENT '父级ID，0=省级',
  name        VARCHAR(30)     NOT NULL COMMENT '地区名称',
  level       TINYINT         NOT NULL COMMENT '层级：1省 2市 3区',
  sort_order  INT             NOT NULL DEFAULT 0 COMMENT '排序',
  PRIMARY KEY (id),
  KEY idx_parent (parent_id, sort_order)
) ENGINE = InnoDB COMMENT ='省市区地区字典表';

-- ------------------------------------------------------------
-- 13. 系统配置表（匹配权重等可配置参数）
-- ------------------------------------------------------------
CREATE TABLE config (
  id           BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT 'ID',
  config_key   VARCHAR(50)     NOT NULL COMMENT '配置键',
  config_value VARCHAR(500)    NOT NULL COMMENT '配置值（JSON）',
  description  VARCHAR(200)    DEFAULT NULL COMMENT '说明',
  update_time  DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (id),
  UNIQUE KEY uk_key (config_key)
) ENGINE = InnoDB COMMENT ='系统配置表';

-- ------------------------------------------------------------
-- 初始化匹配维度权重（可配置，管理端只读展示）
-- ------------------------------------------------------------
INSERT INTO config (config_key, config_value, description) VALUES
('match.weights', '{"SLEEP":25,"HYGIENE":25,"SMOKING":20,"SOCIAL":15,"PET":15}', '生活方式匹配各维度权重（百分比，合计100）');
