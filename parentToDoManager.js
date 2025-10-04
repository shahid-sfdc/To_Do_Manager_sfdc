import { LightningElement, track } from 'lwc';

export default class ParentToDoManager extends LightningElement {
@track userDate;
userTask;
number;
dato;
todayDate;
@track userTaskObject;
incompleteTasks = [];
completedTasks = [];

value(event){
let {name,date} = event.target;
if(name === 'task'){
this.userTask = event.target.value;
}
if(name === 'date'){
this.userDate = event.target.value;
}
 
this.userTaskObject = {
  
  task: this.userTask,
  date: this.userDate,

}
  
}



  handleClick(event) {
    // Solved the problem to check if the user has enetered the task and the date or not
    if(this.userTask === ''){
      alert('Please enter a task and a date');
      return;
    }
    
    
    // To check wether the data we are is duplicate or not
    let user = this.incompleteTasks.find(task => task.task === this.userTask);
    if(user){
      alert('Task already exists');
      return;
    }
    console.log('UserTaskObject.date',this.userTaskObject.date);
    //To current enter today date if user has not enterd date
    if(!this.userDate){
      this.todayDate = new Date().toISOString().split('T')[0];
      this.userDate = this.todayDate;
      this.userTaskObject.date = this.userDate;

    
    }
   
    console.log('User Object',this.userTaskObject);
    
    console.log('User Task Object Date',this.userDate);
    
    this.incompleteTasks = [...this.incompleteTasks, this.userTaskObject];
    this.incompleteTasks.sort((a,b) => {
      return new Date(b.date) - new Date(a.date);
    });
    console.log('Added Task',this.incompleteTasks);
    
    
   
    
    
}
deleteTask(event){
 
  
  this.incompleteTasks.splice(event.target.name,1);
  console.log('Deleted Task',this.incompleteTasks);
  this.incompleteTasks = [...this.incompleteTasks];
  

  console.log('Updated Task',this.incompleteTasks);
}
addTask(event){
  this.number = event.target.name;
  this.completedTasks = [...this.completedTasks, this.incompleteTasks[event.target.name]];
  this.incompleteTasks.splice(event.target.name,1);
  this.incompleteTasks = [...this.incompleteTasks];

  
  

}

handleReset(event){
  this.userTask = '';
  this.userDate = '';
  

}


}
