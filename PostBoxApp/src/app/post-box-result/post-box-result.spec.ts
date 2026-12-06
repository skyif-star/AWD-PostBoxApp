import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostBoxResult } from './post-box-result';

describe('PostBoxResult', () => {
  let component: PostBoxResult;
  let fixture: ComponentFixture<PostBoxResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostBoxResult],
    }).compileComponents();

    fixture = TestBed.createComponent(PostBoxResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
