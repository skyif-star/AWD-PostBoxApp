import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModifyModal } from './modify-modal';

describe('ModifyModal', () => {
  let component: ModifyModal;
  let fixture: ComponentFixture<ModifyModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModifyModal],
    }).compileComponents();

    fixture = TestBed.createComponent(ModifyModal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
