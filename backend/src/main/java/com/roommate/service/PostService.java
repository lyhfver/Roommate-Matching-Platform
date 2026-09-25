package com.roommate.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import com.roommate.common.BizException;
import com.roommate.common.PageResult;
import com.roommate.common.ResultCode;
import com.roommate.common.constant.AttachmentType;
import com.roommate.common.constant.PostStatus;
import com.roommate.dto.request.PostCreateRequest;
import com.roommate.dto.request.PostQueryRequest;
import com.roommate.dto.vo.MatchVO;
import com.roommate.dto.vo.PostVO;
import com.roommate.dto.vo.PosterVO;
import com.roommate.dto.vo.TagVO;
import com.roommate.entity.Favorite;
import com.roommate.entity.Post;
import com.roommate.entity.PostAttachment;
import com.roommate.entity.TagDict;
import com.roommate.entity.User;
import com.roommate.entity.UserTag;
import com.roommate.mapper.FavoriteMapper;
import com.roommate.mapper.PostAttachmentMapper;
import com.roommate.mapper.PostMapper;
import com.roommate.mapper.TagDictMapper;
import com.roommate.mapper.UserMapper;
import com.roommate.mapper.UserTagMapper;
import com.roommate.matching.MatchService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;

/**
 * 帖子服务：发布、筛选、详情、编辑、下架
 */
@Service
@RequiredArgsConstructor
public class PostService {

    private static final String URL_PREFIX = "/uploads/";

    private final PostMapper postMapper;
    private final PostAttachmentMapper attachmentMapper;
    private final UserMapper userMapper;
    private final UserTagMapper userTagMapper;
    private final TagDictMapper tagDictMapper;
    private final FavoriteMapper favoriteMapper;
    private final MatchService matchService;

    // ==================== 发布 / 编辑 / 下架 ====================

    /**
     * 发布帖子：入库状态为「待审核」，审核通过后公开展示
     */
    @Transactional
    public PostVO create(Long userId, PostCreateRequest req) {
        validate(req);
        Post post = new Post();
        applyRequest(post, req);
        post.setUserId(userId);
        post.setStatus(PostStatus.PENDING);
        post.setViewCount(0);
        post.setFavoriteCount(0);
        postMapper.insert(post);
        saveAttachments(post.getId(), req);
        return detail(post.getId(), userId);
    }

    /**
     * 编辑帖子：本人可编辑，编辑后重新进入待审核
     */
    @Transactional
    public PostVO update(Long userId, Long postId, PostCreateRequest req) {
        validate(req);
        Post post = requirePost(postId);
        checkOwner(userId, post);
        if (post.getStatus() == PostStatus.OFFLINE || post.getStatus() == PostStatus.EXPIRED) {
            throw new BizException("已下架/已过期的帖子不可编辑，请重新发布");
        }
        applyRequest(post, req);
        post.setStatus(PostStatus.PENDING);
        post.setRejectReason(null);
        postMapper.updateById(post);
        // 附件全量替换
        attachmentMapper.delete(new LambdaQueryWrapper<PostAttachment>()
                .eq(PostAttachment::getPostId, postId));
        saveAttachments(postId, req);
        return detail(postId, userId);
    }

    /**
     * 发帖人主动下架
     */
    @Transactional
    public void offline(Long userId, Long postId) {
        Post post = requirePost(postId);
        checkOwner(userId, post);
        if (post.getStatus() != PostStatus.ACTIVE && post.getStatus() != PostStatus.PENDING) {
            throw new BizException("当前状态不可下架");
        }
        post.setStatus(PostStatus.OFFLINE);
        post.setRejectReason("发帖人主动下架");
        postMapper.updateById(post);
    }

    // ==================== 查询 ====================

