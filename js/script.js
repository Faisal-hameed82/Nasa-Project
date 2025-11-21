/*
******************Gallery-Nasa.html *************
*/

/*imageslider*/

var slideIndex = 1;
showDivs(slideIndex);

function plusDivs(n) {
  showDivs(slideIndex += n);
}

function showDivs(n) {
  var i;
  var x = document.getElementsByClassName("gallerySlides");
  if (n > x.length) {slideIndex = 1}
  if (n < 1) {slideIndex = x.length}
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";  
  }
  x[slideIndex-1].style.display = "block";  
}

/*imageslider-ends*/
/*
Image Gallery view-more button
*/
function display(){
	var view_images = document.getElementById("more_images");

	if( view_images.style.display == "none"){
	   view_images.style.display= "block";

	   document.getElementById("btn_text").innerHTML = "Hide";
	   
	   }else{
		   view_images.style.display= "none";
document.getElementById("btn_text").innerHTML = "View More";
	   

	   }}





/*
****************** end of Gallery-view-more button  
*************
*/