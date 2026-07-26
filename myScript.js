// first page/dashboard
const dashboard= document.querySelector(".container");
const addButton= document.querySelector(".add");
const table= document.querySelector("main")

addButton.addEventListener("click", function() {
     dashboard.style.display= "none";
     table.style.display= "table";
})






//The main business. declaring the table data
//input functionality
const courseTitle= document.querySelector(".course");
const courseUnit= document.querySelector(".unit");
const scoreInput= document.querySelector(".score");
const grade= document.querySelector(".grade");
const gradePoint= document.querySelector(".GP");
const qualityPoint= document.querySelector(".point");


courseTitle.addEventListener("input", function(){
     courseTitle.value= courseTitle.value.toUpperCase();
})

//not accept more than 2 input
scoreInput.addEventListener("input", function(){
    if (scoreInput.value.length > 2) {
    scoreInput.value = scoreInput.value.slice(0, 2);

}
})

//not to accept more than 1 input
courseUnit.addEventListener("input", function(){
     if (courseUnit.value.length > 1) {
    courseUnit.value = courseUnit.value.slice(0, 1);

}
} )






//duplicating
//Declaring the dublicate/specifying duplicate action
const addCourse= document.querySelector("#add") 
const tableBody= document.querySelector("tbody");    //the main body that contain the row we want to duplicate            //the table body that we want to duplicate          

//declaring serial number for updating
const serialNumber= document.querySelector(".serialNo"); 

//updating serial number
function updateSerialNumbers() {
    const rows = tableBody.querySelectorAll("tr");

    rows.forEach((row, index) => {
        row.querySelector(".serialNo").textContent = index + 1;
    });
}

addCourse.addEventListener("click", function(){
   const firstRow = tableBody.rows[0];
    const newRow = firstRow.cloneNode(true);


    // Clear all input fields
newRow.querySelector(".course").value = "";
newRow.querySelector(".unit").value = "";
newRow.querySelector(".score").value = "";

    
// Append the new row
    tableBody.appendChild(newRow);  

//updating serial numbers
    updateSerialNumbers();
})



tableBody.addEventListener("input", function(e){

    if(!e.target.classList.contains("score")) return;

    const row = e.target.closest("tr");

    const scoreInput = row.querySelector(".score");
    const courseUnit = row.querySelector(".unit");
    const grade = row.querySelector(".grade");
    const gradePoint = row.querySelector(".GP");
    const qualityPoint = row.querySelector(".point");

    const score = Number(scoreInput.value);

    //score declaration. not to accept more that 2 input
     scoreInput.addEventListener("input", function(){
        if (scoreInput.value.length > 2) {
            scoreInput.value = scoreInput.value.slice(0, 2);
        }
     })


    // grading code functionality

     if(score>=70){
          const unit= Number(courseUnit.value)
          grade.textContent= "A"                       //Grade to display A
          gradePoint.textContent=4                     //Grade point of A=4
          const gp=gradePoint.textContent              //gp (short representation of gradepoint)
          const qp= gp*unit                            //The arithmetic of the calculator
          qualityPoint.textContent=qp                  //The quality point of each score
     
     }


     else if(score>=60){
          const unit= Number(courseUnit.value)
          grade.textContent= "B"                       //Grade to display A
          gradePoint.textContent=3                     //Grade point of B=3
          const gp=gradePoint.textContent              //gp (short representation of gradepoint)
          const qp= gp*unit                            //The arithmetic of the calculator
          qualityPoint.textContent=qp  
     
     }


     else if(score>=50){
          const unit= Number(courseUnit.value)
          grade.textContent= "C"                       //Grade to display C
          gradePoint.textContent=2                    //Grade point of C=2
          const gp=gradePoint.textContent              //gp (short representation of gradepoint)
          const qp= gp*unit                            //The arithmetic of the calculator
          qualityPoint.textContent=qp  
     
     }


     else if(score>=45){
          const unit= Number(courseUnit.value)
          grade.textContent= "D"                       //Grade to display D
          gradePoint.textContent=1                     //Grade point of D=1
          const gp=gradePoint.textContent              //gp (short representation of gradepoint)
          const qp= gp*unit                            //The arithmetic of the calculator
          qualityPoint.textContent=qp  
     
     }


     else{
          const unit= Number(courseUnit.value)
          grade.textContent= "F"                       //Grade to display F
          gradePoint.textContent=0                     //Grade point of F=0
          const gp=gradePoint.textContent              //gp (short representation of gradepoint)
          const qp= gp*unit                            //The arithmetic of the calculator
          qualityPoint.textContent=qp  
     
     }

});




//delete row
tableBody.addEventListener("click", function(e) {

    if (e.target.closest(".delete")) {

        const row = e.target.closest("tr");

        row.remove();

    }

    updateSerialNumbers();

});





//The final part (conclusion/result)
const conclusion= document.querySelector(".analysis");
const calculateButton= document.querySelector(".CGPA");
const totalUnit=document.querySelector(".unitValue")
const totalGP=document.querySelector(".gpValue")
const totalQP=document.querySelector(".qpValue")


calculateButton.addEventListener("click", function(){
    conclusion.style.display="block";


    //Calculating total course
     const totalCourses = document.querySelectorAll("tbody tr").length;
     const totalCourse = document.querySelector(".courseValue");
     totalCourse.textContent = totalCourses;


    //Total course unit
     let sum=0;
     const unit=document.querySelectorAll(".unit")
     unit.forEach(function(unit){
          sum += Number(unit.value) ||0;
     })
     // console.log(sum)
     totalUnit.textContent= sum           //using inner.HTML or textContent to display


      //Total course grade point (gp)
      let gp=0;
     const gradePoint=document.querySelectorAll(".GP")
     gradePoint.forEach(function(GP){
          gp += Number(GP.textContent) ||0;
     })
     // console.log(gp)
     totalGP.textContent=gp



     //Total course quality point (gp)
      let qp=0;
     const qualityPoint=document.querySelectorAll(".point")
     qualityPoint.forEach(function(QP){
          qp += Number(QP.textContent) ||0;
     })
     // console.log(qp)
     totalQP.textContent=qp




     //CGPA calculation
     const CGPA=document.getElementById("CGPAvalue")
     
     let cgpa = totalQP.textContent/totalUnit.textContent;
     // console.log(cgpa)
     CGPA.textContent=cgpa.toFixed(2)

     //seting position (class)
     const position=document.getElementById("position");
     const comment=document.getElementById("comment")

     if(cgpa >= 3.50){
          // console.log("First Class");
          position.textContent="First Class"
          comment.textContent= "Outstanding performance! Keep it up and maintain your excellence."
     }

     else if(cgpa >=3.00) {
          // console.log("Second class upper");
          position.textContent="Second class upper";
          comment.textContent= "Keep up the Good work! You're doing great"
     }

     else if(cgpa >= 2.00){
          // console.log("Second Class Lower");
          position.textContent="Second Class Lower";
          comment.textContent= "Good Performance. Keep improving."

     }

     else if(cgpa >= 1.00){
          console.log("Third Class")
          position.textContent="Third Class";
          comment.textContent= "You passed, but there is plenty of room for improvement. Stay focused."
     }

     else{
          console.log("poor")
          position.textContent="poor"
          comment.textContent= "Don't be discouraged. Review your study habits, seek support, and work towards a stronger comeback."
     }
})