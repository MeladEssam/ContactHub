var fileInput = document.querySelector(".modal-body #avatar-img");
var fullNameInpt = document.querySelector(".modal-body #full-name");
var phoneInput = document.querySelector(".modal-body #phoneNumber");
var emailInput = document.querySelector(".modal-body #Email");
var addressInput = document.querySelector(".modal-body #Address");
var selectGroup = document.querySelector(".modal-body #Group");
var notesInput = document.querySelector(".modal-body #Notes");
var isFavouriteInput = document.querySelector(".modal-body #isFavourite");
var isEmergencyInput = document.querySelector(".modal-body #isEmergency");
var savButton = document.getElementById("save-contact");
var ModalLableElement = document.getElementById("exampleModalLabel");
var previewIcon = document.querySelector("#avatarPreview .preview-icon");
var searchInput = document.getElementById("searchInput");
// stats counts
var totlaContactCount = document.getElementById("total-value");
var totlaFavoritesCount = document.getElementById("favorites-value");
var totlaEmergencyCount = document.getElementById("emergency-value");
var totalCountMange = document.getElementById("total-count");

var favouriteCardsDesktop = document.querySelector(
  "#favourites .favourites-cards"
);
var emergencyCardsOnDesktop = document.querySelector(
  "#emergency .emergency-cards"
);
var favouritesMobileCards = document.querySelector(".favourites-mobile-cards");
var emergencyCardsOnMobile = document.querySelector(".emergency-mobile-cards");
var avatarPathInput = document.getElementById("avatarPath");
// contacts-cards inside all-contacts
var allContactCards = document.getElementById("contacts-cards");
var currentIndex;
var contactList = [];
var favouriteList;
var emegencyList;
if (localStorage.getItem("contacts")) {
  contactList = JSON.parse(localStorage.getItem("contacts"));
}

//display all contacts
displayAllContacts();

savButton.addEventListener("click", saveContact);
//this function to add or update contact
function saveContact() {
  //validate name , phone and email

  if (fullNameInpt.value.trim() == "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
    fullNameInpt.focus();

    return;
  } else {
    if (!validationName()) {
      Swal.fire({
        icon: "error",
        title: "Invalid Name",
        text: "Name should contain only letters and spaces (2-50 characters)",
      });
      fullNameInpt.focus();
      return;
    }
  }

  if (phoneInput.value.trim() == "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
    });
    phoneInput.focus();
    return;
  } else {
    if (!validationPhoneNumber()) {
      Swal.fire({
        icon: "error",
        title: "Invalid Phone",
        text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      });
      phoneInput.focus();
      return;
    }
  }

  if (emailInput.value.trim() != "" && !validationEmail()) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });
    emailInput.focus();
    return;
  }

  //here add or update

  var isDuplicatePhone = false;
  var duplicateIndex;
  if (ModalLableElement.textContent.trim() === "Add New Contact") {
    //in case add
    for (var i = 0; i < contactList.length; i++) {
      if (contactList[i].phone == phoneInput.value.trim()) {
        duplicateIndex = i;
        isDuplicatePhone = true;
        break;
      }
    }
  } else {
    //in case update
    for (var i = 0; i < contactList.length; i++) {
      if (
        contactList[i].phone == phoneInput.value.trim() &&
        i != currentIndex
      ) {
        duplicateIndex = i;
        isDuplicatePhone = true;
        break;
      }
    }
  }

  if (isDuplicatePhone) {
    //error msg
    Swal.fire({
      icon: "error",
      title: "Duplicate Phone Number",
      text: `A contact with this phone number already exists: ${contactList[i].name}`,
    });
  } else {
    //add or update
    var imgSrc;
    if (fileInput.files[0]) {
      imgSrc = `./imgs/${fileInput.files[0].name}`;
    } else if (avatarPathInput.value != "") {
      imgSrc = `./imgs/${avatarPathInput.value}`;
    } else {
      imgSrc = "";
    }

    var contactObj = {
      avatar: imgSrc,
      name: fullNameInpt.value.trim(),
      phone: phoneInput.value.trim(),
      email: emailInput.value.trim(),
      address: addressInput.value.trim(),
      group: selectGroup.value,
      notes: notesInput.value.trim(),
      isFavourite: isFavouriteInput.checked,
      isEmegency: isEmergencyInput.checked,
    };

    if (ModalLableElement.textContent.trim() === "Add New Contact") {
      //add new contact
      contactList.push(contactObj);
      // alert msg Contact has been added successfully. Added!
      Swal.fire({
        title: "Added!",
        icon: "success",
        text: "Contact has been added successfully.",
        timer: 1000,
      });
    } else {
      //update old contact
      contactList.splice(currentIndex, 1, contactObj);
      // alert msg Contact has been updated successfully.
      Swal.fire({
        title: "Updated!",
        icon: "success",
        text: "Contact has been updated successfully.",
        timer: 1000,
      });
      // reset modal title
      ModalLableElement.innerHTML = "Add New Contact";
    }

    console.log(contactList);
    //set localstorage
    localStorage.setItem("contacts", JSON.stringify(contactList));
    //call display
    displayAllContacts();
    // clear form
    clearForm();
    //close modal
    closeModal();
  }
}

