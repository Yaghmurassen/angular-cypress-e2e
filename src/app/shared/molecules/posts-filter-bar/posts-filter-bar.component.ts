import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SearchInputComponent } from '../../atoms/search-input/search-input.component';

@Component({
  selector: 'app-posts-filter-bar',
  standalone: true,
  imports: [SearchInputComponent],
  templateUrl: './posts-filter-bar.component.html',
  styleUrl: './posts-filter-bar.component.scss',
})
export class PostsFilterBarComponent {
  @Input() searchValue = '';
  @Output() searchChange = new EventEmitter<string>();
  @Output() refresh = new EventEmitter<void>();
}
