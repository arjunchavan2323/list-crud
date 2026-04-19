import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { itodo } from '../component/model/todo';

@Component({
  selector: 'app-todo-s',
  templateUrl: './todo-s.component.html',
  styleUrls: ['./todo-s.component.scss']
})
export class TodoSComponent implements OnInit {
@ViewChild('todocontrol')todocontrol!:ElementRef
  constructor() { }

  ngOnInit(): void {
  }

   todoArr:Array<itodo>=[
      {
        todoItem:'Angular',
        todoId:'1'
      },
       {
        todoItem:'Angular Material',
        todoId:'3'
      },
       {
        todoItem:'Angular node ',
        todoId:'2'
      },
    ]


    onaddtodos(){
    //  let val=this.todocontrol.nativeElement.value;
    //  let newtodo:itodo={
    //   todoItem:val,
    //   todoId:
    //  }
    }
  

}
