window.addEventListener('scroll',function(){
    let header=this.document.querySelector("header");
    if(window.scrollY >50){
        header.classList.add("sticky-header");
    }else{
        header.classList.remove("sticky-header")
    }
})
let navLinks = document.querySelectorAll("header ul li a");

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        let targetId = this.getAttribute("data-target");
        let targetSection = document.getElementById(targetId);

        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80, // header height
                behavior: "smooth"
            });
        }
    });
});