// display all contact
function displayAllContacts() {
  favouriteList = [];
  emegencyList = [];
  if (contactList.length > 0) {
    //show contacts

    var box = ``;
    for (var i = 0; i < contactList.length; i++) {
      if (contactList[i].isFavourite) {
        favouriteList.push(contactList[i]);
      }
      if (contactList[i].isEmegency) {
        emegencyList.push(contactList[i]);
      }
      box += ` 
      <div class="col-md-6">
        <div class="contact-card shadow-sm rounded-4 h-100">
          <div class="contact-card-header">
            <div class="user-header d-flex align-items-start">
              <div class="profile-icon position-relative">
                ${
                  contactList[i].avatar == ""
                    ? `<div class="icon shadow-lg w-100 h-100 d-flex justify-content-center align-items-center">
                      ${contactList[i].name[0]}
                    </div>`
                    : `<div class="profile-img shadow-lg ">
                      <img
                        src="${contactList[i].avatar}"
                        alt=""
                        class="w-100 h-100 object-fit-cover"
                      />
                    </div>`
                }
                ${
                  contactList[i].isFavourite
                    ? ` <div class="favorites-icon d-flex justify-content-center align-items-center position-absolute">
                      <i class="fa-solid fa-star d-block"></i>
                    </div>`
                    : ``
                }
               ${
                 contactList[i].isEmegency
                   ? `<div class="emergency-icon d-flex justify-content-center align-items-center position-absolute">
                     <i class="fa-solid fa-heart-pulse d-block"></i>
                   </div>`
                   : ``
               }
               
              </div>
              <div class="contact-info pt-1 flex-grow-1">
                <h3 class="contact-name">${contactList[i].name}</h3>
                <div class="contact-phone d-flex align-items-center mt-1">
                  <div
                    class="phone-icon d-flex justify-content-center align-items-center"
                  >
                    <i class="fa-solid fa-phone d-block"></i>
                  </div>
                  <span class="phone-num">${contactList[i].phone}</span>
                </div>
              </div>
            </div>
            ${
              contactList[i].email != "" || contactList[i].address != ""
                ? `
                
             <div class="contact-details">
              ${
                contactList[i].email != ""
                  ? `
                   <div class="email mb-2 d-flex align-items-center">
                <div
                  class="emial-icon d-flex justify-content-center align-items-center"
                >
                  <i class="fa-solid fa-envelope d-block"></i>
                </div>
                <span class="email-text">${contactList[i].email}</span>
              </div>

                `
                  : ``
              }
              ${
                contactList[i].address != ""
                  ? `
                   <div class="address d-flex align-items-center">
                <div
                  class="address-icon d-flex justify-content-center align-items-center"
                >
                  <i class="fa-solid fa-location-dot d-block"></i>
                </div>
                <span class="address-text">${contactList[i].address}</span>
              </div>
                `
                  : ``
              }
           
            </div>
                
                `
                : ``
            }
            ${
              contactList[i].group != "" || contactList[i].isEmegency
                ? `
                    <div class="badges d-flex">
                        
                    ${
                      contactList[i].group == "work"
                        ? `<div class="group-badge work">work</div>`
                        : ``
                    }
                    ${
                      contactList[i].group == "family"
                        ? `<div class="group-badge family">family</div>`
                        : ``
                    }
                    ${
                      contactList[i].group == "school"
                        ? `<div class="group-badge school">school</div>`
                        : ``
                    }
                    ${
                      contactList[i].group == "friends"
                        ? `<div class="group-badge friends">friends</div>`
                        : ``
                    }
                    ${
                      contactList[i].group == "other"
                        ? `<div class="group-badge other">other</div>`
                        : ``
                    }
                    ${
                      contactList[i].isEmegency
                        ? ` <div class="emergency-bdage d-flex align-items-center">
                          <i class="fa-solid fa-heart-pulse d-block"></i>
                          Emergency
                        </div>`
                        : ``
                    }
                        
                       
                        
                        
                       
                    </div>

                `
                : ``
            }
              
          </div>

       
        <div class="contact-actions d-flex justify-content-between">
         <div class="call-mail-btns d-flex align-items-center">
          <a class="call-btn action-btn" href="tel:${contactList[i].phone}">
            <i class="fa-solid fa-phone"></i>
          </a>
          ${
            contactList[i].email != ""
              ? `
          ${
            contactList[i].isFavourite
              ? `  <a
            href="mailto:${contactList[i].email}"
            class="mail-btn action-btn favourite"
          >
            <i class="fa-solid fa-envelope d-block"></i>
          </a>`
              : ` <a href="mailto:${contactList[i].email}" class="mail-btn action-btn">
            <i class="fa-solid fa-envelope d-block"></i>
          </a>`
          }
          
          
          `
              : ``
          }
         
        </div>
        <div class="more-actions-btns d-flex align-items-center">
          ${
            contactList[i].isFavourite
              ? `   <button onclick="toggleFavourite(${i})" class="favourite-btn added-to-favourite action-btn">
            <i class="fa-solid fa-star d-block"></i>
          </button>`
              : ` <button onclick="toggleFavourite(${i})" class="favourite-btn action-btn">
            <i class="fa-regular fa-star d-block"></i>
          </button>`
          }
         
          ${
            contactList[i].isEmegency
              ? `  <button onclick="toggleEmegency(${i})" class="emergency-btn added-to-emergency action-btn">
            <i class="fa-solid fa-heart-pulse d-block"></i>
          </button>`
              : `    <button onclick="toggleEmegency(${i})" class="emergency-btn action-btn">
            <i class="fa-regular fa-heart d-block"></i>
          </button>`
          }
          <button data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="updateContact(${i})" class="edit-btn action-btn">
            <i class="fa-solid fa-pen d-block"></i>
          </button>
          <button onclick="deleteContact(${i})" class="delete-btn action-btn">
            <i class="fa-solid fa-trash d-block"></i>
          </button>
        </div>
      </div>

        </div>
      </div>
    `;
    }
    var rowBody = `<div class="row gy-3">
    ${box}
    </div>`;
    allContactCards.innerHTML = rowBody;
    //display favourites on disktop
    displayFavouritesOnDesktop();
    //display Emergency on desktop
    displayEmergencyContactsOnDesktop();
    //display favourites on mobile
    displayFavouritesOnMobile();
    //display emergency list on mobile
    displayEmergencyOnMobile();
    //set counts
    setCounts();
  } else {
    //show empty msg
    allContactCards.innerHTML = `  <div class="empty-state">
                <div
                  class="empty-icon d-flex justify-content-center align-items-center mb-3 mx-auto rounded-4"
                >
                  <i class="fa-solid fa-address-book d-block"></i>
                </div>
                <div class="empty-state-text text-center">
                  <p class="first">No contacts found</p>
                  <p class="mt-1 last">Click "Add Contact" to get started</p>
                </div>
              </div>`;

    displayFavouritesOnDesktop();
    displayEmergencyContactsOnDesktop();
    displayFavouritesOnMobile();
    displayEmergencyOnMobile();
    //set counts
    setCounts();
  }
}

