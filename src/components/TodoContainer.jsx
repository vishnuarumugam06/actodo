import { useState } from "react"
import AddTodoForm from "./AddTodoForm"
import TodoList from "./TodoList"

function Todo() {

    const [actlist,setactlist] = useState([
        {id:1,activity:"good morning"},
        {id:2,activity:"breakefast"},
        {id:3,activity:"take a shower"}
    ])


    return (
        <div>
            <div className="flex gap-5 flex-wrap">
                <TodoList actlist={actlist} setactlist={setactlist}/>
                <AddTodoForm actlist={actlist} setactlist={setactlist}/>
            </div>
        </div>
    )
}



export default Todo