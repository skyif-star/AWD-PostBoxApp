import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FormGroup, FormBuilder, Validators} from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-search-post-box',
  styleUrl: './search-post-box.css',
  templateUrl: './search-post-box.html',
})
export class SearchPostBox {
  SearchPostBoxForm: FormGroup;

  constructor(fb: FormBuilder){
    this.SearchPostBoxForm = fb.group(
      {'PostBoxName': ['', Validators.required]}
    );
  }

    onSubmit(formValue: any): void {
    console.log(formValue);
  }
//hardcoded data
  results = [
    { id: 1, boxNumber: '1', streetName: '21-23 Chatham Road South / Mody Road', district: 'Yau Tsim Mong', region: 'KOWLOON', weekday: '15:00', saturday: '15:00', lat: '22.29741', lng: '114.17542' },
    { id: 2, boxNumber: '10', streetName: 'Paterson Street / Yee Wo Street', district: 'Wan Chai', region: 'HONG KONG', weekday: '15:00', saturday: '15:00', lat: '22.28000', lng: '114.18000' },
    { id: 3, boxNumber: '10', streetName: 'Yuk Shek House, Ping Shek Estate', district: 'Kwun Tong', region: 'KOWLOON', weekday: '12:00', saturday: '12:00', lat: '22.33000', lng: '114.21000' },
    { id: 4, boxNumber: '024A', streetName: 'Central Building, Pedder Street', district: 'Central and Western', region: 'HONG KONG', weekday: '15:00', saturday: '15:00', lat: '22.28100', lng: '114.15800' }
  ];

  // 2. STORE THE SELECTED ITEM HERE
  selectedItem: any = this.results[0];

  // 3. THE CLICK FUNCTION
  selectItem(item: any) {
    this.selectedItem = item;
  
  }



  

}
