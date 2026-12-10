import React from 'react'
import {Bookmark} from "lucide-react";

const card = (props) => {
  return (
    <div><div className="card">
        <div className="top">
          <img src={props.brandLogo} alt="Profile Image"/>
          <button>Save <Bookmark size={12}/></button>
        </div>

        <div className="center">
          <h3>{props.name}<span>{props.datePosted}</span>
          </h3>
          <h2>{props.post}</h2>
          <div>
            <h4><span>{props.tag1}</span><span>{props.tag2}</span></h4>
          </div>
        </div>

        <div className="bottom">
          <div className='bottom-left'>
            <h3>{props.pay}</h3>
            <p>{props.location}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
    </div>
  )
}

export default card;