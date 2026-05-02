import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore, addDoc, collection, getDocs, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyACTXfs1HwDs5ikjGRCRjsbgzQtLj5H7L4",
  authDomain: "expense-app-e897a.firebaseapp.com",
  projectId: "expense-app-e897a",
  storageBucket: "expense-app-e897a.firebasestorage.app",
  messagingSenderId: "47942267666",
  appId: "1:47942267666:web:c5ab164835d947aae1b9cb",
  measurementId: "G-KTXGTZ56T5"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// ➕ Add Expense (Storage မပါဘဲ)
async function addExpense() {
  const user = document.getElementById("user").value;
  const name = document.getElementById("name").value;
  const amount = document.getElementById("amount").value;
  const date = document.getElementById("date").value;

  if (!user || !name || !amount || !date) {
    alert("အချက်အလက် အကုန်ဖြည့်ပါဦး");
    return;
  }

  await addDoc(collection(db, "expenses"), {
    user, name, amount: Number(amount), date, createdAt: new Date()
  });

  alert("Saved Successfully!");
  loadExpenses();
}

// 🗑 Delete
async function deleteExpense(id) {
  if(confirm("ဖျက်မှာ သေချာလား?")) {
    await deleteDoc(doc(db, "expenses", id));
    loadExpenses();
  }
}

// 📋 Load + Total
async function loadExpenses() {
  const list = document.getElementById("list");
  const totalEl = document.getElementById("total");
  const monthTotalEl = document.getElementById("monthTotal");

  list.innerHTML = "";
  let total = 0;
  let monthTotal = 0;

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const querySnapshot = await getDocs(collection(db, "expenses"));

  querySnapshot.forEach((docItem) => {
    const data = docItem.data();
    total += Number(data.amount);

    const expenseDate = new Date(data.date);
    if (expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear) {
      monthTotal += Number(data.amount);
    }

    const li = document.createElement("li");
    li.style.marginBottom = "10px";
    li.innerHTML = `
      <b>${data.date}</b> - ${data.user}: ${data.name} (<b>${data.amount} 円</b>)
      <button onclick="deleteExpense('${docItem.id}')" style="margin-left:10px; color:red;">Delete</button>
    `;
    list.appendChild(li);
  });

  totalEl.innerText = total;
  monthTotalEl.innerText = monthTotal;
}

loadExpenses();

window.addExpense = addExpense;
window.deleteExpense = deleteExpense;
