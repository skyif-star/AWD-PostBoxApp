import { Component, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { SearchBox } from './search-box/search-box';
import { DisplayResults } from './display-results/display-results';
import { BoxDetail } from './box-detail/box-detail';
import { CreateModal } from './create-modal/create-modal';
import { EditModal } from './edit-modal/edit-modal';
import { DeleteModal } from './delete-modal/delete-modal';
import { BoxService } from './box.service';
import { EMPTY_CRITERIA, SearchCriteria, StreetBox } from './street-box.model';

@Component({
  selector: 'app-root',
  imports: [SearchBox, DisplayResults, BoxDetail],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly service = inject(BoxService);
  private readonly dialog = inject(MatDialog);

  readonly results = signal<StreetBox[]>([]);
  readonly selected = signal<StreetBox | null>(null);
  readonly selectedId = computed(() => {
    const box = this.selected();
    return box ? box.id : null;
  });
  readonly loading = signal(false);
  readonly errorMessage = signal('');

  private criteria: SearchCriteria = { ...EMPTY_CRITERIA };

  constructor() {
    this.runSearch(this.criteria);
  }

  onSearch(criteria: SearchCriteria): void {
    this.criteria = criteria;
    this.runSearch(criteria);
  }

  onSelect(box: StreetBox): void {
    this.selected.set(box);
  }

  openCreate(): void {
    this.dialog
      .open(CreateModal, { width: '660px', maxWidth: '92vw', panelClass: 'pb-dialog' })
      .afterClosed()
      .subscribe((changed) => {
        if (changed) {
          this.runSearch(this.criteria);
        }
      });
  }

  openEdit(box: StreetBox): void {
    this.dialog
      .open(EditModal, { width: '660px', maxWidth: '92vw', panelClass: 'pb-dialog', data: box })
      .afterClosed()
      .subscribe((changed) => {
        if (changed) {
          this.runSearch(this.criteria);
        }
      });
  }

  openDelete(box: StreetBox): void {
    this.dialog
      .open(DeleteModal, { width: '520px', maxWidth: '92vw', panelClass: 'pb-dialog', data: box })
      .afterClosed()
      .subscribe((changed) => {
        if (changed) {
          this.runSearch(this.criteria);
        }
      });
  }

  private runSearch(criteria: SearchCriteria): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.service.search(criteria).subscribe({
      next: (list) => {
        const filtered = this.applyLocalFilters(list, criteria);
        this.results.set(filtered);
        this.loading.set(false);

        const current = this.selected();
        const stillVisible = current ? filtered.find((b) => b.id === current.id) : undefined;
        this.selected.set(stillVisible ?? (filtered.length > 0 ? filtered[0] : null));
      },
      error: (err: unknown) => {
        this.loading.set(false);
        this.results.set([]);
        this.selected.set(null);
        this.errorMessage.set(this.describeError(err));
      },
    });
  }

  private describeError(err: unknown): string {
    const http = err as HttpErrorResponse;
    if (http && typeof http.status === 'number' && http.status > 0) {
      return (
        'The API returned HTTP ' +
        http.status +
        '. Check that the Express server is running and that proxy.conf.json points at it.'
      );
    }
    if (err instanceof Error && err.message && !err.message.startsWith('Http failure')) {
      return err.message;
    }
    return 'Unable to reach the API. Is the Express server running on port 8888?';
  }

  /** Apply client-side criteria that the API cannot combine with an all-region search. */
  private applyLocalFilters(list: StreetBox[], criteria: SearchCriteria): StreetBox[] {
    const keyword = (criteria.keyword ?? '').trim().toLowerCase();
    return list.filter((box) => {
      if (criteria.districtEN && box.districtEN !== criteria.districtEN) {
        return false;
      }
      if (criteria.weekdayBefore && box.weekdayCollectionTime > criteria.weekdayBefore) {
        return false;
      }
      if (!keyword) {
        return true;
      }
      const haystack = [
        box.boxNo,
        box.locationEN,
        box.locationTC,
        box.districtEN,
        box.districtTC,
        box.regionEN,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(keyword);
    });
  }
}