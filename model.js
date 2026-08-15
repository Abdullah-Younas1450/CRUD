console.log("Welcome to Inventory App")


let formsectionelement = document.querySelector(".formsection form")
let btnelement = document.querySelector(".add-btn")
let formelement = document.querySelector("form")
let tabledataelement = document.querySelector(".tdata")


let arraydata = JSON.parse(localStorage.getItem("models")) || []


let isEditing = false
let editIndex = null


// Add New Model button

btnelement.addEventListener("click", () => {

    formelement.style.display = "block"

})


// Show data in table

let storedata = () => {

    let tabledata = ""

    arraydata.forEach((items, index) => {

        tabledata += `
            <tr>

                <td>${index + 1}</td>

                <td>${items.model}</td>

                <td>${items.brand}</td>

                <td>0</td>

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

}


// Form Submit

formsectionelement.addEventListener("submit", (e) => {

    e.preventDefault()


    let brand = e.target.brand.value

    let model = e.target.model.value


    // Check fields

    if (brand == "" || model == "") {

        alert("Please fill all fields")

        return
    }


    let modeldata = {

        brand: brand,

        model: model

    }


    // Update existing model

    if (isEditing == true) {

        arraydata[editIndex] = modeldata

        isEditing = false

        editIndex = null

        formelement.querySelector("h3").textContent = "Add New Model"

        formelement.querySelector("button").textContent = "Save"

    }


    // Add new model

    else {

        arraydata.push(modeldata)

    }


    // Save in localStorage

    localStorage.setItem(
        "models",
        JSON.stringify(arraydata)
    )


    // Show table

    storedata()


    // Clear form

    e.target.reset()


    // Hide form

    formelement.style.display = "none"

})


// Table buttons

tabledataelement.addEventListener("click", (ev) => {


    // DELETE

    if (ev.target.classList.contains("delete-btn")) {

        let id = ev.target.getAttribute("data-id")


        if (confirm("Are you sure to Delete?")) {

            arraydata.splice(id, 1)


            localStorage.setItem(
                "models",
                JSON.stringify(arraydata)
            )


            storedata()

        }

    }


    // EDIT

    if (ev.target.classList.contains("edit-btn")) {

        let id = ev.target.getAttribute("data-id")


        let editdata = arraydata[id]


        // Show form

        formelement.style.display = "block"


        // Change heading

        formelement.querySelector("h3").textContent = "Edit Model"


        // Change button

        formelement.querySelector("button").textContent = "Update"


        // Put old data in form

        formelement.brand.value = editdata.brand

        formelement.model.value = editdata.model


        // Edit mode

        isEditing = true

        editIndex = id

    }

})


// Show saved data when page opens

storedata()