// search
searchInput.oninput = searchContacts;
//search method
function searchContacts() {
  console.log(searchInput.value);

  // -----------------

  var box = ``;
  var isFound = false;
  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name
        .toLowerCase()
        .includes(searchInput.value.toLowerCase()) ||
      contactList[i].phone.includes(searchInput.value) ||
      contactList[i].email.includes(searchInput.value)
    ) {
      isFound = true;
      box += ` 
      <div class="col-md-6">
        <div class="contact-card shadow-sm rounded-4 h-100">
          <div class="contact-card-header">
            <div class="user-header d-flex align-items-start">
              <div class="profile-icon position-relative">
                ${
                  contactList[i].avatar == ""
                    ? `<div class="icon shadow-lg w-100 h-100 d-flex justify-content-center align-items-center">
                      ${contactList[i].name[0]}
                    </div>`
                    : `<div class="profile-img shadow-lg ">
                      <img
                        src="${contactList[i].avatar}"
                        alt=""
                        class="w-100 h-100 object-fit-cover"
                      />
                    </div>`
                }
                ${
                  contactList[i].isFavourite
                    ? ` <div class="favorites-icon d-flex justify-content-center align-items-center position-absolute">
                      <i class="fa-solid fa-star d-block"></i>
                    </div>`
                    : ``
                }
               ${
                 contactList[i].isEmegency
                   ? `<div class="emergency-icon d-flex justify-content-center align-items-center position-absolute">
                     <i class="fa-solid fa-heart-pulse d-block"></i>
                   </div>`
                   : ``
               }
               
              </div>
              <div class="contact-info pt-1 flex-grow-1">
                <h3 class="contact-name">${contactList[i].name}</h3>
                <div class="contact-phone d-flex align-items-center mt-1">
                  <div
                    class="phone-icon d-flex justify-content-center align-items-center"
                  >
                    <i class="fa-solid fa-phone d-block"></i>
                  </div>
                  <span class="phone-num">${contactList[i].phone}</span>
                </div>
              </div>
            </div>
            ${
              contactList[i].email != "" || contactList[i].address != ""
                ? `
                
             <div class="contact-details">
              ${
                contactList[i].email != ""
                  ? `
                   <div class="email mb-2 d-flex align-items-center">
                <div
                  class="emial-icon d-flex justify-content-center align-items-center"
                >
                  <i class="fa-solid fa-envelope d-block"></i>
                </div>
                <span class="email-text">${contactList[i].email}</span>
              </div>

                `
                  : ``
              }
              ${
                contactList[i].address != ""
                  ? `
                   <div class="address d-flex align-items-center">
                <div
                  class="address-icon d-flex justify-content-center align-items-center"
                >
                  <i class="fa-solid fa-location-dot d-block"></i>
                </div>
                <span class="address-text">${contactList[i].address}</span>
              </div>
                `
                  : ``
              }
           
            </div>
                
                `
                : ``
            }
            ${
              contactList[i].group != "" || contactList[i].isEmegency
                ? `
                    <div class="badges d-flex">
                        
                    ${
                      contactList[i].group == "work"
                        ? `<div class="group-badge work">work</div>`
                        : ``
                    }
                    ${
                      contactList[i].group == "family"
                        ? `<div class="group-badge family">family</div>`
                        : ``
                    }
                    ${
                      contactList[i].group == "school"
                        ? `<div class="group-badge school">school</div>`
                        : ``
                    }
                    ${
                      contactList[i].group == "friends"
                        ? `<div class="group-badge friends">friends</div>`
                        : ``
                    }
                    ${
                      contactList[i].group == "other"
                        ? `<div class="group-badge other">other</div>`
                        : ``
                    }
                    ${
                      contactList[i].isEmegency
                        ? ` <div class="emergency-bdage d-flex align-items-center">
                          <i class="fa-solid fa-heart-pulse d-block"></i>
                          Emergency
                        </div>`
                        : ``
                    }
                        
                       
                        
                        
                       
                    </div>

                `
                : ``
            }
              
          </div>

       
        <div class="contact-actions d-flex justify-content-between">
         <div class="call-mail-btns d-flex align-items-center">
          <a class="call-btn action-btn" href="tel:${contactList[i].phone}">
            <i class="fa-solid fa-phone"></i>
          </a>
          ${
            contactList[i].email != ""
              ? `
          ${
            contactList[i].isFavourite
              ? `  <a
            href="mailto:${contactList[i].email}"
            class="mail-btn action-btn favourite"
          >
            <i class="fa-solid fa-envelope d-block"></i>
          </a>`
              : ` <a href="mailto:${contactList[i].email}" class="mail-btn action-btn">
            <i class="fa-solid fa-envelope d-block"></i>
          </a>`
          }
          
          
          `
              : ``
          }
         
        </div>
        <div class="more-actions-btns d-flex align-items-center">
          ${
            contactList[i].isFavourite
              ? `   <button onclick="toggleFavourite(${i})" class="favourite-btn added-to-favourite action-btn">
            <i class="fa-solid fa-star d-block"></i>
          </button>`
              : ` <button onclick="toggleFavourite(${i})" class="favourite-btn action-btn">
            <i class="fa-regular fa-star d-block"></i>
          </button>`
          }
         
          ${
            contactList[i].isEmegency
              ? `  <button onclick="toggleEmegency(${i})" class="emergency-btn added-to-emergency action-btn">
            <i class="fa-solid fa-heart-pulse d-block"></i>
          </button>`
              : `    <button onclick="toggleEmegency(${i})" class="emergency-btn action-btn">
            <i class="fa-regular fa-heart d-block"></i>
          </button>`
          }
          <button data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="updateContact(${i})" class="edit-btn action-btn">
            <i class="fa-solid fa-pen d-block"></i>
          </button>
          <button onclick="deleteContact(${i})" class="delete-btn action-btn">
            <i class="fa-solid fa-trash d-block"></i>
          </button>
        </div>
      </div>

        </div>
      </div>
    `;
    }
  }
  if (isFound) {
    var rowBody = `<div class="row gy-3">
    ${box}
    </div>`;
    allContactCards.innerHTML = rowBody;
  } else {
    allContactCards.innerHTML = `
      <div class="empty-state">
                <div
                  class="empty-icon d-flex justify-content-center align-items-center mb-3 mx-auto rounded-4"
                >
                  <i class="fa-solid fa-address-book d-block"></i>
                </div>
                <div class="empty-state-text text-center">
                  <p class="first">No contacts found</p>
                  <p class="mt-1 last">Click "Add Contact" to get started</p>
                </div>
              </div>
     `;
  }

  // ------------------
}

