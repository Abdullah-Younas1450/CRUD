console.log("Brands App")

let form = document.querySelector(".formsection form")
let addbtn = document.querySelector(".add-btn")
let formelement = document.querySelector("form")
let tabledataelement = document.querySelector(".tdata")

let currentPage = 1
let itemsPerPage = 10

let prevbtn = document.querySelector("#prev")
let nextbtn = document.querySelector("#next")
let pageselement = document.querySelector("#pages")
let showelement = document.querySelector(".showing")

let isEditing = false
let editIndex = null


// Get brands from localStorage
let arraydata = JSON.parse(localStorage.getItem("brands")) || []


// Get items from localStorage
let itemsdata = JSON.parse(localStorage.getItem("items")) || []


// Add New Brand button

addbtn.addEventListener("click", () => {

    formelement.style.display = "block"

    formelement.querySelector("h3").textContent = "Add New Brand"
    formelement.querySelector("button").textContent = "Save"

    isEditing = false
    editIndex = null

})


// Store brands

let storedata = () => {

    localStorage.setItem("brands", JSON.stringify(arraydata))

    showdata()

}


// Show table data

let showdata = () => {

    let tabledata = ""

    let start = (currentPage - 1) * itemsPerPage

    let end = start + itemsPerPage

    let currentbrands = arraydata.slice(start, end)


    currentbrands.forEach((brand, index) => {

        let actualindex = start + index


        // Count items of this brand

        let branditems = itemsdata.filter((item) => {

            return item.brand === brand.brandname

        })


        // Count unique models

        let models = []

        branditems.forEach((item) => {

            if (!models.includes(item.model)) {

                models.push(item.model)

            }

        })


        tabledata += `
            <tr>

                <td>${actualindex + 1}</td>

                <td>${brand.brandname}</td>

                <td>${branditems.length}</td>

                <td>${models.length}</td>

                <td>

                    <button
                        class="edit-btn"
                        data-id="${actualindex}">
                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        data-id="${actualindex}">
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

form.addEventListener("submit", (e) => {

    e.preventDefault()


    let brandname = e.target.brandname.value.trim()


    if (brandname === "") {

        alert("Please enter brand name")

        return

    }


    // Update

    if (isEditing && editIndex !== null) {

        arraydata[editIndex].brandname = brandname

        isEditing = false

        editIndex = null

    }

    // Add

    else {

        let branddata = {

            brandname: brandname

        }

        arraydata.push(branddata)

    }


    localStorage.setItem(
        "brands",
        JSON.stringify(arraydata)
    )


    showdata()

    e.target.reset()

    formelement.style.display = "none"

})


// Edit and Delete

tabledataelement.addEventListener("click", (ev) => {


    // EDIT

    if (ev.target.classList.contains("edit-btn")) {

        let id = ev.target.getAttribute("data-id")

        let editdata = arraydata[id]


        formelement.style.display = "block"

        formelement.querySelector("h3").textContent =
            "Edit Brand"

        formelement.querySelector("button").textContent =
            "Update"


        formelement.brandname.value =
            editdata.brandname


        isEditing = true

        editIndex = parseInt(id)

    }


    // DELETE

    if (ev.target.classList.contains("delete-btn")) {

        if (confirm("Are you sure to Delete?")) {

            let delid =
                ev.target.getAttribute("data-id")


            arraydata.splice(delid, 1)


            localStorage.setItem(
                "brands",
                JSON.stringify(arraydata)
            )


            showdata()

        }

    }

})


// Pagination

let pagination = () => {

    let totalpages =
        Math.ceil(arraydata.length / itemsPerPage)


    pageselement.innerHTML = ""


    for (let i = 1; i <= totalpages; i++) {

        let pagebutton =
            document.createElement("button")

        pagebutton.textContent = i

        pagebutton.classList.add("page-btn")


        if (i === currentPage) {

            pagebutton.classList.add("active")

        }


        pagebutton.addEventListener("click", () => {

            currentPage = i

            showdata()

        })


        pageselement.appendChild(pagebutton)

    }


    prevbtn.disabled =
        currentPage === 1


    nextbtn.disabled =
        currentPage === totalpages ||
        totalpages === 0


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


// Previous button

prevbtn.addEventListener("click", () => {

    if (currentPage > 1) {

        currentPage--

        showdata()

    }

})


// Next button

nextbtn.addEventListener("click", () => {

    let totalpages =
        Math.ceil(arraydata.length / itemsPerPage)


    if (currentPage < totalpages) {

        currentPage++

        showdata()

    }

})


// First load

showdata()