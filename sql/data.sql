-- ============================================================
-- 合租室友招募平台 模拟数据脚本（演示/论文截图用）
-- 前提：已执行 schema.sql
-- 说明：
--   * 所有种子用户密码均为 123456（BCrypt 加密）
--   * 管理员账号 admin / admin123
--   * 密保问题统一为「你最喜欢的城市是？」，答案「北京」
--   * 房源/合同图片为占位 SVG，实际使用请替换为真实图片
-- ============================================================
USE roommate;

-- ------------------------------------------------------------
-- 管理员
-- ------------------------------------------------------------
INSERT INTO admin (username, password, nickname) VALUES
('admin', '$2b$10$JCGQ7QfNb05dU27nil87FuQaOIjLPj3wvqAZQ8tI/CzHI68eTI2sG', '平台运营者');

-- ------------------------------------------------------------
-- 用户（密码均为 123456）
-- ------------------------------------------------------------
INSERT INTO `user` (phone, password, nickname, gender, real_name, id_card, real_name_verified, security_question, security_answer, bio, status) VALUES
('13800000001', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '陈晨', 1, '陈晨', '110101199501011234', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '互联网从业者，朝九晚六，爱干净，希望找作息规律的小伙伴。', 1),
('13800000002', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '林悦', 2, '林悦', '110105199603022345', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '设计师，养了一只叫团子的橘猫，周末喜欢做饭。', 1),
('13800000003', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '王磊', 1, '王磊', '110108199204034567', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '程序员，游戏宅，周末会和朋友开黑。', 1),
('13800000004', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '苏晴', 2, '苏晴', '110102199708045678', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '老师，早睡早起，周末喜欢爬山。', 1),
('13800000005', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '周航', 1, '周航', '110106199505056789', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '销售，经常出差，在家时间不多。', 1),
('13800000006', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '赵敏', 2, '赵敏', '110105199806067890', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '财务，喜欢安静，养猫，不接受吸烟。', 1),
('13800000007', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '刘洋', 1, '刘洋', '110112199907078901', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '外卖骑手转行电商运营，性格随和。', 1),
('13800000008', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '孙悦', 2, '孙悦', '110114200008089012', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '新媒体运营，喜欢热闹，经常约朋友来家里玩。', 1),
('13800000009', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '吴桐', 1, '吴桐', '110108200109099123', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '考研二战中，需要安静的环境，不抽烟。', 1),
('13800000010', '$2b$10$eIY5G2MdtBByOsfZgClE9OJL6Z1lYQTxWv493yCdZWK8q8bXwaNaS', '郑好', 2, '郑好', '110105200210109234', 1, '你最喜欢的城市是？', '$2b$10$71QbpYx/UpW6PP2z4wL61.XG0BGg3aVTDnUqZ9R6q57ErqeUP91UO', '模特经纪人，有一只柯基，偶尔抽烟。', 1);

-- ------------------------------------------------------------
-- 标签字典
-- ------------------------------------------------------------
INSERT INTO tag_dict (dimension, tag_key, name, sort_order) VALUES
('SLEEP',   'early',     '早睡',     1),
('SLEEP',   'late',      '晚睡',     2),
('SLEEP',   'flexible',  '不固定',   3),
('HYGIENE', 'tidy',      '整洁',     1),
('HYGIENE', 'normal',    '一般',     2),
('HYGIENE', 'casual',    '随意',     3),
('SMOKING', 'no',        '不吸烟',   1),
('SMOKING', 'occasional','偶尔',     2),
('SMOKING', 'yes',       '吸烟',     3),
('SOCIAL',  'quiet',     '喜欢安静', 1),
('SOCIAL',  'social',    '偶尔社交', 2),
('SOCIAL',  'lively',    '喜欢热闹', 3),
('PET',     'none',      '无宠物',   1),
('PET',     'cat',       '有猫',     2),
('PET',     'dog',       '有狗',     3);

-- ------------------------------------------------------------
-- 用户标签（tag_id 对应上方顺序：1早睡 2晚睡 3不固定 4整洁 5一般 6随意 7不吸烟 8偶尔 9吸烟 10安静 11偶尔社交 12热闹 13无宠物 14有猫 15有狗）
-- ------------------------------------------------------------
INSERT INTO user_tag (user_id, tag_id) VALUES
(1, 1), (1, 4), (1, 7), (1, 10), (1, 13),
(2, 2), (2, 4), (2, 7), (2, 11), (2, 14),
(3, 2), (3, 6), (3, 9), (3, 12), (3, 13),
(4, 1), (4, 5), (4, 7), (4, 10), (4, 13),
(5, 3), (5, 5), (5, 8), (5, 11), (5, 13),
(6, 1), (6, 4), (6, 7), (6, 10), (6, 14),
(7, 2), (7, 5), (7, 7), (7, 11), (7, 13),
(8, 3), (8, 6), (8, 7), (8, 12), (8, 13),
(9, 1), (9, 4), (9, 7), (9, 10), (9, 13),
(10, 2), (10, 4), (10, 8), (10, 11), (10, 15);