//display emergency list on mobile
function displayEmergencyOnMobile() {
  if (emegencyList.length > 0) {
    var emergencyCards = ``;
    for (var i = 0; i < emegencyList.length; i++) {
      emergencyCards += `
                <div class="col-md-6">
                  <a href="tel:${
                    emegencyList[i].phone
                  }" class="d-flex align-items-center">
                    <div class="emergency-mobile-icon">
                      
                      ${
                        emegencyList[i].avatar == ""
                          ? `
                          <div
                        class="icon text-uppercase shadow-sm d-flex align-items-center justify-content-center w-100 h-100"
                      >
                        ${emegencyList[i].name[0]}
                      </div>
                        
                        `
                          : `
                           <div
                        class="mobile-contact-img shadow-sm w-100 h-100 d-flex align-items-center justify-content-center"
                      >
                        <img
                          src="${emegencyList[i].avatar}"
                          alt="${emegencyList[i].name}"
                          class="w-100 h-100 object-fit-cover"
                        />
                      </div>
                        
                        
                        `
                      }
                    
                   
                    </div>
                    <div class="emergency-mobile-text flex-grow-1">
                      <h4 class="mobile-contact-name">${
                        emegencyList[i].name
                      }</h4>
                      <p class="mobile-contact-num">${emegencyList[i].phone}</p>
                    </div>
                    <div
                      class="mobile-call-icon d-flex justify-content-center align-items-center"
                    >
                      <i class="fa-solid fa-phone d-block"></i>
                    </div>
                  </a>
                </div>
                      `;
    }

    var rowBody = `<div class="row gy-2">
    ${emergencyCards}
    </div`;
    emergencyCardsOnMobile.innerHTML = rowBody;
  } else {
    emergencyCardsOnMobile.innerHTML = `
              <div class="empty-state">
                <p class="text-center">No favorites yet</p>
              </div>

`;
  }
}

