import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoSComponent } from './todo-s.component';

describe('TodoSComponent', () => {
  let component: TodoSComponent;
  let fixture: ComponentFixture<TodoSComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TodoSComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoSComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
