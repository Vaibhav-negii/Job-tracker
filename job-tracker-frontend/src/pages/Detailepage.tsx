import { Link, useParams , useNavigate } from "react-router-dom";
import { useState , useEffect } from "react";
type Application={
    company : string;
    role : string;
    status : string;
    jobLink : string;
    location : string;
    source : string;
    id : number;
    notes : string | null;

}
 
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";


export default  function Detailepage(){
    const navigate = useNavigate();
       const {id} = useParams();
    const [error,setError] = useState("");
const [application,setApplication] = useState<Application|null>(null);
const [status,setStatus] = useState("");
const [notes,setNotes] = useState("");
const [message,setMessage] = useState("");
    
    useEffect(()=>{
        async function loadApplication(){
    
    try{
        setError("");
        setApplication(null);
        setMessage("");
       

    const response = await fetch(`${API_URL}/api/application/${id}`);
    if(!response.ok){
        const data = await response.json();
        setError(data.error);
        return;
        
        
    }
    const data = await response.json();
    setApplication(data);
    setStatus(data.status);
    setNotes(data.notes ?? "");
    }catch(err){
        console.error("Something went wrong while fetching:", err);
        setError("Network failure");
        

    } 
        }
loadApplication();
},[id])
async function updatedApp(){
    try{
        setError("");
        setMessage("");
    const response = await fetch(`${API_URL}/api/application/${id}`,{
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body : JSON.stringify({status,notes})
    })
        if(!response.ok){
            const data = await response.json();
            setError(data.error);
            return;


        }
        const data = await response.json();
        setApplication(data);
        setMessage("Saved!");
        setTimeout(() => setMessage(""),3000);
    }catch(err){
        console.error("Failed to update :",err);
        setError("Network failure");
    
    }
    



    



}
async function deletBtn(){
    
    if(!confirm("Delete the application!?"))
        return;
    try{
        setError("");
    const response = await fetch(`${API_URL}/api/application/${id}`,{
        method: "DELETE",
    })
    if(!response.ok){
        const data = await response.json();
        setError(data.error);
        return;
        
    }
    navigate("/");
}catch(err){
    console.error("failed to delete:",err);
    setError("Network failure");

}

}



    return(
        <>
        <Link to = "/" >back</Link>
        <h1>Application detail :{id}</h1>
        {!error && !application &&
            <p>loading</p>
        } 
        {error && <h1>{error}</h1>}
        {application && !error && (<> <h1>{application.company}  - {application.role} </h1> <p>{application.location} - {application.status}  - {application.source} </p> 
         {application.jobLink && (
            <>
            
            {"-"}
            <a href={application.jobLink} target="_blank" rel="noopener noreferrer">(Viewjob)</a>
            </> )}
               <select value ={status} onChange={(e)=>setStatus(e.target.value)}>       
        <option value = "wishlist">Wishlist</option>
        <option value= "applied">Applied</option>
        <option value="oa">OA</option>
        <option value="interview">Interview</option>
        <option value="offer">Offer</option>
        <option value="rejected">Rejected</option>
        <option value="ghosted">Ghosted</option>
        </select>
        
        
    
   <textarea value={notes} placeholder="write a note" onChange={(e)=>setNotes(e.target.value)}/>
    <button onClick={updatedApp}>Save</button>
    {message && <p>{message}</p>}
      <button onClick={deletBtn}>Delete</button>
    </>
    )}
    </>
    )
}