//display favourites on mobile

function displayFavouritesOnMobile() {
  if (favouriteList.length > 0) {
    var favouriteCards = ``;

    for (var i = 0; i < favouriteList.length; i++) {
      favouriteCards += `
                      <div class="col-md-6">
                  <a href="tel:${
                    favouriteList[i].phone
                  }" class="d-flex align-items-center">
                    <div class="favourite-mobile-icon">
                      
                    ${
                      favouriteList[i].avatar == ""
                        ? `
                        <div
                        class="icon text-uppercase shadow-sm d-flex align-items-center justify-content-center w-100 h-100"
                      >
                        ${favouriteList[i].name[0]}
                      </div>
                      
                      `
                        : `
                        <div
                        class="mobile-contact-img shadow-sm w-100 h-100 d-flex align-items-center justify-content-center"
                      >
                        <img
                          src="${favouriteList[i].avatar}"
                          alt="${favouriteList[i].name}"
                          class="w-100 h-100 object-fit-cover"
                        />
                      </div>
                      
                      
                      `
                    }
                  
                    
                    </div>
                    <div class="favourite-mobile-text flex-grow-1">
                      <h4 class="mobile-contact-name">${
                        favouriteList[i].name
                      }</h4>
                      <p class="mobile-contact-num">${
                        favouriteList[i].phone
                      }</p>
                    </div>
                    <div
                      class="mobile-call-icon d-flex justify-content-center align-items-center"
                    >
                      <i class="fa-solid fa-phone d-block"></i>
                    </div>
                  </a>
                </div>
      
      
      `;
    }

    var rowBody = `<div class="row gy-2">
   ${favouriteCards}
  </div>`;

    favouritesMobileCards.innerHTML = rowBody;
  } else {
    favouritesMobileCards.innerHTML = `
    <div class="empty-state">
                <p class="text-center">No favorites yet</p>
              </div>
    `;
  }
}

