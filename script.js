const textarea = document.getElementById("news");

textarea.addEventListener("input", function(){

    let total = textarea.value.length;

    console.log("Characters :", total);

});