// js/firebase-config.js

/**
 * @fileoverview Modul ini berisi konfigurasi inisialisasi Firebase menggunakan gaya Compat (v8).
 * Catatan: Variabel 'db' harus dideklarasikan dengan 'var' atau diakses secara global agar terlihat di modul lain.
 */

const firebaseConfig = {
  apiKey: "AIzaSyASOr8Z_CDTNNtsfOzovX8od9qivWgVWos",
    authDomain: "aplikasinilaiinputmahasi-9f24d.firebaseapp.com",
    projectId: "aplikasinilaiinputmahasi-9f24d",
    storageBucket: "aplikasinilaiinputmahasi-9f24d.firebasestorage.app",
    messagingSenderId: "690587007657",
    appId: "1:690587007657:web:eb0db1848d058bd39b87b8",
    measurementId: "G-5XZZK98VNM"
};

// Inisialisasi Firebase (Gaya Compat)
firebase.initializeApp(firebaseConfig);

// Inisialisasi Cloud Firestore dan menjadikannya variabel global
var db = firebase.firestore();