//display mergency list on desktop
function displayEmergencyContactsOnDesktop() {
  var emergencyCards = ``;
  if (emegencyList.length > 0) {
    for (var i = 0; i < emegencyList.length; i++) {
      emergencyCards += `
                      <div class="emergency-card d-flex align-items-center">
                  <div class="profile-emergency-icon">
                   
                    ${
                      emegencyList[i].avatar == ""
                        ? `
                        <div
                      class="emergency-icon shadow-sm text-uppercase w-100 h-100 d-flex justify-content-center align-items-center"
                    >
                      ${emegencyList[i].name[0]}
                    </div>
                      
                      `
                        : `
                         <div class="emergency-image w-100 h-100 shadow-sm">
                      <img
                        src="${emegencyList[i].avatar}"
                        class="w-100 h-100 object-fit-cover"
                        alt="${emegencyList[i].name}"
                      />
                    </div>
                      
                      `
                    }
                  </div>
                  <div class="flex-lg-grow-1">
                    <h4 class="emergency-contact-name">${
                      emegencyList[i].name
                    }</h4>
                    <p class="emergency-contact-phone">${
                      emegencyList[i].phone
                    }</p>
                  </div>
                  <a
                    href="tel:${emegencyList[i].phone}"
                    class="d-flex justify-content-center align-items-center"
                  >
                    <i class="fa-solid fa-phone d-block"></i>
                  </a>
                </div>
      
      `;
    }
    emergencyCardsOnDesktop.innerHTML = emergencyCards;
  } else {
    emergencyCardsOnDesktop.innerHTML = ` <div class="emergency-empty-state">
                  <p class="text-center">No emergency contacts</p>
                </div>`;
  }
}
//set counts stats info
function setCounts() {
  totlaContactCount.innerHTML = totalCountMange.innerHTML = contactList.length;
  totlaFavoritesCount.innerHTML = favouriteList.length;
  totlaEmergencyCount.innerHTML = emegencyList.length;
}

