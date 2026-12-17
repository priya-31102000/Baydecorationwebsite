const navButtons=[...document.querySelectorAll("nav button")];
const pages=[...document.querySelectorAll(".page")];
function showPage(pageId, updateHash=true){
  const target=pages.find(page=>page.id===pageId) || pages[0];
  navButtons.forEach(button=>button.classList.toggle("active",button.dataset.page===target.id));
  pages.forEach(page=>page.classList.toggle("active",page.id===target.id));
  if(updateHash){
    history.replaceState(null,"",`#${target.id}`);
  }
}
navButtons.forEach(button=>button.addEventListener("click",()=>showPage(button.dataset.page)));
window.addEventListener("hashchange",()=>showPage(location.hash.slice(1),false));
showPage(location.hash.slice(1) || "crew",false);

const offerDialog=document.querySelector("#offerDialog");
document.querySelectorAll(".gift").forEach((gift,index)=>{
  gift.addEventListener("click",()=>{
    gift.classList.add("open");
    launchConfetti(gift);
    setTimeout(()=>{
      document.querySelector("#offerName").textContent=gift.dataset.offer;
      document.querySelector("#offerValue").textContent=["10%","20%","25%"][index%3];
      offerDialog.showModal();
    },260);
  });
});
function launchConfetti(origin){
  const rect=origin.getBoundingClientRect();
  const centerX=rect.left+rect.width/2;
  const centerY=rect.top+rect.height/2;
  const colors=["#ffcc33","#ef476f","#06d6a0","#118ab2","#ffffff","#7b61ff"];
  for(let i=0;i<55;i++){
    const piece=document.createElement("i");
    piece.className="confetti";
    piece.style.left=`${centerX}px`;
    piece.style.top=`${centerY}px`;
    piece.style.background=colors[i%colors.length];
    piece.style.borderRadius=i%3===0?"50%":"1px";
    piece.style.setProperty("--confetti-x",`${(Math.random()-.5)*520}px`);
    piece.style.setProperty("--confetti-y",`${-120-Math.random()*300}px`);
    piece.style.setProperty("--confetti-r",`${Math.random()*720-360}deg`);
    piece.style.animationDelay=`${Math.random()*0.12}s`;
    document.body.appendChild(piece);
    setTimeout(()=>piece.remove(),1700);
  }
}
document.querySelectorAll("dialog .close").forEach(button=>button.addEventListener("click",()=>button.closest("dialog").close()));

const storyDialog=document.querySelector("#storyDialog");
document.querySelectorAll("[data-story]").forEach(button=>button.addEventListener("click",()=>{
  document.querySelector("#storyTitle").textContent=button.dataset.story;
  storyDialog.showModal();
}));

const aiForm=document.querySelector("#aiForm");
const aiInput=document.querySelector("#aiInput");
const aiMessages=document.querySelector("#aiMessages");
function addChatMessage(text,sender){
  const message=document.createElement("div");
  message.className=`chat-message ${sender}`;
  message.textContent=text;
  aiMessages.appendChild(message);
  aiMessages.scrollTop=aiMessages.scrollHeight;
}
addChatMessage("Ho ho hello! Where shall we go next?","assistant");
function santaAnswer(question){
  const text=question.toLowerCase();
  if(text.includes("crew")) return "Meet the Flight Crew: team talent, roles and skills.";
  if(text.includes("roadmap")||text.includes("flight path")) return "Flight Path: arrivals, present momentum and future departures.";
  if(text.includes("future")||text.includes("next")) return "The next milestone: imagine and create what comes next.";
  return "Ho ho! Ask me about the crew, roadmap or next milestone.";
}
aiForm.addEventListener("submit",event=>{
  event.preventDefault();
  const question=aiInput.value.trim();
  if(!question) return;
  addChatMessage(question,"user");
  addChatMessage(santaAnswer(question),"assistant");
  aiInput.value="";
});
