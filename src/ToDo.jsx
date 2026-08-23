import React, { useState } from "react";
import "./ToDo.css";

export default function ToDo() {

  let [todolist,setToDoList] = useState([]);

 


  let saveToDoList = (event) => {

    let toname = event.target.toname.value;

    //alert(toname);

    if(!todolist.includes(toname))
    {
        let finaltodolist = [...todolist,toname]
        setToDoList(finaltodolist);

    }
    else{
      alert("ToDo Name Already Exists.")
    }

    event.preventDefault();

  };

  let list=todolist.map((value,index)=>{
    return(
      <ToDoListItems 
      key={index} 
      va={value} 
      indexNumber={index} 
      todolist={todolist} 
      setToDoList={setToDoList}
      />
    )
  })

  return (
    <div className="todo-container">
      <h1>To-Do List</h1>

      <form onSubmit={saveToDoList}>

        <input type="text" name="toname" id="" /> <button>save</button>

      </form>

      <div className="outerDiv">

        <ul>
         
         {list}

        </ul>

      </div>
      



    </div>
  );
}


function ToDoListItems(props)
{

  // console.log(props.index) //gives undefined as it make unique
  
  // console.log(props.indexNumber)

  // console.log(props.todolist);
  

  let deleteRow=()=>{
    
    //alert(props.indexNumber)

    let finalData = props.todolist.filter((v,i)=>i!=props.indexNumber)

    props.setToDoList(finalData)
    

  }

  let [status,setStatus] = useState(false);

  let checkStatus = () =>{
    setStatus(!status)
  }

  return(
     <li onClick={checkStatus} className={(status)?'completetodo':""}>  {props.indexNumber+1+")"} {props.va} <span onClick={deleteRow}>&times;</span> </li>
  )
}






