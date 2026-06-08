import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { PostsApiService } from './posts-api.service';

describe('PostsApiService', () => {
  let service: PostsApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(PostsApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('requests posts from REST endpoint', () => {
    const mockPosts = [{ id: 1, userId: 1, title: 'A', body: 'B' }];

    service.getPosts().subscribe((posts) => {
      expect(posts).toEqual(mockPosts);
    });

    const req = httpMock.expectOne(
      'https://jsonplaceholder.typicode.com/posts',
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockPosts);
  });

  it('requests users from REST endpoint', () => {
    const mockUsers = [
      { id: 1, name: 'Leanne', username: 'Bret', email: 'x@y.com' },
    ];

    service.getUsers().subscribe((users) => {
      expect(users).toEqual(mockUsers);
    });

    const req = httpMock.expectOne(
      'https://jsonplaceholder.typicode.com/users',
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers);
  });

  it('propagates HTTP errors to callers', () => {
    let statusCode: number | undefined;

    service.getPosts().subscribe({
      next: () => fail('Expected request to fail'),
      error: (error) => {
        statusCode = error.status;
      },
    });

    const req = httpMock.expectOne(
      'https://jsonplaceholder.typicode.com/posts',
    );
    req.flush(
      { message: 'server error' },
      { status: 500, statusText: 'Server Error' },
    );

    expect(statusCode).toBe(500);
  });
});
