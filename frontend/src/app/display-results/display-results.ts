import { Component, EventEmitter, Input, Output } from '@angular/core';
import { StreetBox } from '../street-box.model';

@Component({
  selector: 'app-display-results',
  imports: [],
  templateUrl: './display-results.html',
  styleUrl: './display-results.css',
})
export class DisplayResults {
  @Input() boxes: StreetBox[] = [];
  @Input() selectedId: number | null = null;
  @Input() loading = false;

  @Output() selectEvent = new EventEmitter<StreetBox>();

  select(box: StreetBox): void {
    this.selectEvent.emit(box);
  }
}