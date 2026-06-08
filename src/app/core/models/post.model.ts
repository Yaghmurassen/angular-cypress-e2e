export interface ApiPost {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export interface ApiUser {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface PostViewModel {
  id: number;
  userId: number;
  title: string;
  body: string;
  authorName: string;
  authorUsername: string;
}

export interface DashboardStats {
  postCount: number;
  authorCount: number;
  averageBodyLength: number;
}

export interface AuthorRanking {
  username: string;
  name: string;
  postCount: number;
}
