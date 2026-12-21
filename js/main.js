var image = document.getElementById("photoInput");
var displayPhoto = document.getElementById("photo-section");
var fullName = document.getElementById("fullName");
var phoneNumber = document.getElementById("phoneNumber");
var emailAddress = document.getElementById("emailAddress");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var favorite = document.getElementById("isFavorite");
var emergency = document.getElementById("isEmergency");

var deleteImage = document.getElementById("deleteImage");
var isDeleteImageClicked = false;

var listContact = [];

//^ display value in localstorage browser
if (localStorage.getItem("allContact")) {
  listContact = JSON.parse(localStorage.getItem("allContact"));
  displayAllContact(listContact);
  displayFovorite();
  displayEmergency();
} else {
  document.getElementById("contactsCount").innerHTML = 0;
  document.getElementById("totalContacts").innerHTML = 0;
  document.getElementById("favoritesCount").innerHTML = 0;
  document.getElementById("emergencyCount").innerHTML = 0;
}

//^ add value

function addContact() {
    var userContact = {
    image: image.files[0] ? image.files[0].name : "",
    name: fullName.value,
    phone: phoneNumber.value,
    email: emailAddress.value,
    address: address.value,
    group: group.value,
    notes: notes.value,
    favorite: favorite.checked,
    emergency: emergency.checked,
  };

  if (!validName()) {
    if (userContact.name.length >= 1) {
      messageOfError(
        "Invalid Name",
        "Name should contain only letters and spaces (2-50 characters)",
      );
      return;
    }
    messageOfError("Missing Name", "Please enter a name for the contact!");
    return;
  }

  if (!validPhone()) {
    if (userContact.phone.length >= 1) {
      messageOfError(
        "Invalid Phone",
        "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      );
      return;
    }
    messageOfError("Missing Phone", "Please enter a phone number!");
    return;
  }

  if (!validEmail()) {
    if (userContact.email.length >= 1) {
      messageOfError(
        "Invalid Email",
        "Please enter a valid email address",
      );
      return;
    }
  }

  var phoneValidation = PhoneOneValueInput(phoneNumber.value);
  if (!phoneValidation[0]) {
    messageOfDuplicate(phoneValidation[1]);
    return;
  }



  if(userContact.phone.includes("+20")){
    userContact.phone = "0" + userContact.phone.slice(3);
  }

  listContact.push(userContact);
  localStorage.setItem("allContact", JSON.stringify(listContact));
  clearInputValue();
  displayAllContact(listContact);
  displayFovorite();
  displayEmergency();

  closeContactModal();
  messageOfSuccess("Added");
}

//^ clear value
function clearInputValue() {
  image.value="";
  displayPhoto.innerHTML = `<i class="fas fa-user"></i>`;
  fullName.value = "";
  phoneNumber.value = "";
  emailAddress.value = "";
  address.value = "";
  group.value = "";
  notes.value = "";
  favorite.checked = false;
  emergency.checked = false;
  oldImage="";
}

//^ display first cracters
function getContactInitials(i) {
  var carcters = listContact[i].name.split(" ");
  return carcters.length > 1 ? carcters[0][0] + carcters[1][0] : carcters[0][0];
}

//^ display contacts list
function displayAllContact(arr) {
  var contacts = "";
  for (var i = 0; i < arr.length; i++) {
    contacts += `
            <div class="col-md-6 ">
              <div class="contact-card d-flex flex-column w-100 h-100">
                <div class="contact-header ">
                ${
                  arr[i].image
                    ? `<img width="70" height="70" class="rounded-4" src="../images/${arr[i].image}" alt="${getContactInitials(i)}">`
                    : `<div
                  class="contact-avatar bg-primary ${arr[i].favorite ? "favorite" : ""}  ${arr[i].emergency ? "emergency" : ""}"
                > ${getContactInitials(i)} </div>`
                } 
                
                  
                  <div class="contact-info">
                    <h4> ${arr[i].name} </h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${arr[i].phone}</span>
                  </div>

                  ${
                    arr[i].email
                      ? `
                  <div class="contact-detail email">
                  <i class="fas fa-envelope"></i>
                  <span>${arr[i].email}</span>
                  </div> `
                      : ""
                  }

                  ${
                    arr[i].address
                      ? `
                  <div class="contact-detail address">
                  <i class="fas fa-map-marker-alt"></i>
                  <span>${arr[i].address}</span>
                  </div> `
                      : ""
                  } 
                  </div>

                  <div class="contact-tags">

                  ${
                    arr[i].group
                      ? `
                <div class="contact-tags w-100  mb-1">
                  <span class="tag ${arr[i].group}"> ${arr[i].group}</span>
                </div> `
                      : ""
                  }

                  ${
                    arr[i].emergency
                      ? `
                    <span class="tag emergency ">
                    <i class="fas fa-heartbeat"></i>
                    Emergency
                    </span> `
                      : ""
                  }
                    
                </div>
                
                <div class="contact-actions mt-auto">
                  <button class="contact-action call" title="Call">
                    <a href="tel:${arr[i].phone}"><i class="fas fa-phone"></i></a>
                  </button>

                  <button class="contact-action   ${arr[i].email ? "email" : ""}   " title="Email">
                    ${arr[i].email ? '<a href="mailto:${arr[i].email}"><i class="fas fa-envelope"></i></a>' : ""}
                  </button>
                  <button 
                    onclick="switchingFavorite(${i})"
                    class="contact-action favorite ${arr[i].favorite ? "active" : ""}"
                    title="Favorite"
                  >
                    ${arr[i].favorite ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>'}
                  </button>
                  <button
                    onclick="switchingEmergency(${i})"
                    class="contact-action emergency ${arr[i].emergency ? "active" : ""}"
                    title="Emergency"
                  >
                    
                    ${arr[i].emergency ? '<i class="fas fa-heartbeat"></i>' : '<i class="far fa-heart"></i>'}
                  </button>
                  <button 
                  onclick="getTopUpdateValue(${i})"
                  class="contact-action update" title="Edit">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button 
                  onclick="deleteContact(${i})"
                  class="contact-action delete-btn" title="Delete">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            </div>`;
  }
  document.getElementById("rowData").innerHTML = contacts;
  document.getElementById("contactsCount").innerHTML = arr.length;
  document.getElementById("totalContacts").innerHTML = arr.length;
}

//^ display favorites list && emergency list
function displayFovorite() {
  var favoriteTotalNumber = 0;
  var favoriteList = "";
  for (var i = 0; i < listContact.length; i++) {
    if (listContact[i].favorite) {
      favoriteList += `
                  <div class="sidebar-contact-card">
                    <div class="sidebar-contact-avatar" style="background: #10B981">
                    ${
                    listContact[i].image
                    ? `<img width="70" height="70" src="../images/${listContact[i].image}" 
                    alt="${getContactInitials(i)}">`:
                      getContactInitials(i)}
                    </div>
                    <div class="sidebar-contact-info">
                      <h5>${listContact[i].name}</h5>
                      <p>${listContact[i].phone}</p>
                    </div>
                    <a
                      class="sidebar-call-btn favorites-call"
                      href="tel:${listContact[i].phone}"
                      >
                      <i class="fas fa-phone"></i>
                    </a>
                  </div>
              `;
      favoriteTotalNumber += 1;
      listContact[i];
    }
  }
  document.getElementById("favoritesList").innerHTML = favoriteList;
  document.getElementById("favoritesCount").innerHTML = favoriteTotalNumber;
}

function displayEmergency() {
  var emergencyList = "";
  var emergencyTotalNumber = 0;
  for (var i = 0; i < listContact.length; i++) {
    if (listContact[i].emergency) {
      emergencyList += `
                    <div class="sidebar-contact-card">
                      <div class="sidebar-contact-avatar" style="background: #EF4444">
                        ${
                        listContact[i].image
                        ? `<img width="70" height="70"  src="../images/${listContact[i].image}" 
                        alt="${getContactInitials(i)}">`:
                        getContactInitials(i)}
                      </div>
                      <div class="sidebar-contact-info">
                        <h5>${listContact[i].name}</h5>
                        <p>${listContact[i].phone}</p>
                      </div>

                        <a class="sidebar-call-btn emergency-call" 
                        href="tel:${listContact[i].phone}"><i class="fas fa-phone"></i></a>
                    </div>
                `;
      emergencyTotalNumber += 1;
    }
  }
  document.getElementById("emergencyList").innerHTML = emergencyList;
  document.getElementById("emergencyCount").innerHTML = emergencyTotalNumber;
}

//^ swaping icon fovorite && emergency
function switchingFavorite(i) {
  if (listContact[i].favorite) {
    listContact[i].favorite = false;
  } else {
    listContact[i].favorite = true;
  }
  displayAllContact(listContact);
  displayFovorite();
  localStorage.setItem("allContact", JSON.stringify(listContact));
}

function switchingEmergency(i) {
  if (listContact[i].emergency) {
    listContact[i].emergency = false;
  } else {
    listContact[i].emergency = true;
  }
  displayAllContact(listContact);
  displayEmergency();
  localStorage.setItem("allContact", JSON.stringify(listContact));
}

//^ delete
function deleteContact(index) {
  confirmDeletion("Contact").then((isConfirmed) => {
    if (isConfirmed) {
      listContact.splice(index, 1);
      displayAllContact(listContact);
      displayFovorite();
      displayEmergency();
      localStorage.setItem("allContact", JSON.stringify(listContact));
    }
  });
}

//^ search
function searchByAll() {
  var searchInput = document.getElementById("searchInput");
  var arr = [];
  for (var i = 0; i < listContact.length; i++) {
    if (
      listContact[i].name
        .toLowerCase()
        .includes(searchInput.value.trim().toLowerCase()) ||
      listContact[i].phone.includes(searchInput.value.trim()) ||
      listContact[i].email
        .toLowerCase()
        .includes(searchInput.value.trim().toLowerCase())
    ) {
      arr.push(listContact[i]);
    }
  }
  displayAllContact(arr);
}

//^ get top update value
var indexUpdate;
var oldImage = "";
function getTopUpdateValue(index) {
  indexUpdate = index;
  
  if (listContact[index].image) {
    oldImage = listContact[index].image;
    displayPhoto.innerHTML = `
      <img src="../images/${listContact[index].image}">`;
  } else {
    displayPhoto.innerHTML = `<i class="fas fa-user"></i>`;
  }
  fullName.value = listContact[index].name;
  phoneNumber.value = listContact[index].phone;
  emailAddress.value = listContact[index].email;
  address.value = listContact[index].address;
  group.value = listContact[index].group;
  notes.value = listContact[index].notes;
  favorite.checked = listContact[index].favorite;
  emergency.checked = listContact[index].emergency;

  document.getElementById("saveContactBtn").classList.add("d-none");
  document.getElementById("updateContactBtn").classList.remove("d-none");

  var modal = new bootstrap.Modal(document.getElementById("addContactModal"));
  modal.show();
}


//^ update
function updateElement() {
  if (!validName()) {
    if (fullName.value.length >= 1) {
      messageOfError(
        "Invalid Name",
        "Name should contain only letters and spaces (2-50 characters)",
      );
      return;
    }
    messageOfError("Missing Name", "Please enter a name for the contact!");
    return;
  }

  if (!validPhone()) {
    if (phoneNumber.value.length >= 1) {
      messageOfError(
        "Invalid Phone",
        "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      );
      return;
    }
    messageOfError("Missing Phone", "Please enter a phone number!");
    return;
  }

  if (!validEmail()) {
    if (emailAddress.value.length >= 1) {
      messageOfError(
        "Invalid Email",
        "Please enter a valid email address",
      );
      return;
    }
  }

  var phoneValidation = PhoneOneValueInput(phoneNumber.value ,indexUpdate);
  if (!phoneValidation[0]) {
    messageOfDuplicate(phoneValidation[1]);
    return;
  }

  if(phoneNumber.value.includes("+20")){
    listContact[indexUpdate].phone = "0" + phoneNumber.value.slice(3);
  }

  listContact[indexUpdate].image = image.files[0] ? image.files[0].name: !isDeleteImageClicked ? oldImage: "";
  listContact[indexUpdate].name = fullName.value;
  listContact[indexUpdate].email = emailAddress.value;
  listContact[indexUpdate].address = address.value;
  listContact[indexUpdate].group = group.value;
  listContact[indexUpdate].notes = notes.value;
  listContact[indexUpdate].favorite = favorite.checked;
  listContact[indexUpdate].emergency = emergency.checked;

  document.getElementById("saveContactBtn").classList.remove("d-none");
  document.getElementById("updateContactBtn").classList.add("d-none");

  localStorage.setItem("allContact", JSON.stringify(listContact));
  clearInputValue();
  displayAllContact(listContact);
  displayFovorite();
  displayEmergency();
  closeContactModal();
  messageOfSuccess("Updated");
}

//^ reset form cancel & X
function resetContactForm() {
  clearInputValue();
  document.getElementById("contactForm").reset();

  document.getElementById("saveContactBtn").classList.remove("d-none");
  document.getElementById("updateContactBtn").classList.add("d-none");
}

//^ close contact model
function closeContactModal() {
  const modalElement = document.getElementById("addContactModal");
  const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);

  modalInstance.hide();
}

//^ sweetalert // massige

function confirmDeletion(input1 ,input2="") {
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-danger",
      cancelButton: "btn btn-secondary",
    },
    buttonsStyling: false,
  });

  return swalWithBootstrapButtons
    .fire({
      title: "Delete " +input1 + "?",
      text: "Are you sure you want to delete "+ input2 + "Ahmed? This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
      reverseButtons: true,
    })
    .then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "Contact has been deleted",
          icon: "success",
          showConfirmButton: false,
          timer: 1500,
        });

        return true;
      }

      return false;
    });
}