// display favourites on desktop
function displayFavouritesOnDesktop() {
  if (favouriteList.length > 0) {
    //display favourite contacts
    // favouriteCardsDesktop
    var favouriteCard = ``;
    for (var i = 0; i < favouriteList.length; i++) {
      favouriteCard += `
              <div class="favourite-card d-flex align-items-center">
                  <div class="profile-favourite-icon">
                    ${
                      favouriteList[i].avatar == ""
                        ? `
                       <div
                      class="favourite-icon shadow-sm text-uppercase w-100 h-100 d-flex justify-content-center align-items-center"
                    >
                      ${favouriteList[i].name[0]}
                    </div>
                      `
                        : `
                        <div class="favourite-image w-100 h-100 shadow-sm">
                      <img
                        src="${favouriteList[i].avatar}"
                        class="w-100 h-100 object-fit-cover"
                        alt="${favouriteList[i].name}"
                      />
                    </div>
                      
                      
                      `
                    }
                  </div>
                  <div class="flex-lg-grow-1">
                    <h4 class="fav-contact-name">${favouriteList[i].name}</h4>
                    <p class="fav-contact-phone">${favouriteList[i].phone}</p>
                  </div>
                  <a
                    href="tel:${favouriteList[i].phone}"
                    class="d-flex justify-content-center align-items-center"
                  >
                    <i class="fa-solid fa-phone d-block"></i>
                  </a>
                </div>
      
      `;
    }
    favouriteCardsDesktop.innerHTML = favouriteCard;
  } else {
    //display empty state msg
    favouriteCardsDesktop.innerHTML = `<div class="favourites-empty-state">
                  <p class="text-center">No favorites yet</p>
                </div>`;
  }
}

function toggleFavourite(index) {
  //update isFavourte
  contactList[index].isFavourite = !contactList[index].isFavourite;
  //set localStorage

  localStorage.setItem("contacts", JSON.stringify(contactList));
  //display
  displayAllContacts();
}
function toggleEmegency(index) {
  //update isEmergency
  contactList[index].isEmegency = !contactList[index].isEmegency;
  console.log(contactList);
  //set localStorage
  localStorage.setItem("contacts", JSON.stringify(contactList));
  //display
  displayAllContacts();
}

// update contact function
function updateContact(index) {
  currentIndex = index;
  console.log(index);
  if (contactList[index].avatar == "") {
    //have no img
    //display first char of your name in modal
    previewIcon.innerHTML = `  <div
                    id="userAvatarIcon"
                    class="fw-bold d-flex justify-content-center align-items-center"
                  >
                    ${contactList[index].name[0]}
                  </div>`;
  } else {
    //have an img
    //display your img in modal
    previewIcon.innerHTML = `<img
                    id="userAvatarImg"
                    src="${contactList[index].avatar}"
                    class="h-100 w-100 object-fit-cover rounded-circle"
                    alt="melad"
                  />`;

    avatarPathInput.value = contactList[index].avatar.split("/")[2];
  }

  fullNameInpt.value = contactList[index].name;
  phoneInput.value = contactList[index].phone;
  emailInput.value = contactList[index].email;
  addressInput.value = contactList[index].address;
  selectGroup.value = contactList[index].group;
  notesInput.value = contactList[index].notes;
  isFavouriteInput.checked = contactList[index].isFavourite;
  isEmergencyInput.checked = contactList[index].isEmegency;
  ModalLableElement.innerHTML = "Edit Contact";
}

