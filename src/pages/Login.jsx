import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Login(props) {

    var [eusername,setEusername] = useState("")
    var [epassword,setEpassword] = useState("")
    var [ruser,setRuser] = useState(true)

    var usernotfound = false

    var navigate = useNavigate()

    var users = props.users 

    function handleuname(event){
        setEusername(event.target.value)
    }

    function handlepassword (event){
        setEpassword(event.target.value)
    }

    function handleusers(event){
        console.log(users)
        users.forEach(function(item){
            if(item.username === eusername && item.password === epassword)
            {
                console.log("Login Successful")
                usernotfound = true
                navigate("/landing" , {state:{user:eusername}})
            }
          
        })
        
        if(usernotfound === false){
            console.log("Login Faild")
            setRuser(false)
        }
    }

    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi</h1>
                {ruser? <p>I help you manage your activities after you login :)</p> : <p className="text-red-500">Please Sign Up before you Login</p> }
                

                <div className="flex flex-col gap-2 my-2">
                    <input
                        value={eusername}
                        type="text"
                        className="w-52 border-black p-1 bg-transparent border rounded-md "
                        placeholder="username"
                        onChange={handleuname} />

                    <input
                        value={epassword}
                        type="text"
                        className="w-52 border-black p-1 bg-transparent border rounded-md "
                        placeholder="password" 
                        onChange={handlepassword}/>

                    <button onClick={handleusers} className="bg-[#8272DA] w-24 p-1 rounded-md">Login </button>

                    <p>Don't have an account? <Link to={"/signup"} className="underline">SignUp</Link></p>
                </div>
            </div>
        </div>
    )
}


export default Login