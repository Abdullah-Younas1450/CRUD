console.log("Welcome to Inventory App")
let formsectionelement = document.querySelector(".formsection form")
let btnelement = document.querySelector(".add-btn")
let formelement = document.querySelector("form")
let tabledataelement = document.querySelector(".tdata")

let currentPage = 1
let itemsPerPage = 10

let prevbtn = document.querySelector("#prev")
let nextbtn = document.querySelector("#next")
let pageselement = document.querySelector("#pages")
let showelement = document.querySelector(".showing")


let brandselect = document.querySelector("#brand")
let modelselect = document.querySelector("#model")


// localStorage se models ka data lena
let modelsdata = JSON.parse(localStorage.getItem("models")) || []


// Brand dropdown fill karna

let brands = []


modelsdata.forEach((item) => {

    if (!brands.includes(item.brand)) {

        brands.push(item.brand)

        let option = document.createElement("option")

        option.value = item.brand
        option.textContent = item.brand

        brandselect.appendChild(option)
    }

})

// Brand select hone par Model dropdown fill hoga

brandselect.addEventListener("change", () => {

    let selectedbrand = brandselect.value

    modelselect.innerHTML = `
        <option value="">Select Model</option>
    `


    modelsdata.forEach((item) => {

        if (item.brand == selectedbrand) {

            let option = document.createElement("option")

            option.value = item.model
            option.textContent = item.model

            modelselect.appendChild(option)

        }

    })

})


btnelement.addEventListener("click", (r)=>{
    formelement.style.display ="block"
})

let arraydata = JSON.parse(localStorage.getItem("items")) || []


// Store data in table
let storedata = () => {

    let tabledata = ''

    let start = (currentPage - 1) * itemsPerPage
    let end = start + itemsPerPage

    let currentitems = arraydata.slice(start, end)

    currentitems.forEach((items, index) => {

        let actualindex = start + index

        tabledata += `
            <tr>
                <td>${actualindex + 1}</td>
                <td>${items.itemname}</td>
                <td>${items.brand}</td>
                <td>${items.model}</td>
                <td>${items.date}</td>

                <td>
                    <button class="edit-btn" data-id="${index}">
                        Edit
                    </button>
                </td>

                <td>
                    <button class="delete-btn" data-id="${index}">
                        Delete
                    </button>
                </td>
            </tr>
        `
    })

    tabledataelement.innerHTML = tabledata

    pagination()
}


// Form submit
formsectionelement.addEventListener("submit", (e) => {

    e.preventDefault()

    let itemname = e.target.itemname.value
    let brand = e.target.brand.value
    let model = e.target.model.value
    let date = e.target.date.value

    let itemsdata = {
        itemname,
        brand,
        model,
        date
    }

     if (isEditing && editIndex !== null) {
        // UPDATE existing record
        arraydata[editIndex] = itemsdata;
        isEditing = false;
        editIndex = null;
        formelement.querySelector("h3").textContent = "Add New Item";
        formelement.querySelector("button").textContent = "Save";
    } else {
        // ADD new record
        arraydata.push(itemsdata);
        localStorage.setItem("items", JSON.stringify(arraydata))
    }

    console.log(itemsdata)
    console.log(arraydata)

    storedata()

    e.target.reset()

    formelement.style.display = "none"
})


// Table buttons
tabledataelement.addEventListener("click", (ev) => {

    // Delete button
    if (ev.target.classList.contains("delete-btn")) {

        if (confirm("Are you sure to Delete?")) {

            let delid = ev.target.getAttribute("data-id")

            arraydata.splice(delid, 1)

            storedata()
        }
    }

})


 // Add these variables at the top with your other variables
let isEditing = false;
let editIndex = null;

// Add the edit button listener inside your existing tabledataelement click event
tabledataelement.addEventListener("click", (ev) => {
    if (ev.target.classList.contains("delete-btn")) {
        // your existing delete code
    }

    // ADD THIS EDIT BUTTON CODE
    if (ev.target.classList.contains("edit-btn")) {
        let editid = ev.target.getAttribute("data-id");
        let editdata = arraydata[editid];

        // Show form
        formelement.style.display = "block";
        
        // Change form title and button text
        formelement.querySelector("h3").textContent = "Edit Item";
        formelement.querySelector("button").textContent = "Update";

        // Fill form with existing data
        formelement.itemname.value = editdata.itemname;
        formelement.brand.value = editdata.brand;
        formelement.model.value = editdata.model;
        formelement.date.value = editdata.date;

        // Set edit mode
        isEditing = true;
        editIndex = parseInt(editid);
    }
});


let pagination = () => {

    let totalpages = Math.ceil(arraydata.length / itemsPerPage)

    pageselement.innerHTML = ''

    for (let i = 1; i <= totalpages; i++) {

        let pagebutton = document.createElement("button")

        pagebutton.textContent = i

        if (i === currentPage) {
            pagebutton.classList.add("active")
        }

        pagebutton.addEventListener("click", () => {

            currentPage = i

            storedata()
        })

        pageselement.appendChild(pagebutton)
    }

    prevbtn.disabled = currentPage === 1

    nextbtn.disabled = currentPage === totalpages || totalpages === 0


    let start = arraydata.length === 0
        ? 0
        : (currentPage - 1) * itemsPerPage + 1

    let end = Math.min(
        currentPage * itemsPerPage,
        arraydata.length
    )

    showelement.textContent =
        `Showing ${start} to ${end} of ${arraydata.length}`
}


prevbtn.addEventListener("click", () => {

    if (currentPage > 1) {

        currentPage--

        storedata()
    }
})


nextbtn.addEventListener("click", () => {

    let totalpages = Math.ceil(arraydata.length / itemsPerPage)

    if (currentPage < totalpages) {

        currentPage++

        storedata()
    }
})

storedata()