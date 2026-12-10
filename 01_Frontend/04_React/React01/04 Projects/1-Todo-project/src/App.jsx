import AppName from "./componets/AppName";

function App() {

  return <center class='todo-container'>
    <AppName></AppName>
    <div class="container">
      <div class="row">
        <div class="col-6">
          <input type="text" placeholder="Enter your text Here"></input>
        </div>
        <div class="col-4">
          <input type="date"></input>
        </div>
        <div class="col-2">
          <button type="button" class="btn btn-success">Add</button>
        </div>
      </div>

      <div class="row">
        <div class="col-6">
          Buy Milk
        </div>
        <div class="col-4">
          4/10/2026
        </div>
        <div class="col-2">
          <button type="button" class="btn btn-danger">Delete</button>
        </div>
      </div>

      <div class="row">
        <div class="col-6">
          Go to College
        </div>
        <div class="col-4">
          4/10/2026
        </div>
        <div class="col-2">
          <button type="button" class="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>
  </center>
}

export default App
