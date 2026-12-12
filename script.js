import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getDatabase,
  ref,
  onValue,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyC1P4lTY5-mN9bJfzVqyVtWCjpGa46q05U",
  authDomain: "conference-2027-ef3bf.firebaseapp.com",
  databaseURL: "https://conference-2027-ef3bf-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "conference-2027-ef3bf",
  storageBucket: "conference-2027-ef3bf.firebasestorage.app",
  messagingSenderId: "833827114736",
  appId: "1:833827114736:web:b83a537e797e2d254b7c35",
  measurementId: "G-V5HEV6ED8Q"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const tableBody = document.getElementById("tableBody");

onValue(ref(db, "requests"), (snapshot) => {
  tableBody.innerHTML = "";
  let counter = 1;

  snapshot.forEach((child) => {
    const data = child.val();

    const consultantFull = data.consultantOptional
      ? `${data.consultant}, </br>${data.consultantOptional}`
      : data.consultant;

    const row = `
      <tr>
        <th>${counter++}</th>
        <td>${data.firstName}</td>
        <td>${data.surname}</td>
        <td>${data.lastName}</td>
        <td>${data.status}</td>
        <td>${data.speciality}</td>
        <td>${data.institution}</td>
        <td>${data.topic}</td>
        <td>${consultantFull}</td>
        <td>${data.thematicDirection}</td>
        <td>${data.software}</td>
      </tr>
    `;

    tableBody.innerHTML += row;
  });
});
