import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Signup(props) {

    var setusers = props.setusers

    var navigate = useNavigate()

    var [eusername, setEusername] = useState("")
    var [epassword, setEpassword] = useState("")


    function handleuname(event){
        setEusername(event.target.value)
    }

    function handlepassword (event){
        setEpassword(event.target.value)
    }

    function addusers(event){
        setusers([...props.users,{username:eusername,password:epassword}])
        navigate("/")
    }

    return (
        <div className="bg-black p-10">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi</h1>
                <p>Sign Up here :)</p>

                <div className="flex flex-col gap-2 my-2">
                    <input
                        type="text"
                        value={eusername}
                        className="w-52 border-black p-1 bg-transparent border rounded-md "
                        placeholder="username" 
                        onChange={handleuname}/>

                    <input
                        type="text"
                        value={epassword}
                        className="w-52 border-black p-1 bg-transparent border rounded-md "
                        placeholder="password" 
                        onChange={handlepassword}/>

                    <input
                        type="text"
                        className="w-52 border-black p-1 bg-transparent border rounded-md "
                        placeholder="confirm password" />

                    <button onClick={addusers} className="bg-[#FCA201] w-24 p-1 rounded-md">Sign Up</button>

                    <p>Already you have an account? <Link to={"/"} className="underline">Login</Link></p>
                </div>
            </div>
        </div>
    )
}


export default Signup