-- ------------------------------------------------------------
-- 合租招募帖子（status：0待审核 1招募中 2已驳回 3已下架 4已过期）
-- ------------------------------------------------------------
INSERT INTO post (user_id, title, city, province, district, address, metro_line, house_type, room_desc, rent, deposit_type, gender_requirement, roommate_expectation, move_in_time, valid_until, status, reject_reason, view_count, favorite_count, create_time) VALUES
(2, '朝阳十里堡两室一厅找女室友，近6号线', '北京市', '北京市', '朝阳区', '十里堡北里小区12号楼3单元502', '6号线 十里堡', '两室一厅', '出租主卧，朝南带阳台，1.8m大床，衣柜书桌齐全，公共区域每周轮流打扫。', 2800.00, '押一付三', 2, '希望你是女生，作息规律，爱干净，能接受家里有一只猫（团子很乖不挠人）。', '随时入住', DATE_ADD(CURDATE(), INTERVAL 45 DAY), 1, NULL, 156, 23, DATE_SUB(NOW(), INTERVAL 12 DAY)),
(3, '海淀西二旗三室一厅次卧1900，互联网打工人首选', '北京市', '北京市', '海淀区', '西二旗智学苑小区6号楼1单元302', '13号线 西二旗', '三室一厅', '出租朝北次卧，约12平，空调暖气齐全，厨房可做饭，室友均为程序员。', 1900.00, '押一付一', 0, '作息晚睡没关系，只要不邋遢、不拖欠房租即可，偶尔一起开黑。', '2026-08', DATE_ADD(CURDATE(), INTERVAL 30 DAY), 1, NULL, 98, 12, DATE_SUB(NOW(), INTERVAL 9 DAY)),
(4, '西城陶然亭两室一厅主卧转租，近4号线', '北京市', '北京市', '西城区', '陶然亭街道黑窑厂小区3号楼2单元101', '4号线 陶然亭', '两室一厅', '出租主卧，朝南，采光极好，家具齐全可拎包入住，小区安静。', 2400.00, '押一付三', 2, '希望合租的你是女生，作息规律，安静不吵闹，教师优先。', '随时入住', DATE_ADD(CURDATE(), INTERVAL 60 DAY), 1, NULL, 210, 31, DATE_SUB(NOW(), INTERVAL 15 DAY)),
(5, '丰台角门东三室一厅单间1650，近10号线', '北京市', '北京市', '丰台区', '角门东里小区8号楼5单元601', '10号线 角门东', '三室一厅', '出租朝西单间，约10平，带书桌衣柜，公用卫生间和厨房。', 1650.00, '押一付二', 0, '我经常出差不在家，希望室友爱惜公共区域，不养宠物。', '2026-09', DATE_ADD(CURDATE(), INTERVAL 20 DAY), 1, NULL, 87, 9, DATE_SUB(NOW(), INTERVAL 7 DAY)),
(6, '望京两室一厅整租找室友，仅限女生', '北京市', '北京市', '朝阳区', '望京西园四区410号楼10层1002', '14号线 望京', '两室一厅', '出租次卧，约14平，落地窗视野好，小区安保严格，近望京SOHO。', 3100.00, '押一付三', 2, '仅限女生，不吸烟，作息规律，接受有猫。房子是我整租下来的，有房东授权。', '随时入住', DATE_ADD(CURDATE(), INTERVAL 50 DAY), 1, NULL, 342, 45, DATE_SUB(NOW(), INTERVAL 18 DAY)),
(7, '通州梨园四室一厅单间1500，性价比之王', '北京市', '北京市', '通州区', '梨园镇云景里小区2号楼3单元402', '八通线 梨园', '四室一厅', '出租朝北单间，约11平，合租室友都是年轻人，氛围好。', 1500.00, '押一付一', 0, '希望你不邋遢，晚上12点后不要大声喧哗，其他都好说。', '随时入住', DATE_ADD(CURDATE(), INTERVAL 40 DAY), 1, NULL, 76, 8, DATE_SUB(NOW(), INTERVAL 5 DAY)),
(8, '昌平回龙观三室一厅主卧1800，近13号线', '北京市', '北京市', '昌平区', '回龙观龙泽苑小区15号楼2单元801', '13号线 龙泽', '三室一厅', '出租主卧带独立卫生间，约16平，房租含水电网。', 1800.00, '押一付三', 2, '仅限女生，爱干净，偶尔聚餐AA，不接受宠物。', '2026-08', DATE_ADD(CURDATE(), INTERVAL 35 DAY), 1, NULL, 134, 17, DATE_SUB(NOW(), INTERVAL 10 DAY)),
(9, '知春路两室一厅找男室友，考研党友好', '北京市', '北京市', '海淀区', '知春路罗庄西里1号楼6单元203', '10号线 知春路', '两室一厅', '出租次卧，约12平，书桌大，适合看书学习，楼下就是地铁口。', 2600.00, '押一付三', 1, '仅限男生，不吸烟，喜欢安静，考研党或加班党优先。', '随时入住', DATE_ADD(CURDATE(), INTERVAL 55 DAY), 1, NULL, 189, 22, DATE_SUB(NOW(), INTERVAL 13 DAY)),
(2, '常营两室一厅次卧找室友（第二套房源）', '北京市', '北京市', '朝阳区', '常营中路富力阳光美居5号楼1单元1502', '6号线 常营', '两室一厅', '出租次卧，约13平，新装修，家电全新。', 2000.00, '押一付三', 2, '希望女生，整洁，作息规律。', '随时入住', DATE_ADD(CURDATE(), INTERVAL 30 DAY), 0, NULL, 0, 0, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(10, '大望路两室一厅找室友，交通便利', '北京市', '北京市', '朝阳区', '大望路金港国际1号楼8层805', '1号线 大望路', '两室一厅', '出租主卧，朝南，带衣帽间，高层视野好。', 3200.00, '押一付三', 2, '仅限女生，接受小宠物，偶尔抽烟可以但不能在室内。', '2026-08', DATE_ADD(CURDATE(), INTERVAL 30 DAY), 0, NULL, 0, 0, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(3, '石景山古城四室一厅单间1200', '北京市', '北京市', '石景山区', '古城地铁站旁小区9号楼2单元501', '1号线 古城', '四室一厅', '出租单间，约9平，简装。', 1200.00, '押一付一', 0, '不限。', '随时入住', DATE_ADD(CURDATE(), INTERVAL 30 DAY), 2, '房源照片与地址描述不符，请重新上传真实照片后再提交审核', 12, 0, DATE_SUB(NOW(), INTERVAL 6 DAY)),
(4, '苏州街两室一厅主卧转租（已找到室友）', '北京市', '北京市', '海淀区', '苏州街长远天地A座3单元402', '10号线 苏州街', '两室一厅', '出租主卧，约15平。', 2200.00, '押一付三', 2, '仅限女生。', '随时入住', DATE_ADD(CURDATE(), INTERVAL 20 DAY), 3, '发帖人主动下架：已找到室友', 45, 5, DATE_SUB(NOW(), INTERVAL 20 DAY)),
(8, '亦庄线沿线三室一厅单间1700', '北京市', '北京市', '大兴区', '亦庄鹿海园小区12号楼3单元602', '亦庄线 荣昌东街', '三室一厅', '出租朝南单间，约12平。', 1700.00, '押一付三', 0, '不限，爱干净即可。', '随时入住', DATE_SUB(CURDATE(), INTERVAL 5 DAY), 4, '帖子已过期', 66, 4, DATE_SUB(NOW(), INTERVAL 40 DAY)),
(5, '双井三室一厅次卧2100，室友都是90后', '北京市', '北京市', '朝阳区', '双井富力城D区7号楼2单元901', '7号线 双井', '三室一厅', '出租次卧，约13平，含物业取暖。', 2100.00, '押一付三', 0, '希望你随和好相处，偶尔一起做饭。', '随时入住', DATE_ADD(CURDATE(), INTERVAL 25 DAY), 1, NULL, 112, 14, DATE_SUB(NOW(), INTERVAL 3 DAY));

-- ------------------------------------------------------------
-- 帖子附件（1房源照片 2合同/授权证明）
-- ------------------------------------------------------------
INSERT INTO post_attachment (post_id, type, url) VALUES
(1, 1, '/uploads/seed/room-1.svg'), (1, 1, '/uploads/seed/room-2.svg'), (1, 2, '/uploads/seed/contract-1.svg'),
(2, 1, '/uploads/seed/room-3.svg'), (2, 2, '/uploads/seed/contract-2.svg'),
(3, 1, '/uploads/seed/room-4.svg'), (3, 1, '/uploads/seed/room-1.svg'), (3, 2, '/uploads/seed/contract-1.svg'),
(4, 1, '/uploads/seed/room-5.svg'), (4, 2, '/uploads/seed/contract-3.svg'),
(5, 1, '/uploads/seed/room-6.svg'), (5, 1, '/uploads/seed/room-2.svg'), (5, 2, '/uploads/seed/contract-2.svg'),
(6, 1, '/uploads/seed/room-7.svg'), (6, 2, '/uploads/seed/contract-1.svg'),
(7, 1, '/uploads/seed/room-8.svg'), (7, 2, '/uploads/seed/contract-3.svg'),
(8, 1, '/uploads/seed/room-3.svg'), (8, 1, '/uploads/seed/room-5.svg'), (8, 2, '/uploads/seed/contract-2.svg'),
(9, 1, '/uploads/seed/room-4.svg'), (9, 2, '/uploads/seed/contract-3.svg'),
(10, 1, '/uploads/seed/room-6.svg'), (10, 2, '/uploads/seed/contract-1.svg'),
(11, 1, '/uploads/seed/room-2.svg'), (11, 2, '/uploads/seed/contract-2.svg'),
(12, 1, '/uploads/seed/room-7.svg'), (12, 2, '/uploads/seed/contract-1.svg'),
(13, 1, '/uploads/seed/room-8.svg'), (13, 2, '/uploads/seed/contract-3.svg'),
(14, 1, '/uploads/seed/room-1.svg'), (14, 1, '/uploads/seed/room-5.svg'), (14, 2, '/uploads/seed/contract-2.svg');

-- ------------------------------------------------------------
-- 站内消息（演示会话）
-- ------------------------------------------------------------
INSERT INTO message (sender_id, receiver_id, content, is_read, create_time) VALUES
(1, 2, '你好，看到你的帖子，房间还在吗？', 1, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(2, 1, '在的，你什么时候方便看房？', 1, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(1, 2, '这周末方便吗？我可以带身份证过去。', 0, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(6, 4, '你好，请问你那边允许养猫吗？我家猫很乖。', 1, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(4, 6, '可以的，我自己也养猫，两只猫还能做个伴～', 0, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(5, 9, '兄弟，我偶尔抽根烟，你介意吗？', 1, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(9, 5, '偶尔的话没事，别在屋里抽就行。', 1, DATE_SUB(NOW(), INTERVAL 1 DAY));

-- ------------------------------------------------------------
-- 收藏
-- ------------------------------------------------------------
INSERT INTO favorite (user_id, post_id, create_time) VALUES
(1, 5, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(1, 7, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(6, 3, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(7, 1, DATE_SUB(NOW(), INTERVAL 1 DAY));

-- ------------------------------------------------------------
-- 浏览记录
-- ------------------------------------------------------------
INSERT INTO browse_history (user_id, post_id, view_time) VALUES
(1, 5, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(1, 7, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(1, 1, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(6, 3, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(6, 1, DATE_SUB(NOW(), INTERVAL 2 DAY));

-- ------------------------------------------------------------
-- 举报/投诉/反馈
-- ------------------------------------------------------------
INSERT INTO report (reporter_id, type, target_id, reason, detail, status, handle_result, handler_id, handle_time, create_time) VALUES
(8, 1, 11, '虚假房源：照片与地址描述不符', '照片里的房子明显不是石景山的房子，怀疑是盗图，请核实。', 0, NULL, NULL, NULL, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(7, 2, 3, '发布违规信息', '在帖子里宣传与合租无关的收费服务，涉嫌引流。', 0, NULL, NULL, NULL, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(9, 3, 0, '建议增加按地铁线路筛选', '现在只能按区域筛，希望能直接按地铁线路筛选房源。', 1, '已采纳建议，后续版本将支持地铁线路筛选。', 1, DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 6 DAY));

-- ------------------------------------------------------------
-- 操作日志
-- ------------------------------------------------------------
INSERT INTO operation_log (admin_id, action, target_type, target_id, detail, create_time) VALUES
(1, 'POST_REJECT', 'POST', 11, '驳回：房源照片与地址描述不符', DATE_SUB(NOW(), INTERVAL 5 DAY)),
(1, 'POST_OFFLINE', 'POST', 12, '下架：发帖人已找到室友', DATE_SUB(NOW(), INTERVAL 4 DAY)),
(1, 'REPORT_HANDLE', 'REPORT', 3, '处理：已采纳反馈建议', DATE_SUB(NOW(), INTERVAL 5 DAY));
