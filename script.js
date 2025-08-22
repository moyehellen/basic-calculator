// addition fuction
function add(){
    // getting the value of my two input
    let inputone = document.getElementById("one").value
    let inputtwo = document.getElementById("").value
    // creating varlable to store a result

    let result= parseInt(inputone) + parseInt(inputtwo)

    //displaying result
    document.getElementById("result").innerHTML=result
}
// subtract fuction
function sub(){
    // getting the value of my input fields
    let inputone = document.getElementById("one").value
    let inputtwo = document.getElementById("").value

 // creating a varlable to store a result

    let result= parseInt(inputone) - parseInt(inputtwo)

    //displaying result
 document.getElementById("result").innerHTML=result
}
// divide fuction
function div(){
 // getting the value of my input fields
    let inputone = document.getElementById("one").value
    let inputtwo = document.getElementById("").value 

    // creating a varlable to store a result
       let result= parseInt(inputone) / parseInt(inputtwo)

      
    //displaying result
     document.getElementById("result").innerHTML=result
}
// multiply fuction
function mul(){
// getting the value of my input fields
    let inputone = document.getElementById("one").value
    let inputtwo = document.getElementById("").value 
    
   // creating a varlable to store a result
    let result= parseInt(inputone) * parseInt(inputtwo) 

   //displaying result
       document.getElementById("result").innerHTML=result
} 
    


