// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAnalytics} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-analytics.js";
import {getFirestore, initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";



const firebaseConfig = {
      apiKey: "AIzaSyB86op414O_iaM7I2HLH9YF8funXe8AssE",
      authDomain: "arcor-ventas.firebaseapp.com",
      projectId: "arcor-ventas",
      storageBucket: "arcor-ventas.firebasestorage.app",
      messagingSenderId: "1089608560162",
      appId: "1:1089608560162:web:31802389e01dc4f431647b",
      measurementId: "G-5ZBFNHCR0J"
    };
// TODO: Add SDKs for Firebase products that you want to use
    // https://firebase.google.com/docs/web/setup#available-libraries

    // Your web app's Firebase configuration
    // For Firebase JS SDK v7.20.0 and later, measurementId is optional

// Initialize Firebase
    const app = initializeApp(firebaseConfig);
    const analytics = getAnalytics(app);
    const db = initializeFirestore(app,{
        localCache : persistentLocalCache({
        tabManager: persistentMultipleTabManager()
      })


    });

  export {firebaseConfig,db}