function messageOfSuccess(input) {
  Swal.fire({
    position: "center",
    icon: "success",
    title: input + "!",
    text: "Contact has been " + input + " successfully.",
    showConfirmButton: false,
    timer: 1500,
  });
}

function messageOfError(input1, input2) {
  Swal.fire({
    icon: "error",
    title: input1,
    text: input2,
  });
}

function messageOfDuplicate(input) {
  Swal.fire({
    icon: "error",
    title: "Duplicate Phone Number",
    text: "A contact with this phone number already exists: " + input,
  });
}

//^ validation
function validName() {
  var validNameRegex = /^[a-z ]{2,50}$/i;
  if (validNameRegex.test(fullName.value)) {
    document.getElementById("validName").classList.add("d-none");
    return true;
  } else {
    document.getElementById("validName").classList.remove("d-none");
    return false;
  }
}

function validPhone() {
  var validPhoneRegex = /^(\+2)?01[0125]\d{8}$/;
  if (validPhoneRegex.test(phoneNumber.value)) {
    document.getElementById("validPhone").classList.add("d-none");
    return true;
  } else {
    document.getElementById("validPhone").classList.remove("d-none");
    return false;
  }
}

function validEmail() {
  var validEmailRegex = /^\w+@(gmail|Outlook|Yahoo)\.com$/i;
  if (validEmailRegex.test(emailAddress.value)) {
    document.getElementById("validEmail").classList.add("d-none");
    return true;
  } else {
    document.getElementById("validEmail").classList.remove("d-none");
    return false;
  }
}

