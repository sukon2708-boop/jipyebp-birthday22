const modalBackdrop = document.getElementById("modalBackdrop");
const closeBtn = document.getElementById("closeModalBtn");
const openLetter = document.getElementById("openLetter");
const readBtn = document.getElementById("readBtn");
const letterText = document.getElementById("letterText");

// ✅ แก้ข้อความจดหมายตรงนี้ได้เลย
const MESSAGE = `
Happy birthday kt x ‘ nakaaa  🧚🏻‍♀️🎂  
ขอให้เธอมีความสุข ร่างกายแข็งเเรง เป็น(เหล่าก่ง)ที่เปย์เค้าตลอดไป 
ให้เธอสมหวัง เเละประสบความสำเร็จในทุกๆด้านของชีวิต 
เธอจะได้มาเปย์เค้าต่อ ฮี่ฮี่ๆๆ

luvv you juppp😚💖
`;

function open(){
  letterText.textContent = MESSAGE.trim();
  modalBackdrop.style.display = "flex";
}
function close(){ modalBackdrop.style.display = "none"; }

openLetter.addEventListener("click", open);
readBtn.addEventListener("click", open);
closeBtn.addEventListener("click", close);
modalBackdrop.addEventListener("click", (e)=>{
  if(e.target === modalBackdrop) close();
});
