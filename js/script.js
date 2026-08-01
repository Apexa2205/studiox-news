/* =====================================================
   STUDIO X NEWS
   Main JavaScript
===================================================== */



document.addEventListener("DOMContentLoaded", function () {



/* =====================================================
   MOBILE MENU TOGGLE
===================================================== */


const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector(".navigation");


if(menuButton){

    menuButton.addEventListener("click",()=>{

        navigation.classList.toggle("active");

        menuButton.classList.toggle("open");


    });

}






/* =====================================================
   DARK MODE
===================================================== */


const darkButton = document.getElementById("darkMode");


if(darkButton){


darkButton.addEventListener("click",()=>{


document.body.classList.toggle("dark-mode");



let icon = darkButton.querySelector("i");


if(document.body.classList.contains("dark-mode")){


icon.classList.remove("fa-moon");

icon.classList.add("fa-sun");


}else{


icon.classList.remove("fa-sun");

icon.classList.add("fa-moon");


}



});


}







/* =====================================================
   SEARCH BUTTON
===================================================== */


const searchButton = document.getElementById("searchBtn");



if(searchButton){


searchButton.addEventListener("click",()=>{


let searchBox = document.createElement("div");


searchBox.className="search-popup";



searchBox.innerHTML=`

<div class="search-container">


<button class="close-search">
<i class="fa fa-times"></i>
</button>


<h2>
Search News
</h2>


<input 
type="text"
placeholder="Search articles...">


<button class="search-submit">
Search
</button>


</div>

`;



document.body.appendChild(searchBox);




document.querySelector(".close-search")
.addEventListener("click",()=>{


searchBox.remove();


});



});



}







/* =====================================================
   STICKY HEADER
===================================================== */


const header=document.querySelector(".header");



window.addEventListener("scroll",()=>{


if(window.scrollY > 150){


header.classList.add("sticky");


}else{


header.classList.remove("sticky");


}



});







/* =====================================================
   SCROLL REVEAL ANIMATION
===================================================== */


const revealElements=document.querySelectorAll(
".news-card,.category-grid div,.video-card"
);



const observer=new IntersectionObserver((entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){


entry.target.classList.add("show");


}



});


},
{
threshold:0.15
});



revealElements.forEach(element=>{


observer.observe(element);


});









/* =====================================================
   HERO IMAGE SLIDER
===================================================== */
/* =====================================================
   HERO IMAGE + TITLE SLIDER
===================================================== */


const heroSlides = [

    {
        image: "assets/images/hero.jpg",
        category: "Politics",
        title: "Major headline story goes here with engaging news title",
        description: "Latest updates and important information from around the world."
    },

    {
        image: "assets/images/news1.jpg",
        category: "Business",
        title: "Global markets show positive growth this year",
        description: "Business leaders discuss new opportunities and economic changes."
    },

    {
        image: "assets/images/news2.jpg",
        category: "Technology",
        title: "Technology innovation changing the future",
        description: "New technology solutions are transforming industries worldwide."
    }

];


let currentImage = 0;


const heroImage = document.querySelector(".main-story img");
const heroCategory = document.querySelector(".overlay .category");
const heroTitle = document.querySelector(".overlay h1");
const heroDescription = document.querySelector(".overlay p");



if(heroImage){


setInterval(() => {


currentImage++;


if(currentImage >= heroSlides.length){

    currentImage = 0;

}



const slide = heroSlides[currentImage];



heroImage.style.opacity="0";



setTimeout(()=>{


heroImage.src = slide.image;

heroCategory.textContent = slide.category;

heroTitle.textContent = slide.title;

heroDescription.textContent = slide.description;



heroImage.style.opacity="1";



},400);



},5000);



}


/* =====================================================
   NEWS TICKER SPEED CONTROL
===================================================== */


const ticker=document.querySelector(".ticker p");


if(ticker){


ticker.addEventListener("mouseenter",()=>{


ticker.style.animationPlayState="paused";


});


ticker.addEventListener("mouseleave",()=>{


ticker.style.animationPlayState="running";


});


}







/* =====================================================
   CLOSE MOBILE MENU WHEN CLICK OUTSIDE
===================================================== */


document.addEventListener("click",(event)=>{


if(

navigation &&
navigation.classList.contains("active") &&
!navigation.contains(event.target) &&
!menuButton.contains(event.target)

){


navigation.classList.remove("active");


}


});








/* =====================================================
   AUTO UPDATE COPYRIGHT YEAR
===================================================== */


const copyright=document.querySelector(".copyright");



if(copyright){


const year=new Date().getFullYear();


copyright.innerHTML =
`© ${year} Studio X News. All Rights Reserved.`;


}






});