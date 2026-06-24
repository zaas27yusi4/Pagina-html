import{ collection,getDocs,addDoc } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";
import { db } from "../config.js"; // Importamos el 'db' que exportamos en config.js

export { db, collection, getDocs, addDoc };