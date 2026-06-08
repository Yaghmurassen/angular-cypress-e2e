import {
  buildAuthorRanking,
  buildStats,
  filterPosts,
  mapPostsWithAuthor,
} from './post-analytics';
import { ApiPost, ApiUser, PostViewModel } from '../models/post.model';

describe('post-analytics utils', () => {
  const users: ApiUser[] = [
    {
      id: 1,
      name: 'Leanne Graham',
      username: 'Bret',
      email: 'leanne@mail.com',
    },
    {
      id: 2,
      name: 'Ervin Howell',
      username: 'Antonette',
      email: 'ervin@mail.com',
    },
  ];

  const posts: ApiPost[] = [
    { id: 1, userId: 1, title: 'Angular tips', body: 'Signals are simple' },
    { id: 2, userId: 2, title: 'Cypress tips', body: 'Use intercept' },
    { id: 3, userId: 1, title: 'RxJS', body: 'Observables everywhere' },
  ];

  it('maps posts with author data and fallback values', () => {
    const mapped = mapPostsWithAuthor(
      [...posts, { id: 4, userId: 99, title: 'Unknown', body: 'No user' }],
      users,
    );

    expect(mapped[0].authorUsername).toBe('Bret');
    expect(mapped[3].authorName).toBe('Unknown user');
    expect(mapped[3].authorUsername).toBe('unknown');
  });

  it('filters posts by title, body and author fields', () => {
    const mapped = mapPostsWithAuthor(posts, users);

    expect(filterPosts(mapped, 'cypress')).toHaveSize(1);
    expect(filterPosts(mapped, 'bret')).toHaveSize(2);
    expect(filterPosts(mapped, '   ')).toHaveSize(3);
  });

  it('filters in a case-insensitive way', () => {
    const mapped = mapPostsWithAuthor(posts, users);

    expect(filterPosts(mapped, 'RXJS')).toHaveSize(1);
    expect(filterPosts(mapped, 'aNtOnEtTe')).toHaveSize(1);
  });

  it('builds stats from current list', () => {
    const mapped = mapPostsWithAuthor(posts, users);

    const stats = buildStats(mapped);
    expect(stats.postCount).toBe(3);
    expect(stats.authorCount).toBe(2);
    expect(stats.averageBodyLength).toBeGreaterThan(0);
  });

  it('builds top authors ranking with limit', () => {
    const mapped: PostViewModel[] = mapPostsWithAuthor(posts, users);

    const ranking = buildAuthorRanking(mapped, 1);
    expect(ranking).toHaveSize(1);
    expect(ranking[0].username).toBe('Bret');
    expect(ranking[0].postCount).toBe(2);
  });

  it('returns empty-safe stats and ranking', () => {
    expect(buildStats([])).toEqual({
      postCount: 0,
      authorCount: 0,
      averageBodyLength: 0,
    });

    expect(buildAuthorRanking([], 5)).toEqual([]);
  });
});
