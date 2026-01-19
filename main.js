// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

//GANTI DENGAN FIREBASE CONFIG 
const firebaseConfig = {
  apiKey: "AIzaSyA2uMQ-SO6cfFcAmoKbaBNDh_N34TYU68o",
  authDomain: "insancemerlang-c6ff2.firebaseapp.com",
  projectId: "insancemerlang-c6ff2",
  storageBucket: "insancemerlang-c6ff2.firebasestorage.app",
  messagingSenderId: "996228614767",
  appId: "1:996228614767:web:715bac465789728e9b9b9a"
}
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const filmCollection = collection(db, "film")

//fungsi untuk menampilkan daftar film dan drama
export async function daftarFilm() {
  // Tab to edit
}

//fungsi untuk menambahkan film atau drama baru
export async function tambahFilm(data) {
  
  // ambil nilai dari form
  const Judul = document.getElementById('Judul').value
  const Sinopsis = document.getElementById('Sinopsis').value
  const Aktor = document.getElementById('Aktor').value

  // tambahkan data ke firestore
  await addDoc(filmCollection, {
    nis: judul,
    nama: sinopsis,
    kelas: aktor 
  })

  // alihkan ke halaman daftar film
  window.location.href = 'daftar.html'
}