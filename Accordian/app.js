const quest=document.querySelectorAll('.content');
for(let i=0;i<quest.length;i++){
    quest[i].addEventListener('click',function(){
        quest[i].classList.toggle('active');
    })
}
//Learnings:-
//problem:clicking on quetion nothing happeneing because you used query selector it only selects the first attribute;
//problem:clicking on one question all answers were visible
//i put every question in a single container div so when clicked on container all of the answers were opened.
//sol: placed every question and answer in a different container div.