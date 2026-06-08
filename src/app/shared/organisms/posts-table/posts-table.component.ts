import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { PostViewModel } from '../../../core/models/post.model';

@Component({
  selector: 'app-posts-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './posts-table.component.html',
  styleUrl: './posts-table.component.scss',
})
export class PostsTableComponent {
  @Input() posts: PostViewModel[] = [];
  @Input() loading = false;
}
