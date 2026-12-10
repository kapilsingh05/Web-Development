import {Cupcake} from "lucide-react";

const BakeryCard = () => {
  return (
    <div className="bakery-card">
      <div className="left">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiD0mcOo8Z8JyTNjqD8ehLqX1zxCPV2mNgGgnnoNYXIw&s=10" alt="Bakery Image" />
      </div>

      <div className="middle">
        <h2>BakeryCard</h2> 
        <p>Nutritious, fiber-rich, and wholesome loves.</p>
        <h3>$4.50</h3>
      </div>

      <div className="right">
        <h3>In Stock: 40</h3>
        <button><Cupcake /></button>
      </div>
    </div>
  )
}

export default BakeryCard