    /**
     * 公开列表：多维筛选 + 标签 AND 组合筛选 + 排序（时间/匹配度）
     */
    public PageResult<PostVO> page(PostQueryRequest query, Long viewerId) {
        int pageNum = Math.max(1, query.getPage() == null ? 1 : query.getPage());
        int pageSize = Math.min(50, Math.max(1, query.getSize() == null ? 10 : query.getSize()));

        boolean byMatch = "match".equals(query.getSort()) && viewerId != null;
        Integer viewerGender = viewerId == null ? null : viewerGenderOf(viewerId);
        if (byMatch) {
            // 匹配度排序：取全部符合筛选条件的帖子，按匹配度降序后手动分页
            List<Post> all = postMapper.selectList(buildWrapper(query));
            all.sort(Comparator.comparing(Post::getCreateTime).reversed());
            List<PostVO> vos = assemble(all, viewerId, viewerGender, false);
            vos.sort(Comparator.comparingInt((PostVO vo) -> vo.getMatch() == null ? -1 : vo.getMatch().getTotal())
                    .reversed());
            int from = Math.min((pageNum - 1) * pageSize, vos.size());
            int to = Math.min(from + pageSize, vos.size());
            List<PostVO> records = vos.isEmpty() ? List.of() : vos.subList(from, to);
            return PageResult.of(vos.size(), pageNum, pageSize, records);
        }

        Page<Post> p = postMapper.selectPage(new Page<>(pageNum, pageSize), buildWrapper(query));
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(),
                assemble(p.getRecords(), viewerId, viewerGender, false));
    }

    /**
     * 查看某用户发布的帖子（公开列表，仅「招募中」状态，供私信/主页等场景使用）
     */
    public PageResult<PostVO> pageByUser(Long targetUserId, Long viewerId, int pageNum, int pageSize) {
        Page<Post> p = postMapper.selectPage(new Page<>(pageNum, pageSize),
                new LambdaQueryWrapper<Post>()
                        .eq(Post::getUserId, targetUserId)
                        .eq(Post::getStatus, PostStatus.ACTIVE)
                        .orderByDesc(Post::getCreateTime));
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(),
                assembleForExternal(p.getRecords(), viewerId));
    }

    /**
     * 我的帖子
     */
    public PageResult<PostVO> mine(Long userId, Integer status, int pageNum, int pageSize) {
        LambdaQueryWrapper<Post> w = new LambdaQueryWrapper<Post>()
                .eq(Post::getUserId, userId)
                .orderByDesc(Post::getCreateTime);
        if (status != null) {
            w.eq(Post::getStatus, status);
        }
        Page<Post> p = postMapper.selectPage(new Page<>(pageNum, pageSize), w);
        return PageResult.of(p.getTotal(), p.getCurrent(), p.getSize(),
                assemble(p.getRecords(), userId, null, true));
    }

    /**
     * 帖子详情：浏览量 +1，登录用户记录浏览历史
     */
    @Transactional
    public PostVO detail(Long postId, Long viewerId) {
        Post post = requirePost(postId);
        boolean visible = post.getStatus() == PostStatus.ACTIVE
                || (viewerId != null && viewerId.equals(post.getUserId()));
        if (!visible) {
            throw new BizException(ResultCode.NOT_FOUND, "帖子不存在或已下架");
        }
        if (post.getStatus() == PostStatus.ACTIVE) {
            post.setViewCount(post.getViewCount() + 1);
            postMapper.updateById(post);
        }
        Integer viewerGender = viewerId == null ? null : viewerGenderOf(viewerId);
        return assemble(List.of(post), viewerId, viewerGender, true).get(0);
    }

    /**
     * 活跃帖子 Top（后台统计用）
     */
    public List<PostVO> topPosts(int limit) {
        List<Post> posts = postMapper.selectList(new LambdaQueryWrapper<Post>()
                .eq(Post::getStatus, PostStatus.ACTIVE)
                .orderByDesc(Post::getViewCount)
                .last("LIMIT " + Math.min(50, Math.max(1, limit))));
        return assemble(posts, null, null, false);
    }

    public Post requirePost(Long postId) {
        Post post = postMapper.selectById(postId);
        if (post == null) {
            throw new BizException(ResultCode.NOT_FOUND, "帖子不存在");
        }
        return post;
    }

    /**
     * 对外组装（收藏/浏览记录等场景复用）
     */
    public List<PostVO> assembleForExternal(List<Post> posts, Long viewerId) {
        Integer viewerGender = viewerId == null ? null : viewerGenderOf(viewerId);
        return assemble(posts, viewerId, viewerGender, false);
    }

    /**
     * 管理端查看任意帖子详情（不受可见性限制）
     */
    public PostVO adminDetail(Long postId) {
        Post post = requirePost(postId);
        return assemble(List.of(post), null, null, true).get(0);
    }

    // ==================== 私有方法 ====================

    private void validate(PostCreateRequest req) {
        if (req.getGenderRequirement() != null && (req.getGenderRequirement() < 0 || req.getGenderRequirement() > 2)) {
            throw new BizException("性别要求参数不正确");
        }
        if (req.getRent().compareTo(new BigDecimal("200000")) > 0) {
            throw new BizException("月租金超出合理范围");
        }
        for (String url : req.getRoomImages()) {
            checkImageUrl(url);
        }
        for (String url : req.getContractImages()) {
            checkImageUrl(url);
        }
    }

    private void checkImageUrl(String url) {
        if (!StringUtils.hasText(url) || !url.startsWith(URL_PREFIX)) {
            throw new BizException("图片地址不合法，请重新上传");
        }
    }

    private void applyRequest(Post post, PostCreateRequest req) {
        post.setTitle(req.getTitle().trim());
        post.setProvince(req.getProvince().trim());
        post.setCity(req.getCity().trim());
        post.setDistrict(req.getDistrict().trim());
        post.setAddress(req.getAddress().trim());
        post.setMetroLine(req.getMetroLine());
        post.setHouseType(req.getHouseType().trim());
        post.setRoomDesc(req.getRoomDesc().trim());
        post.setRent(req.getRent());
        post.setDepositType(req.getDepositType().trim());
        post.setGenderRequirement(req.getGenderRequirement() == null ? 0 : req.getGenderRequirement());
        post.setRoommateExpectation(req.getRoommateExpectation());
        post.setMoveInTime(StringUtils.hasText(req.getMoveInTime()) ? req.getMoveInTime().trim() : "随时");
        post.setValidUntil(LocalDate.now().plusDays(req.getValidDays()));
    }

    private void saveAttachments(Long postId, PostCreateRequest req) {
        for (String url : req.getRoomImages()) {
            insertAttachment(postId, AttachmentType.ROOM_IMAGE, url);
        }
        for (String url : req.getContractImages()) {
            insertAttachment(postId, AttachmentType.CONTRACT_IMAGE, url);
        }
    }

    private void insertAttachment(Long postId, int type, String url) {
        PostAttachment attachment = new PostAttachment();
        attachment.setPostId(postId);
        attachment.setType(type);
        attachment.setUrl(url);
        attachmentMapper.insert(attachment);
    }

    private void checkOwner(Long userId, Post post) {
        if (!post.getUserId().equals(userId)) {
            throw new BizException(ResultCode.FORBIDDEN, "只能操作自己的帖子");
        }
    }

    /**
     * 组装列表查询条件（仅公开「招募中」帖子）
     */
    private LambdaQueryWrapper<Post> buildWrapper(PostQueryRequest query) {
        LambdaQueryWrapper<Post> w = new LambdaQueryWrapper<>();
        w.eq(Post::getStatus, PostStatus.ACTIVE);

        if (StringUtils.hasText(query.getKeyword())) {
            String kw = query.getKeyword().trim();
            w.and(x -> x.like(Post::getTitle, kw)
                    .or().like(Post::getDistrict, kw)
                    .or().like(Post::getAddress, kw));
        }
        if (query.getMinRent() != null) {
            w.ge(Post::getRent, query.getMinRent());
        }
        if (query.getMaxRent() != null) {
            w.le(Post::getRent, query.getMaxRent());
        }
        if (StringUtils.hasText(query.getProvince())) {
            w.eq(Post::getProvince, query.getProvince().trim());
        }
        if (StringUtils.hasText(query.getCity())) {
            w.eq(Post::getCity, query.getCity().trim());
        }
        if (StringUtils.hasText(query.getDistrict())) {
            w.eq(Post::getDistrict, query.getDistrict().trim());
        }
        if (StringUtils.hasText(query.getMetroLine())) {
            w.like(Post::getMetroLine, query.getMetroLine());
        }
        if (query.getGenderReq() != null && query.getGenderReq() >= 0 && query.getGenderReq() <= 2) {
            w.eq(Post::getGenderRequirement, query.getGenderReq());
        }
        if (StringUtils.hasText(query.getMoveInTime())) {
            String move = query.getMoveInTime().trim();
            if ("随时".equals(move)) {
                w.eq(Post::getMoveInTime, move);
            } else {
                w.likeRight(Post::getMoveInTime, move);
            }
        }
        // 多标签 AND 组合筛选：帖子发帖人必须同时拥有全部所选标签
        if (query.getTagIds() != null && !query.getTagIds().isEmpty()) {
            List<Long> tagIds = query.getTagIds().stream().distinct().toList();
            String sub = "SELECT user_id FROM user_tag WHERE tag_id IN ("
                    + tagIds.stream().map(String::valueOf).collect(Collectors.joining(","))
                    + ") GROUP BY user_id HAVING COUNT(DISTINCT tag_id) = " + tagIds.size();
            w.inSql(Post::getUserId, sub);
        }
        w.orderByDesc(Post::getCreateTime);
        return w;
    }

    /**
     * 组装帖子视图（含发帖人、标签、附件、匹配度、收藏状态）
     */
    private List<PostVO> assemble(List<Post> posts, Long viewerId, Integer viewerGender, boolean full) {
        if (posts.isEmpty()) {
            return List.of();
        }
        List<Long> postIds = posts.stream().map(Post::getId).toList();
        List<Long> posterIds = posts.stream().map(Post::getUserId).distinct().toList();

        Map<Long, User> users = userMapper.selectBatchIds(posterIds).stream()
                .collect(Collectors.toMap(User::getId, Function.identity()));
        Map<Long, Map<String, TagDict>> posterTags = loadPosterTags(posterIds);
        Map<Long, List<PostAttachment>> attachments = attachmentMapper.selectList(
                        new LambdaQueryWrapper<PostAttachment>().in(PostAttachment::getPostId, postIds))
                .stream().collect(Collectors.groupingBy(PostAttachment::getPostId));
        Set<Long> favoritedIds = viewerId == null ? Set.of() : favoriteMapper.selectList(
                        new LambdaQueryWrapper<Favorite>()
                                .eq(Favorite::getUserId, viewerId)
                                .in(Favorite::getPostId, postIds))
                .stream().map(Favorite::getPostId).collect(Collectors.toSet());

        List<PostVO> result = new ArrayList<>();
        for (Post post : posts) {
            User poster = users.get(post.getUserId());
            Map<String, TagDict> tags = posterTags.getOrDefault(post.getUserId(), Map.of());
            List<PostAttachment> atts = attachments.getOrDefault(post.getId(), List.of());
            List<String> roomImages = atts.stream()
                    .filter(a -> a.getType() == AttachmentType.ROOM_IMAGE)
                    .map(PostAttachment::getUrl).toList();
            List<String> contractImages = atts.stream()
                    .filter(a -> a.getType() == AttachmentType.CONTRACT_IMAGE)
                    .map(PostAttachment::getUrl).toList();

            MatchVO match = null;
            if (viewerId != null && !viewerId.equals(post.getUserId())) {
                match = matchService.getMatch(viewerId, post.getUserId(),
                        post.getGenderRequirement(), viewerGender);
            }

            PostVO vo = PostVO.builder()
                    .id(post.getId())
                    .title(post.getTitle())
                    .city(post.getCity())
                    .province(post.getProvince())
                    .district(post.getDistrict())
                    .address(post.getAddress())
                    .metroLine(post.getMetroLine())
                    .houseType(post.getHouseType())
                    .roomDesc(post.getRoomDesc())
                    .rent(post.getRent())
                    .depositType(post.getDepositType())
                    .genderRequirement(post.getGenderRequirement())
                    .roommateExpectation(post.getRoommateExpectation())
                    .moveInTime(post.getMoveInTime())
                    .validUntil(post.getValidUntil() == null ? null : post.getValidUntil().toString())
                    .status(post.getStatus())
                    .statusName(PostStatus.nameOf(post.getStatus()))
                    .rejectReason(post.getRejectReason())
                    .viewCount(post.getViewCount())
                    .favoriteCount(post.getFavoriteCount())
                    .createTime(post.getCreateTime())
                    .isOwner(viewerId != null && viewerId.equals(post.getUserId()))
                    .favorited(favoritedIds.contains(post.getId()))
                    .coverUrl(roomImages.isEmpty() ? null : roomImages.get(0))
                    .roomImages(full ? roomImages : null)
                    .contractImages(full ? contractImages : null)
                    .poster(buildPoster(poster, tags))
                    .match(match)
                    .build();
            result.add(vo);
        }
        return result;
    }

    /**
     * 批量加载发帖人标签：user_tag → tag_dict，按用户分组
     */
    private Map<Long, Map<String, TagDict>> loadPosterTags(List<Long> userIds) {
        Map<Long, Map<String, TagDict>> result = new HashMap<>();
        List<UserTag> userTags = userTagMapper.selectList(
                new LambdaQueryWrapper<UserTag>().in(UserTag::getUserId, userIds));
        if (userTags.isEmpty()) {
            return result;
        }
        List<Long> tagIds = userTags.stream().map(UserTag::getTagId).distinct().toList();
        Map<Long, TagDict> tagMap = tagDictMapper.selectBatchIds(tagIds).stream()
                .collect(Collectors.toMap(TagDict::getId, Function.identity()));
        for (UserTag ut : userTags) {
            TagDict tag = tagMap.get(ut.getTagId());
            if (tag != null) {
                result.computeIfAbsent(ut.getUserId(), k -> new HashMap<>()).put(tag.getDimension(), tag);
            }
        }
        return result;
    }

    private Integer viewerGenderOf(Long viewerId) {
        User viewer = userMapper.selectById(viewerId);
        return viewer == null ? null : viewer.getGender();
    }

    private PosterVO buildPoster(User poster, Map<String, TagDict> tags) {
        if (poster == null) {
            return null;
        }
        List<TagVO> tagVOs = tags.values().stream()
                .sorted(Comparator.comparing(TagDict::getDimension))
                .map(TagVO::of)
                .toList();
        return new PosterVO(poster.getId(), poster.getNickname(), poster.getAvatar(),
                poster.getGender(), poster.getRealNameVerified(), poster.getBio(), tagVOs);
    }
}
