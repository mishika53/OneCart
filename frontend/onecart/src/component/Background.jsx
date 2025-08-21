import React from "react";
import shirtwomen3 from "../assets/shirtwomen3.jpg";
import shirtwomen33 from "../assets/shirtwomen33.jpg";
import shirtwomen222 from "../assets/shirtwomen222.jpg";
import tshirtman3 from "../assets/tshirtman3.jpg";


function Background({heroCount})
{
    if(heroCount===0)
    {
        return <img src={shirtwomen3} alt="" 
        className="w-[100%] h-[100%] float-left overflow-auto object-cover"/>
    }
    else if(heroCount===1)
    {
        return <img src={shirtwomen33} alt="" 
        className="w-[100%] h-[100%] float-left overflow-auto object-cover"/>
    }
    else if(heroCount===2)
    {
        return <img src={shirtwomen222} alt="" 
        className="w-[100%] h-[100%] float-left overflow-auto object-cover"/>
    }
    else if(heroCount===3)
    {
        return <img src={tshirtman3} alt="" 
        className="w-[100%] h-[100%] float-left overflow-auto object-cover"/>
    }
    return (

        <div>
            
        </div>
    )
}

export default Background;