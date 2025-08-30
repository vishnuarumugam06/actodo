import { useState } from "react"


function TodoList(props) {

    const actlist = props.actlist
    const setactlist = props.setactlist

    const[newlist,setnewlist] = useState("")

    function handlechange(event){
        setnewlist(event.target.value)
    }

    function handleadd(event){
        setactlist([...actlist,{id:actlist.length+1,activity:newlist}])
        setnewlist("")
    }

    return (
        <div>
            <h1 className="text-2xl font-medium">Manage Activities</h1>
            <input value={newlist} onChange={handlechange} className="border my-2 border-black p-1 bg-transparent" placeholder="Next Activity?" />
            <button onClick={handleadd} className="bg-black text-white border border-black p-1">Add</button>
        </div>
    )
}

export default TodoList