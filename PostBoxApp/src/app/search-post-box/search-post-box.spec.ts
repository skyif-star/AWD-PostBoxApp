import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchPostBox } from './search-post-box';

describe('SearchPostBox', () => {
  let component: SearchPostBox;
  let fixture: ComponentFixture<SearchPostBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchPostBox],
    }).compileComponents();

    fixture = TestBed.createComponent(SearchPostBox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
