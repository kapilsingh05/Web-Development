let currentDisplay = '';
document.querySelector('#display').value = currentDisplay;

document.querySelectorAll('.button').forEach(button => {
  button.onclick = (event) => {
    const buttonValue = event.target.innerText;
    currentDisplay += buttonValue;
    document.querySelector('#display').value = currentDisplay;
  };
}); 