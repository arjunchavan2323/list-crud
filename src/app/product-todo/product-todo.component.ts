import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { itodosp } from '../component/model/product';

@Component({
  selector: 'app-product-todo',
  templateUrl: './product-todo.component.html',
  styleUrls: ['./product-todo.component.scss']
})
export class ProductTodoComponent implements OnInit {

iseditMode:boolean=false
@ViewChild('todocontrol')todocontrol!:ElementRef
editobj!:itodosp
title=`Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam, libero!`
angular=`<p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam, libero!</p>`
onkeyupbtn(eve:Event){
  let val=(eve.target as HTMLInputElement).value
  console.log(val)
}

onaddtodo(todo:HTMLInputElement){
  let val=todo.value;
  console.log(val)
}

serchvalue:string='kunal'
  constructor() { }

  ngOnInit(): void {
  }


  todoArray:Array<itodosp>=[
    {
      TodoItem:'Angular',
      TodoId:'1'
    },
     {
      TodoItem:'Angular 14',
      TodoId:'2'
    },
     {
      TodoItem:'Angular Material',
      TodoId:'3'
    },
    {
      TodoItem:'Redx Material',
      TodoId:'4'
    }
  ];



  onremovebtn(id:string){
    let getdeleteid=this.todoArray.findIndex(t => (t.TodoId===id))
    this.todoArray.splice(getdeleteid, 1)
  }


  onaddtodos(){
   let val=this.todocontrol.nativeElement.value;
 if(val.length >0){
    let newtodos:itodosp={
    TodoItem:val,
    TodoId:Date.now().toString()
   }
    this.todoArray.push(newtodos)
   this.todocontrol.nativeElement.value=''
 }
  
  }

  trackbyfun(index:number, TodoItem:itodosp){
    return TodoItem.TodoId
  }


  ontodoedits(todo:itodosp){
    this.iseditMode=true
      this.editobj=todo
      this.todocontrol.nativeElement.value=this.editobj.TodoItem

  }


  onupdatetodo(){
    let updateid=this.editobj.TodoId

    let updatedobj:itodosp={
      TodoItem:this.todocontrol.nativeElement.value,
      TodoId:updateid
    }
    let getupdateId=this.todoArray.findIndex(t => (t.TodoId===updateid))
    this.todoArray[getupdateId]=updatedobj;
    this.iseditMode=false;
    this.todocontrol.nativeElement.value=''
  }

}
