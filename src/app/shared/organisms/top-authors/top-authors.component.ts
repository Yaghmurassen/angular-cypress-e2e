import { Component, Input } from '@angular/core';
import { AuthorRanking } from '../../../core/models/post.model';

@Component({
  selector: 'app-top-authors',
  standalone: true,
  templateUrl: './top-authors.component.html',
  styleUrl: './top-authors.component.scss',
})
export class TopAuthorsComponent {
  @Input() authors: AuthorRanking[] = [];
}
