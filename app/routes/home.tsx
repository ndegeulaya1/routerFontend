import { Navigate, useNavigate } from "react-router-dom";

export default function home(){
     const navigate = useNavigate();
    return(
        <>
        <p>this is home page</p>
        <button onClick={()=>navigate("/load")}>add worke</button>
        
        </>
    )
}