import { Component, EventEmitter, Input, Output, inject, signal, OnInit  } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { DISTRICTS, REGIONS } from '../region-data';
import { EMPTY_CRITERIA, SearchCriteria } from '../street-box.model';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-search-box',
  imports: [ReactiveFormsModule],
  templateUrl: './search-box.html',
  styleUrl: './search-box.css',
})
export class SearchBox implements OnInit  {
  @Output() searchEvent = new EventEmitter<SearchCriteria>();
  @Input() loading = false;
  

  private fb = inject(FormBuilder);
  private http = inject(HttpClient);

  readonly regions = REGIONS;
  readonly region = signal('');

  DISTRICTS = signal([])
  REGIONS = signal([])
  WEEKDAYBEFORE = signal([])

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

 ngOnInit(): void {
    this.loadDistricts();
    this.loadRegions(); 
    this.loadgetWeekdayBefore();
  }

  private loadDistricts(): void {
    let url = "http://localhost/GetData/getDistrict.php";

    this.http.get(url).subscribe({
        next: (res: any) => {
          if (res['status'] == 'success') {
            this.DISTRICTS.set(JSON.parse(res['DISTRICTS']));
            console.log('Districts:', this.DISTRICTS());
          } else {
            // Fixed the quote syntax so it shows the actual error
            alert(`Failed to get districts\n${res['errcode']}\n${res['errmsg']}`);
          }
        },
        error: (err) => {
             console.error(err);
             alert("Failed to call server API for districts");
        }
    })
  }

  private loadRegions(): void {
   
    let url = "http://localhost/GetData/getRegions.php";

    this.http.get(url).subscribe({
        next: (res: any) => {
          if (res['status'] == 'success') {
            this.REGIONS.set(JSON.parse(res['REGIONS']));
            console.log('Regions:', this.REGIONS());
          } else {
            alert(`Failed to get regions\n${res['errcode']}\n${res['errmsg']}`);
          }
        },
        error: (err) => {
             console.error(err);
             alert("Failed to call server API for regions");
        }
    })
  }

  private loadgetWeekdayBefore(): void {
    let url = "http://localhost/GetData/getWeekdayBefore.php";

    this.http.get(url).subscribe({
        next: (res: any) => {
          if (res['status'] == 'success') {
         
            this.WEEKDAYBEFORE.set(JSON.parse(res['weekdayBefore']));
            console.log('Times:', this.WEEKDAYBEFORE());
          } else {
            alert(`Failed to get times\n${res['errcode']}\n${res['errmsg']}`);
          }
        },
        error: (err) => {
             console.error(err);
             alert("Failed to call server API for times");
        }
    })
  }

}