//^ valid phone not repeated
function PhoneOneValueInput(input,index=-1) {
    if(input.includes("+20")){
    input = "0" + input.slice(3);
  }
  for (var i = 0; i < listContact.length; i++) {
    if(i == index){
      continue;
    }
    if (input == listContact[i].phone ) {
      return [false, listContact[i].name];
    }
  }
  return [true];
}



//^ display photo at add
image.onchange = function () {
displayPhoto.innerHTML = `<img src="../images/${image.files[0].name}">`;

} 

//^ delete photo before add
function deleteImageInput() {
  confirmDeletion("image" , "image at").then((isConfirmed) => {
    if (isConfirmed) {
      image.value = "";
      displayPhoto.innerHTML = `<i class="fas fa-user"></i>`;
      isDeleteImageClicked = true;
    }
  });
}




//^ display delete at icon 
displayPhoto.addEventListener("mouseenter", function () {
  if(image.value || oldImage){
    deleteImage.classList.remove("d-none");
  }else{
    deleteImage.classList.add("d-none");
  }
});

displayPhoto.addEventListener("mouseleave", function () {
  deleteImage.classList.add("d-none");
});



// function checkImage(){
//   if(image.value || oldImage){
//     deleteImage.classList.remove("d-none");
//   }else{
//     deleteImage.classList.add("d-none");
//   }
// }


