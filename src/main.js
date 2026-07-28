import deleteData from "./API/delete";
import getData from "./API/get";
import patchData from "./API/patch";
import postData from "./API/post";
import updateData from "./API/put";
import "./style.css";

document.querySelector("#app").innerHTML = "<h1>Hello World</h1>";

const URL = "http://localhost:3000/users";

// 1. GET
// getData(URL)
//   .then((data) => console.log(data))
//   .catch((err) => console.error("Error", error));

// 2. PUT
// const newUser = {
//   id: "3",
//   name: "Alex Smith",
//   email: "alexsmith@email.com",
// };

// postData(URL, newUser)
//   .then((createdUser) => console.log("Created user", createdUser))
//   .catch((err) => console.error("Failed to create user", err));

//  3. DELETE
// deleteData(URL, 2)
//   .then((deletedUser) => console.log("Deleted user", deletedUser))
//   .catch((err) => console.error(err));

// 4. PUT
// const updatedUser = {
//   id: "1",
//   name: "John Doe",
//   email: "johndoe57@email.com",
// };

// updateData(URL, 1, updatedUser)
//   .then((updatedUser) => console.log(updatedUser))
//   .catch((err) => console.error("Error doing update"));

//5. PATCH
const patchPayload = {
  email: "janedoeupdated@email.com",
};

patchData(URL, 2, patchPayload)
  .then((updatedUser) => console.log("User Patched: ", updatedUser))
  .catch((error) => console.error(error));
