const income = JSON.parse(localStorage.getItem("income")) || [] ;
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

const table_body = document.getElementById("table-body")

income.forEach(income => {
    const newRow = document.createElement("tr") 

    //create tablerow data
    const titleCell = document.createElement("td") 
    titleCell.textContent = income.title ;

    const amountCell = document.createElement("td") ;
    amountCell.textContent = `PKR ${income.amount}` ;

    const desCell = document.createElement("td") 
    desCell.textContent = income.description 

    const monthCell = document.createElement("td")
    monthCell.textContent = months[income.month -1] ;

    newRow.appendChild(titleCell)
    newRow.appendChild(amountCell)
    newRow.appendChild(desCell)
    newRow.appendChild(monthCell)

    table_body.appendChild(newRow)
});