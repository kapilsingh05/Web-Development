
const App = () => {
  function btnClicked(){
    console.log("Button is clicked");
  }

  return (
    <div>
      <h1>Hello Guys</h1>
      <button onClick={btnClicked}>Click here</button>
      <button onClick={function(){
        console.log("second button");
      }}>Click here</button>
      <button onClick={() => console.log("third button")}>Click here</button>

    </div>
  )
}

export default App