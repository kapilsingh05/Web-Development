import Item from "./Item";

const FoodItems = () => {
  let foodItems = ["Dal", "Green Begetables", "Roti", "Salad", "Milk"];

  return (
    <ul className="list-group">
      {foodItems.map((item) => (
        <Item key={item} foodItem={item}></Item>
      ))}
    </ul>
  );
};

export default FoodItems;
