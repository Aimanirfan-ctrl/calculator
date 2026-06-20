document.getElementById("btn").onclick = function(){

  let m1 =Number(document.getElementById("m1").value);
  let m2 =Number(document.getElementById("m2").value);
  let m3 =Number(document.getElementById("m3").value);

  let total = m1 + m2 + m3;

  let avg = total / 3;
  document.getElementById("total").textContent = "Total: " + total;
  document.getElementById("avg").textContent = "Average: " + avg;
  if(avg >= 50){
    document.getElementById("result").textContent = "Pass";
  } else {
    document.getElementById("result").textContent = "Fail";
  }
  if(avg >= 80){
    document.getElementById("grade").textContent = "Grade: A+";
  }
  else if(avg >= 60){
    document.getElementById("grade").textContent = "Grade: A";
  }
  else if(avg >= 50){
    document.getElementById("grade").textContent = "Grade: B";
  }
  else{
    document.getElementById("grade").textContent = "Grade: F";
  }
}