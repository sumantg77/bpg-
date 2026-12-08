import { auth } from "./firebase-init.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const link = document.getElementById("auth-link");

if (link) {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      link.textContent = "Log out";
      link.href = "#";
      link.onclick = async (e) => {
        e.preventDefault();
        await signOut(auth);
        location.href = "index.html";
      };
    } else {
      link.textContent = "Login";
      link.href = "login.html";
      link.onclick = null;
    }
  });
}
