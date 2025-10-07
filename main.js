const expenses = JSON.parse(localStorage.getItem("expenses")) || [] ;
const income = JSON.parse(localStorage.getItem("income")) || [] ;
// const monthlyExpense = localStorage.getItem(monthlyExpense) || [0,0,0,0,0,0,0,0,0,0,0,0] ;
// const monthlyIncome = localStorage.getItem(mont) || [0,0,0,0,0,0,0,0,0,0,0,0] ;
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

//helper to save to localstorage
const save = (key, val) => {
    localStorage.setItem(key,JSON.stringify(val))
} 

const calculateMonthlyExpense = (m) => {
    const current = expenses.filter(e => Number(e.month) === m+1) ;
    const totalMonthlyExpense = current.reduce((sum,expense) => {return sum+Number(expense.amount)},0) ;
    return totalMonthlyExpense ;
}

const calculateMonthlyIncome = (m) => {
    console.log(`Month to find : ${m}`)
    const current = income.filter(e => Number(e.month) === m + 1) ;
    const totalMonthlyIncome = current.reduce((sum,expense) => {
        return sum+Number(expense.amount) ;
    }, 0) ;
    return totalMonthlyIncome ;
}

const splitMonth = (month) => {
    const parts = month.split('-') ;
    const newMonth = parts[1] ;
    return newMonth ;
}

const addExpense = (title,amount,desc,month) => {
    expenses.push(
        {"title" : title, "amount":amount, "desc" : desc, "month" : month}
    )
}

const addIncome = (title,amount,desc,month) => {
    income.push(
        {"title" : title, "amount": amount, "description" : desc, "month" : month}
    )
}


/// cards 
const income_card = document.getElementById('income-card')
const expense_card = document.getElementById('expense-card')
const total_card = document.getElementById('total-card')

// amounts
const income_amount = document.getElementById('income-amount')
const expense_amount = document.getElementById('expense-amount')
const total_amount = document.getElementById('total-amount')

const displayCardInfo = () => {
    const today = new Date() ;
    const currentMonth = today.getMonth() ;

    const i = calculateMonthlyIncome(currentMonth) ;
    const e = calculateMonthlyExpense(currentMonth) ;

    console.log(i,e)
 
    income_amount.innerHTML = `PKR ${i}`
    expense_amount.innerHTML = `PKR ${e}`
    total_amount.innerHTML = `PKR ${e-i}`

}

displayCardInfo()
// expense form 
const expense_form = document.getElementById('expense-form')
const income_form = document.getElementById('income-form')

// handle expense submit
expense_form.addEventListener("submit", (e) => {
    console.log("submitted")
    e.preventDefault() ;

    const amount = document.getElementById("expense-amount-input").value ;
    const month = document.getElementById("expense-month-input").value ;
    const title = document.getElementById("expense-title-input").value ;
    const desc = document.getElementById("expense-desc-input").value ;
    
    if(amount<=0) {
        alert('amount has to be greater than 0')
        return ;
    }

    const m = splitMonth(month) ;
    console.log(m)

    addExpense(title,amount,desc,m) ;
    console.log("expense added")
    save("expenses", expenses)

    displayCardInfo()
})

// handle expense submit
income_form.addEventListener("submit", (e) => {
    console.log("submitted")
    e.preventDefault() ;

    const amount = document.getElementById("income-amount-input").value ;
    const month = document.getElementById("income-month-input").value ;
    const title = document.getElementById("income-title-input").value ;
    const desc = document.getElementById("income-desc-input").value ;
    
    if(amount<=0) {
        alert('amount has to be greater than 0')
        return ;
    }

    const m = splitMonth(month) ;

    addIncome(title,amount,desc,m) ;
    console.log("expense added")

    save("income", income)

    displayCardInfo()
})

