// we use webstorage instead of database
// we dont use 5mb for images, videos, send to cloud
// session storage for login/ussd/banking few minutes
// local storage for shopping cart, user preferences, dark mode, light mode
// local storage is more permanent than session storage
// local storage is not cleared when the browser is closed, while session storage is cleared when the browser is closed
// we can store, retrieve and remove items
localStorage.setItem()
localStorage.getItem()
localStorage.removeItem()

// temporary when you close or restart browser it goes away
sessionStorage.setItem()
sessionStsessionorage.getItem()
sessionStorage.removeItem()

localStorage.setItem("username", "Lyse"); // has to be in quotes because of json
localStorage.getItem("username");



