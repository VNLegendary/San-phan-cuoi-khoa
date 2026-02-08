function selectSize(el){

document.querySelectorAll(".size-btn").forEach(btn=>{
btn.classList.remove("active");
});

el.classList.add("active");

}
