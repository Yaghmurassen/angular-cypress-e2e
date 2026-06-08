import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { finalize, forkJoin } from 'rxjs';
import { PostsApiService } from '../../../core/services/posts-api.service';
import {
  buildAuthorRanking,
  buildStats,
  filterPosts,
  mapPostsWithAuthor,
} from '../../../core/utils/post-analytics';
import { PostsFilterBarComponent } from '../../../shared/molecules/posts-filter-bar/posts-filter-bar.component';
import { PostsTableComponent } from '../../../shared/organisms/posts-table/posts-table.component';
import { TopAuthorsComponent } from '../../../shared/organisms/top-authors/top-authors.component';
import { StatCardComponent } from '../../../shared/atoms/stat-card/stat-card.component';
import { PostViewModel } from '../../../core/models/post.model';

@Component({
  selector: 'app-posts-dashboard-page',
  standalone: true,
  imports: [
    DecimalPipe,
    PostsFilterBarComponent,
    PostsTableComponent,
    TopAuthorsComponent,
    StatCardComponent,
  ],
  templateUrl: './posts-dashboard-page.component.html',
  styleUrl: './posts-dashboard-page.component.scss',
})
export class PostsDashboardPageComponent {
  private readonly postsApiService = inject(PostsApiService);

  readonly allPosts = signal<PostViewModel[]>([]);
  readonly searchTerm = signal('');
  readonly loading = signal(false);
  readonly errorMessage = signal('');

  readonly filteredPosts = computed(() =>
    filterPosts(this.allPosts(), this.searchTerm()),
  );
  readonly stats = computed(() => buildStats(this.filteredPosts()));
  readonly topAuthors = computed(() =>
    buildAuthorRanking(this.filteredPosts()),
  );

  constructor() {
    this.loadData();
  }

  loadData(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    forkJoin({
      users: this.postsApiService.getUsers(),
      posts: this.postsApiService.getPosts(),
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: ({ users, posts }) => {
          this.allPosts.set(mapPostsWithAuthor(posts, users));
        },
        error: () => {
          this.errorMessage.set(
            'Erreur de chargement API. Verifie le reseau et reessaie.',
          );
        },
      });
  }

  setSearchTerm(value: string): void {
    this.searchTerm.set(value);
  }
}
