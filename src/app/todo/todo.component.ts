import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { itodo } from '../component/model/todo';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {
iseditMode:boolean=false
@ViewChild('todocontrol')todocontrol!:ElementRef
  constructor() { }

  ngOnInit(): void {
  }
  editobj!:itodo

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

  onaddtodo(){
    let val=this.todocontrol.nativeElement.value
    let obj:itodo={
      todoItem:val,
      todoId:Date.now().toString()
    }
    this.todoArr.push(obj)
    this.todocontrol.nativeElement.value=''
  }

  trackByfun(index:number, todoItem:itodo){
    return todoItem.todoId
  }

  ondeletebtn(id:string){
    let getdeleteid=this.todoArr.findIndex(e => (e.todoId===id))
    this.todoArr.splice(getdeleteid, 1)
  }

  onedttodo(todo:itodo){
      this.iseditMode=true
      this.editobj=todo
      this.todocontrol.nativeElement.value=this.editobj.todoItem

  }

  onupdatebtn(){
    let updateid=this.editobj.todoId
    let updatedobj:itodo={
      todoItem:this.todocontrol.nativeElement.value,
      todoId:updateid
    }
    let getupdateid=this.todoArr.findIndex(t => (t.todoId===updateid))
    this.todoArr[getupdateid]=updatedobj
    this.iseditMode=false
  }

}
