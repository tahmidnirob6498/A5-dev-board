function convertedNumberOfInnerTextById(id){

 const str= document.getElementById(id).innerText
 const num=parseInt(str)
   return num;
}
// get day()
function getDay(){
const days=['Sun','Mon','Tues','Wed','Thurs','Fri','Sat']
  const dayNumber = new Date().getDay();
  return days[dayNumber];

}
// getTime
const time=new Date().toLocaleTimeString();

