import {
  ApiPost,
  ApiUser,
  AuthorRanking,
  DashboardStats,
  PostViewModel,
} from '../models/post.model';

export function mapPostsWithAuthor(
  posts: ApiPost[],
  users: ApiUser[],
): PostViewModel[] {
  const userMap = new Map(users.map((user) => [user.id, user]));

  return posts.map((post) => {
    const user = userMap.get(post.userId);

    return {
      id: post.id,
      userId: post.userId,
      title: post.title,
      body: post.body,
      authorName: user?.name ?? 'Unknown user',
      authorUsername: user?.username ?? 'unknown',
    };
  });
}

export function filterPosts(
  posts: PostViewModel[],
  query: string,
): PostViewModel[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return posts;
  }

  return posts.filter((post) => {
    const haystack =
      `${post.title} ${post.body} ${post.authorName} ${post.authorUsername}`.toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function buildStats(posts: PostViewModel[]): DashboardStats {
  const postCount = posts.length;
  const authorCount = new Set(posts.map((post) => post.userId)).size;
  const bodyLengthTotal = posts.reduce(
    (acc, post) => acc + post.body.length,
    0,
  );

  return {
    postCount,
    authorCount,
    averageBodyLength:
      postCount > 0 ? Math.round(bodyLengthTotal / postCount) : 0,
  };
}

export function buildAuthorRanking(
  posts: PostViewModel[],
  limit = 5,
): AuthorRanking[] {
  const ranking = new Map<string, AuthorRanking>();

  posts.forEach((post) => {
    const previous = ranking.get(post.authorUsername);
    if (previous) {
      previous.postCount += 1;
      return;
    }

    ranking.set(post.authorUsername, {
      username: post.authorUsername,
      name: post.authorName,
      postCount: 1,
    });
  });

  return Array.from(ranking.values())
    .sort((a, b) => b.postCount - a.postCount)
    .slice(0, limit);
}
