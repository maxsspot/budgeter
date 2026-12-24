document.addEventListener("DOMContentLoaded",setDateInfo)

function eventListeners() {
    const box=document.getElementById("box")
    const bg=document.getElementById("blackBg")
    
    const shownSpent=document.getElementById("alreadyUsed")
    const shownCap=document.getElementById("limit")
    let spent=Number(shownSpent.textContent)
    let cap=Number(shownCap.textContent)

    const items=purchasedItems()
    
    document.getElementById("closeBox").addEventListener("click",function() {
        closeBox(box,bg)
    })
    document.getElementById("addTransaction").addEventListener("click",function() {
        openBox(box,bg)
        newTrans()
    })
    document.getElementById("addIncome").addEventListener("click",function() {
        openBox(box,bg)
        adjIncome()
    })

    document.getElementById("finalAdjustIncome").addEventListener("click",function() {
        cap=changeLimit(spent,shownCap,cap)
        closeBox(box,bg)
        document.getElementById("income").value=""
    })
    document.getElementById("finalAddTransaction").addEventListener("click",function() {
        spent=changeSpent(spent,shownSpent,cap)
        itemName=document.getElementById("itemName")
        itemCost=document.getElementById("itemCost")
        addToHistory(itemName,itemCost,spent,shownSpent,cap,items)
        closeBox(box,bg)
    })
}

function purchasedItems(){
    items={}
    console.log(items)
}

function addToHistory(itemName,itemCost,spent,shownSpent,cap,items) {
    items[itemName]=parseFloat(itemCost.value)
    console.log(item[itemsName])
    
    let purchaseBox=document.getElementById("purchases")

    let purchase=document.createElement("p")
    purchase.textContent=`${itemName.value} - $${itemCost.value}`
    purchase.addEventListener("click",function() {
        purchaseBox.removeChild(this)
        //console.log(itemCost.value*-1)
        changeSpent(parseFloat(itemCost.value)*-1,shownSpent,cap)
        itemName.value=""
        itemCost.value=""
    })
    purchase.className="purchase"

    purchaseBox.prepend(purchase)
}

//changes the backof house money spent and the shown spent
function changeSpent(spent,shownSpent,cap) {
    spent+=parseFloat(document.getElementById("itemCost").value.trim())
    shownSpent.textContent=spent.toFixed(2)
    adjustLimitBar(spent,cap)
    return spent
}

//changes the backof house cap and the shown cap
function changeLimit(spent,shownCap,cap) {
    cap+=parseFloat(document.getElementById("income").value.trim())
    shownCap.textContent=cap.toFixed(2)
    adjustLimitBar(spent,cap)
    return cap
}

function adjustLimitBar(spent,cap) {
    usage=document.getElementById("usage")
    usage.style.width=(spent/cap)*100+"%"
}

//shows the new transaction content for the box
function newTrans() {
    document.title="Budgeter / New Transaction"
    document.getElementById("newTransaction").style.display="block"
    document.getElementById("adjustIncome").style.display="none"
}

//shows the adjust income context for the box
function adjIncome() {
    document.title="Budgeter / Adjust Income"
    document.getElementById("newTransaction").style.display="none"
    document.getElementById("adjustIncome").style.display="block"
}
//opens the new transaction/adjust income box
function openBox(box,bg) {
    box.style.top="10px"
    box.style.opacity="1"
    bg.style.opacity="1"
    bg.style.pointerEvents="all"
}

//closes the new transaction/adjust income box
function closeBox(box,bg) {
    document.title="Budgeter / Home"
    box.style.top="0px"
    box.style.opacity="0"
    bg.style.opacity="0"
    bg.style.pointerEvents="none"
}

//shows the current period, first day of the month to the last day
function setDateInfo() {
    //variables that hold the text that lets the user see the this month, end month, and end day
    const tMonth=document.getElementById("tMonth");
    const eMonth=document.getElementById("eMonth");
    const eDay=document.getElementById("eDay");

    //variables that hold the information about the current pay period (month and end day)
    const d=new Date()
    const month=d.getMonth()
    const endDay=new Date(
        d.getFullYear(),
        d.getMonth()+1,
        0
    ).getDate()

    //converts the recieved month into text that says the month
    switch(month) {
        case 0:
            tMonth.textContent="January"
            eMonth.textContent="January"
            break;
        case 1:
            tMonth.textContent="February"
            eMonth.textContent="February"
            break;
        case 2:
            tMonth.textContent="March"
            eMonth.textContent="March"
            break;
        case 3:
            tMonth.textContent="April"
            eMonth.textContent="April"
            break;
        case 4:
            tMonth.textContent="May"
            eMonth.textContent="May"
            break;
        case 5:
            tMonth.textContent="June"
            eMonth.textContent="June"
            break;
        case 6:
            tMonth.textContent="July"
            eMonth.textContent="July"
            break;
        case 7:
            tMonth.textContent="August"
            eMonth.textContent="August"
            break;
        case 8:
            tMonth.textContent="September"
            eMonth.textContent="September"
            break;
        case 9:
            tMonth.textContent="October"
            eMonth.textContent="October"
            break;
        case 10:
            tMonth.textContent="November"
            eMonth.textContent="November"
            break;
        case 11:
            tMonth.textContent="December"
            eMonth.textContent="December"
            break;
    }

    //shows the end day
    eDay.textContent=endDay
}
