import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutPeopleDetailComponent } from './about-people-detail.component';

describe('AboutPeopleDetailComponent', () => {
  let component: AboutPeopleDetailComponent;
  let fixture: ComponentFixture<AboutPeopleDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ AboutPeopleDetailComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AboutPeopleDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
