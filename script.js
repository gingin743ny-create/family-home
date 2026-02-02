import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
 getFirestore,
 collection,
 onSnapshot,
 doc,
 updateDoc,
 deleteDoc
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

const firebaseConfig={
 apiKey:"AIzaSyCCYXz3TptJMyitSU7ZXfwiIrRxnptON9s",
 authDomain:"family-home-f5e78.firebaseapp.com",
 projectId:"family-home-f5e78",
};

const app=initializeApp(firebaseConfig);
const db=getFirestore(app);

const list=document.getElementById("list");

onSnapshot(collection(db,"people"),snap=>{
 list.innerHTML="";
 snap.forEach(d=>{
  const x=d.data();

  list.innerHTML+=`
  <tr>
   <td>${x.name}</td>
   <td class="${x.status=="อยู่บ้าน"?"green":"red"}">${x.status}</td>
   <td>${x.time}</td>
   <td>
    <button onclick="toggle('${d.id}','${x.status}')">
     ${x.status=="อยู่บ้าน"?"ออกบ้าน":"เข้าบ้าน"}
    </button>
    <button class="del" onclick="removeP('${d.id}')">ลบ</button>
   </td>
  </tr>
  `;
 });
});

window.toggle=async(id,s)=>{
 await updateDoc(doc(db,"people",id),{
  status:s=="อยู่บ้าน"?"ออกบ้าน":"อยู่บ้าน",
  time:new Date().toLocaleString("th-TH")
 });
};

window.removeP=async(id)=>{
 if(confirm("ลบไหม")){
  await deleteDoc(doc(db,"people",id));
 }
};
