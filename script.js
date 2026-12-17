const menuButton=document.querySelector(".mobile-menu");const sidebar=document.querySelector(".sidebar");
if(menuButton&&sidebar){menuButton.addEventListener("click",()=>sidebar.classList.toggle("open"));
document.addEventListener("click",e=>{if(innerWidth<=680&&sidebar.classList.contains("open")&&!sidebar.contains(e.target)&&!menuButton.contains(e.target))sidebar.classList.remove("open");});}