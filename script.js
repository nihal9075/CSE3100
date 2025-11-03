async function loadPhone(searchText, isShowAll) {
    const res = await fetch(
        `https://openapi.programming-hero.com/api/phones?search=${searchText}`
    );

    const data = await res.json();
    // console.log(data);
    setTimeout(() => {
        displayProducts(data.data, isShowAll);
    }, 1000); // Simulating a delay
}

const displayProducts = (data, isShowAll) => {
    const cardContainer = document.getElementById("card-container-section");
    // clear the card container before appending child
    cardContainer.textContent = "";

    const showAllContainer = document.getElementById("showAllBtn");

    // Show the "Show All" button if there are more than 9 products
    if (data.length > 9 && !isShowAll) {
        showAllContainer.classList.remove("hidden");
    } else {
        showAllContainer.classList.add("hidden");
    }

    // Slice the data if not showing all
    if (!isShowAll) {
        data = data.slice(0, 9);
    }

    //loop through the data and append each div in the container
    data.forEach((element) => {
        // console.log(element);

        const productCard = document.createElement("div");
        //adding card styles
        productCard.classList.add("card");
        productCard.innerHTML = `
            <div class="card-image">
                <img src=${element.image} alt="${element.phone_name}" />
            </div>
            <h3 class="card-title">${element.phone_name}</h3>
            <p class="card-description">
                There are many variations of passages of available, but the majority have suffered
            </p>
            <div class="card-price">
                <span>$</span>
                <span id="item-price">999</span>
            </div>
            <div class="card-button" style="margin-top: 15px;">
                <button onClick="handleShowDetails('${element.slug}')" class="btn">Show Details</button>
            </div>`;
        cardContainer.appendChild(productCard);
    });

    //hide loading spinner
    toggleLoadingSpinner(false);
};

const handleSearch = (isShowAll) => {
    toggleLoadingSpinner(true);
    // const cardContainer = document.getElementById("card-container-section");
    // clear the card container before appending child
    // cardContainer.textContent = ""; // This is now done in displayProducts
    const searchField = document.getElementById("search-input-field");
    const searchText = searchField.value;

    loadPhone(searchText, isShowAll);
};

const toggleLoadingSpinner = (isLoading) => {
    const loadingSpinnerElement = document.getElementById("loading-spinner");
    if (isLoading) {
        loadingSpinnerElement.classList.remove("hidden");
    } else {
        loadingSpinnerElement.classList.add("hidden");
    }
};

const handleShowAll = () => {
    handleSearch(true);
};

const handleShowDetails = async (productId) => {
    // console.log('clicked', productId);
    const res = await fetch(
        `https://openapi.programming-hero.com/api/phone/${productId}`
    );
    const data = await res.json();
    const product = data.data;

    showProductDetails(product);
};

// show product details in a modal
const showProductDetails = (phone) => {
    console.log(phone);

    const showDetailContainer = document.getElementById("show-detail-container");

    // --- CORRECTED INNER HTML ---
    showDetailContainer.innerHTML = `
        <div id="modal-image-container">
            <img src="${phone?.image}" alt="" />
        </div>
        <p id='modal-item-name'>${phone?.name}</p>
        <p class="modal-item-description" style="text-align: center; margin-bottom: 20px;">
            It's a revolutionary device with unmatched performance.
        </p>
        <p class="modal-item-description"><span>Storage: </span>${
            phone?.mainFeatures?.storage || "Not Available"
        }</p>
        <p class="modal-item-description"><span>Display: </span>${
            phone?.mainFeatures?.displaySize || "Not Available"
        }</p>
        <p class="modal-item-description"><span>Chipset: </span>${
            phone?.mainFeatures?.chipSet || "Not Available"
        }</p>
        <p class="modal-item-description"><span>Memory: </span>${
            phone?.mainFeatures?.memory || "Not Available"
        }</p>
        <p class="modal-item-description"><span>Sensors: </span>${
            phone?.mainFeatures?.sensors?.join(", ") || "Not Available"
        }</p>
        <p class="modal-item-description"><span>GPS: </span>${
            phone?.others?.GPS || "No GPS available"
        }</p>
        <p class="modal-item-description"><span>Release Date: </span>${
            phone?.releaseDate || "Not Available"
        }</p>
    `;

    // show the modal
    const modal = document.getElementById("myModal");
    modal.style.display = "block";

    //close the modal
    document.getElementById("closeBtn").addEventListener("click", function () {
        modal.style.display = "none";
    });

    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };
};

// Default search on load (optional)
// loadPhone('iphone', false);