import { Component, EventEmitter, Input, Output } from '@angular/core';
import { StreetBox } from '../street-box.model';

@Component({
  selector: 'app-box-detail',
  imports: [],
  templateUrl: './box-detail.html',
  styleUrl: './box-detail.css',
})
export class BoxDetail {
  @Input() box: StreetBox | null = null;

  @Output() editEvent = new EventEmitter<StreetBox>();
  @Output() deleteEvent = new EventEmitter<StreetBox>();
}