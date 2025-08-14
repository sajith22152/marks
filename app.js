// Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyCzVI0FGzRpNNcl823G2GUwweQf2NA_SJw",
    authDomain: "marks-25285.firebaseapp.com",
    databaseURL: "https://marks-25285-default-rtdb.firebaseio.com/",
    projectId: "marks-25285",
    storageBucket: "marks-25285.firebasestorage.app",
    messagingSenderId: "464188238169",
    appId: "1:464188238169:web:17eee96567afeeffc58448"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.database();

const form = document.getElementById('marksForm');
const message = document.getElementById('message');

form.addEventListener('submit', (e) => {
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

    const newStudentKey = db.ref().child('students').push().key;

    db.ref('students/' + newStudentKey).set(studentData)
    .then(() => {
        message.innerText = "දත්ත සාර්ථකව සුරක්ෂිතයි!";
        form.reset();
    })
    .catch((error) => {
        message.innerText = "දෝෂයක්: " + error.message;
    });
});
