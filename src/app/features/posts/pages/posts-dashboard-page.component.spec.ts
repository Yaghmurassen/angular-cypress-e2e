import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { PostsDashboardPageComponent } from './posts-dashboard-page.component';
import { PostsApiService } from '../../../core/services/posts-api.service';

describe('PostsDashboardPageComponent', () => {
  const users = [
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

  const posts = [
    {
      id: 1,
      userId: 1,
      title: 'Angular patterns',
      body: 'Signals and standalone',
    },
    { id: 2, userId: 2, title: 'Cypress', body: 'E2E tests with intercept' },
    { id: 3, userId: 1, title: 'Observables', body: 'Streams and operators' },
  ];

  let apiSpy: jasmine.SpyObj<PostsApiService>;

  beforeEach(() => {
    apiSpy = jasmine.createSpyObj<PostsApiService>('PostsApiService', [
      'getUsers',
      'getPosts',
    ]);
  });

  it('loads, maps and computes data on init', () => {
    apiSpy.getUsers.and.returnValue(of(users));
    apiSpy.getPosts.and.returnValue(of(posts));

    TestBed.configureTestingModule({
      imports: [PostsDashboardPageComponent],
      providers: [{ provide: PostsApiService, useValue: apiSpy }],
    });

    const fixture = TestBed.createComponent(PostsDashboardPageComponent);
    const component = fixture.componentInstance;

    expect(component.loading()).toBeFalse();
    expect(component.errorMessage()).toBe('');
    expect(component.allPosts()).toHaveSize(3);
    expect(component.stats().postCount).toBe(3);
    expect(component.stats().authorCount).toBe(2);
    expect(component.topAuthors()[0].username).toBe('Bret');
  });

  it('updates filtered data when search term changes', () => {
    apiSpy.getUsers.and.returnValue(of(users));
    apiSpy.getPosts.and.returnValue(of(posts));

    TestBed.configureTestingModule({
      imports: [PostsDashboardPageComponent],
      providers: [{ provide: PostsApiService, useValue: apiSpy }],
    });

    const fixture = TestBed.createComponent(PostsDashboardPageComponent);
    const component = fixture.componentInstance;

    component.setSearchTerm('cypress');

    expect(component.filteredPosts()).toHaveSize(1);
    expect(component.filteredPosts()[0].title).toContain('Cypress');
  });

  it('exposes an explicit error message when API fails', () => {
    apiSpy.getUsers.and.returnValue(throwError(() => new Error('users error')));
    apiSpy.getPosts.and.returnValue(throwError(() => new Error('posts error')));

    TestBed.configureTestingModule({
      imports: [PostsDashboardPageComponent],
      providers: [{ provide: PostsApiService, useValue: apiSpy }],
    });

    const fixture = TestBed.createComponent(PostsDashboardPageComponent);
    const component = fixture.componentInstance;

    expect(component.loading()).toBeFalse();
    expect(component.allPosts()).toHaveSize(0);
    expect(component.errorMessage()).toContain('Erreur de chargement API');
  });

  it('recovers from error on a subsequent successful reload', () => {
    apiSpy.getUsers.and.returnValues(
      throwError(() => new Error('users error')),
      of(users),
    );
    apiSpy.getPosts.and.returnValues(
      throwError(() => new Error('posts error')),
      of(posts),
    );

    TestBed.configureTestingModule({
      imports: [PostsDashboardPageComponent],
      providers: [{ provide: PostsApiService, useValue: apiSpy }],
    });

    const fixture = TestBed.createComponent(PostsDashboardPageComponent);
    const component = fixture.componentInstance;

    expect(component.errorMessage()).toContain('Erreur de chargement API');

    component.loadData();

    expect(component.errorMessage()).toBe('');
    expect(component.allPosts()).toHaveSize(3);
    expect(component.stats().postCount).toBe(3);
  });
});
