import { Component, EventEmitter, Input, Output, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EMPTY_CRITERIA, SearchCriteria } from '../street-box.model';

@Component({
  selector: 'app-search-box',
  imports: [ReactiveFormsModule],
  templateUrl: './search-box.html',
  styleUrl: './search-box.css',
})
export class SearchBox {
  @Output() searchEvent = new EventEmitter<SearchCriteria>();
  @Input() loading = false;
  @Input() regions: string[] = [];
  @Input() districts: string[] = [];
  @Input() weekdayBeforeOptions: string[] = [];

  private fb = inject(FormBuilder);

  readonly region = signal('');

  /** Prevents several emissions while reset() rewrites every control at once. */
  private suspend = false;

  readonly form = this.fb.group({
    regionEN: [''],
    districtEN: [''],
    weekdayBefore: [''],
    keyword: [''],
  });

  constructor() {
    const auto = () => {
      if (!this.suspend) {
        this.emit();
      }
    };
    this.form.controls.regionEN.valueChanges.subscribe(auto);
    this.form.controls.districtEN.valueChanges.subscribe(auto);
    this.form.controls.weekdayBefore.valueChanges.subscribe(auto);
  }

  selectRegion(en: string): void {
    this.region.set(en);
    this.form.controls.regionEN.setValue(en);
  }

  /** Called by the search field (Enter) and by the reset button. */
  emit(): void {
    const v = this.form.getRawValue();
    this.searchEvent.emit({
      regionEN: v.regionEN ?? '',
      districtEN: v.districtEN ?? '',
      weekdayBefore: v.weekdayBefore ?? '',
      keyword: v.keyword ?? '',
    });
  }

  reset(): void {
    this.suspend = true;
    this.region.set('');
    this.form.reset(EMPTY_CRITERIA);
    this.suspend = false;
    this.emit();
  }

}