function Todoitem(props) {

    const actlist = props.actlist
    const setactlist = props.setactlist

    function handledelete(removeid){
        var temparray = actlist.filter(function(items){
            if(items.id === removeid )
            {
                return false
            }
            else{
                return true
            }
        })
        setactlist(temparray)
    }

    return (
        <div className="flex justify-between">
            <p>{props.index + 1}.{props.activity}</p>
            <button onClick={()=>{handledelete(props.removeid)}} className="text-red-600">Delete</button>
        </div>
    )
}

export default Todoitem 