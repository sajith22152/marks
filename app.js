// Firebase v9+ modular import
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";
import { getDatabase, ref, set, push, onValue } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-database.js";

// Firebase Config
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_AUTH_DOMAIN",
    databaseURL: "YOUR_DATABASE_URL",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_STORAGE_BUCKET",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

const form = document.getElementById('marksForm');
const message = document.getElementById('message');
const studentsTable = document.querySelector("#studentsTable tbody");

// Save Form Data
form.addEventListener('submit', (e)=>{
    e.preventDefault();

    const studentData = {
        name: document.getElementById('studentName').value,
        buddhagama: [
            parseInt(document.getElementById('buddhagama1').value),
            parseInt(document.getElementById('buddhagama2').value),
            parseInt(document.getElementById('buddhagama3').value)
        ],
        sinhala: [
            parseInt(document.getElementById('sinhala1').value),
            parseInt(document.getElementById('sinhala2').value),
            parseInt(document.getElementById('sinhala3').value)
        ]
    };

    const newStudentKey = push(ref(db, 'students')).key;

    set(ref(db, 'students/' + newStudentKey), studentData)
    .then(()=>{
        message.innerText = "දත්ත සාර්ථකව සුරක්ෂිතයි!";
        form.reset();
    })
    .catch(err=>{
        message.innerText = "දෝෂයක්: "+err.message;
    });
});

// Display Data
const studentsRef = ref(db, 'students');
onValue(studentsRef, (snapshot)=>{
    studentsTable.innerHTML = "";
    snapshot.forEach(childSnapshot=>{
        const data = childSnapshot.val();
        const row = `<tr>
            <td>${data.name}</td>
            <td>${data.buddhagama[0]}</td>
            <td>${data.buddhagama[1]}</td>
            <td>${data.buddhagama[2]}</td>
            <td>${data.sinhala[0]}</td>
            <td>${data.sinhala[1]}</td>
            <td>${data.sinhala[2]}</td>
        </tr>`;
        studentsTable.innerHTML += row;
    });
});
