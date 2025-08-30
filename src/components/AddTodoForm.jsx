import Todoitem from "./Todoitem"

function AddTodoForm(props) {
    const actlist = props.actlist
    const setactlist = props.setactlist
    return (
        <div className="bg-[#BDB4EA] p-2 flex-grow border rounded-md ">
            <h1 className="text-2xl font-medium">Today's activity</h1>
            {actlist.length===0?<p>you haven't Add anything yet</p>:""}
            {
                actlist.map(function(items,index){
                    return(<Todoitem removeid={items.id} index={index} activity={items.activity} actlist={actlist} setactlist={setactlist} />)
                })
            }
        </div>
    )
}

export default AddTodoForm