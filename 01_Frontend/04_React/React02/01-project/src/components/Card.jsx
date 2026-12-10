
function Card(props){
  return <div className="card">
      <img src= {props.img} alt="Profile Image" />
      <h1>{props.user}, {props.age}</h1>
      <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      <button>View Profit</button>
    </div>
}

export default Card;