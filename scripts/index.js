// colorChange by js--id--theme-logo

document.getElementById('theme-logo').addEventListener('click', function(){

    const random=Math.floor(Math.random()*10)
    const colorBox=[ "red","blue","green","yellow","purple","pink","teal","orange","cyan","black"]
 
    document.body.style.backgroundColor=colorBox[random]

 
})

// go to another page by clicking Discover

document.getElementById('discover').addEventListener('click',function(){

    window.location.href='blogs.html'
})

// Some interactive mode crated by pressing complete buttons

 const completes=document.getElementsByClassName('complete-js')
 for(let complete of completes){
    complete.addEventListener('click',function(event){
        
        alert('Boards Upadate Successfully')
    
   let task=convertedNumberOfInnerTextById('task-num')
    let num=convertedNumberOfInnerTextById('nav-num')

       task--;
num++;
    
     document.getElementById('task-num').innerText = task;
document.getElementById('nav-num').innerText = num;

  complete.setAttribute('disabled','')
  complete.style.backgroundColor='gray'
  complete.style.color='black'


  // select
   const select= event.target.parentNode.parentNode.firstChild.nextSibling.nextElementSibling.innerText
   
      const p=document.createElement('p')
  p.innerText="You have completed the task"+" "+select+" "
  +"at"+" " +  time;
  document.getElementById('para').appendChild(p)
  p.setAttribute('id','para-id')
  p.style.backgroundColor='#F4F7FF'
  p.style.marginBottom='4px'
  p.style.fontSize='13px'


  if(task===0){
    alert('Congrates!!!You have completes all the current task')
  }
  })

}
   document.getElementById('clean-history').addEventListener('click',function(){
   const paraId=document.getElementById('para-id')
     document.getElementById('para').removeChild(paraId)
 }

)
// date
document.getElementById('dateId').innerText=new Date().toLocaleDateString();
const dates=document.getElementsByClassName('date')
for(let date of dates){
  date.innerText=new Date().toLocaleDateString();
}
document.getElementById('day').innerText=getDay()



const explore=document.getElementById("discover")
explore.addEventListener('mouseover',function(){
    
  explore.style.transform='scale(1.1)'

})
explore.addEventListener('mouseout',function(){
    
  explore.style.transform='scale(1)'

})







