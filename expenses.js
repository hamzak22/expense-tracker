const expenses = JSON.parse(localStorage.getItem("expenses")) || [] ;
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

const table_body = document.getElementById("table-body")

expenses.forEach(expense => {
    const newRow = document.createElement("tr") 

    //create tablerow data
    const titleCell = document.createElement("td") 
    titleCell.textContent = expense.title ;

    const amountCell = document.createElement("td") ;
    amountCell.textContent = `PKR ${expense.amount}` ;

    const desCell = document.createElement("td") 
    desCell.textContent = expense.desc 

    const monthCell = document.createElement("td")
    monthCell.textContent = months[expense.month -1] ;

    newRow.appendChild(titleCell)
    newRow.appendChild(amountCell)
    newRow.appendChild(desCell)
    newRow.appendChild(monthCell)

    table_body.appendChild(newRow)
});