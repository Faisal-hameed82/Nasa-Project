   
   // Replace ./data.json with your JSON feed
   
function loadJSON(){


fetch("https://api.nasa.gov/planetary/apod?api_key=eRUHLhK4xg8pSuOSA5lqUVwvgD60bRIvPHS6DylP")
  .then(response => {
    return response.json()
  })
  .then(data => {
    //   parse json here
    console.log(data);
    var myObj = JSON.stringify(data);
    var Obj = JSON.parse(myObj);
   document.getElementById("head").innerHTML = Obj.explanation;
	
	
	 document.getElementById("image").src = Obj.hdurl;
	
  console.log(Obj.hdurl);
  })
  .catch(err => {
    // Do something for an error here
  });
   }
   loadJSON();