// Delete Contact function
function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactList[index].name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    confirmButtonColor: "#d33",
  }).then((result) => {
    if (result.isConfirmed) {
      //delete the contact from the contact list
      contactList.splice(index, 1);
      //set localStorage
      localStorage.setItem("contacts", JSON.stringify(contactList));
      //display data after delete
      displayAllContacts();
    }
  });
}
//when click on add new contact
document.getElementById("add-contact-btn").onclick = function () {
  ModalLableElement.innerHTML = "Add New Contact";
  previewIcon.innerHTML = `<div
                    id="userAvatarIcon"
                    class="fw-bold d-flex justify-content-center align-items-center"
                  >
                    <i class="fa-solid fa-user"></i>
                  </div>`;
};
// when click on close or cancel : clear form
document
  .querySelector(".modal .btn-close")
  .addEventListener("click", function () {
    clearForm();
  });
document
  .querySelector(".modal #cancel-contact")
  .addEventListener("click", function () {
    clearForm();
  });

// clear form data

function clearForm() {
  fileInput.value = "";
  avatarPathInput.value = "";
  fullNameInpt.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  addressInput.value = "";
  notesInput.value = "";
  selectGroup.value = "";
  isFavouriteInput.checked = false;
  isEmergencyInput.checked = false;
}

//Validation Methods

fullNameInpt.oninput = validationName;
function validationName() {
  var msgName = document.getElementById("msgName");

  var text = fullNameInpt.value.trim();
  // var regex = /^[A-Za-z ]{2,50}$/;
  var regex = /^[A-Za-z\u0600-\u06FF ]{2,50}$/;
  if (text == "") {
    msgName.classList.add("d-none");
  } else {
    if (regex.test(text)) {
      msgName.classList.add("d-none");
      return true;
    } else {
      msgName.classList.remove("d-none");
      return false;
    }
  }
}

fullNameInpt.onblur = function () {
  if (fullNameInpt.value.trim() == "") {
    fullNameInpt.classList.remove("border-color-red");
  } else {
    if (validationName()) {
      fullNameInpt.classList.remove("border-color-red");
    } else {
      fullNameInpt.classList.add("border-color-red");
    }
  }
};

phoneInput.oninput = validationPhoneNumber;
function validationPhoneNumber() {
  var msgPhoneNumber = document.getElementById("msgPhoneNumber");

  var text = phoneInput.value.trim();
  var regex = /^(\+2)?01[0125]\d{8}$/;

  if (text == "") {
    msgPhoneNumber.classList.add("d-none");
  } else {
    if (regex.test(text)) {
      msgPhoneNumber.classList.add("d-none");
      return true;
    } else {
      msgPhoneNumber.classList.remove("d-none");
      return false;
    }
  }
}

phoneInput.onblur = function () {
  if (phoneInput.value.trim() == "") {
    phoneInput.classList.remove("border-color-red");
  } else {
    if (validationPhoneNumber()) {
      phoneInput.classList.remove("border-color-red");
    } else {
      phoneInput.classList.add("border-color-red");
    }
  }
};

emailInput.oninput = validationEmail;
function validationEmail() {
  var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var msgEmail = document.getElementById("msgEmail");
  var text = emailInput.value.trim();
  if (text == "") {
    msgEmail.classList.add("d-none");
  } else {
    if (regex.test(text)) {
      msgEmail.classList.add("d-none");
      return true;
    } else {
      msgEmail.classList.remove("d-none");
      return false;
    }
  }
}
emailInput.onblur = function () {
  if (emailInput.value.trim() == "") {
    emailInput.classList.remove("border-color-red");
  } else {
    if (validationEmail()) {
      emailInput.classList.remove("border-color-red");
    } else {
      emailInput.classList.add("border-color-red");
    }
  }
};

//close modal
function closeModal() {
  var modalElement = document.getElementById("exampleModal");
  var modal = bootstrap.Modal.getInstance(modalElement);
  modal.hide();
}

// when choose an profile img

fileInput.addEventListener("change", function () {
  var imgSrc;
  if (fileInput.files[0]) {
    imgSrc = `./imgs/${fileInput.files[0].name}`;
    previewIcon.innerHTML = `<img
                    id="userAvatarImg"
                    src="${imgSrc}"
                    class="h-100 w-100 object-fit-cover rounded-circle"
                    alt="melad"
                  />`;
  }
});
