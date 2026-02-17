 let btn=document.querySelector("#btn");
 let txt=document.querySelector('.quote');
 let person=document.querySelector('.person');
 let quotes = [
  {
    text: "The only thing necessary for the triumph of evil is for good men to do nothing.",
    author: "Edmund Burke"
  },
  {
    text: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein"
  },
  {
    text: "It always seems impossible until it is done.",
    author: "Nelson Mandela"
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"
  },
  {
    text: "Be the change that you wish to see in the world.",
    author: "Mahatma Gandhi"
  },
  {
    text: "What we think, we become.",
    author: "Buddha"
  },
  {
    text: "The pen is mightier than the sword.",
    author: "Edward Bulwer-Lytton"
  },
  {
    text: "That which does not kill us makes us stronger.",
    author: "Friedrich Nietzsche"
  },
  {
    text: "Life is either a daring adventure or nothing at all.",
    author: "Helen Keller"
  },
  {
    text: "The journey of a thousand miles begins with one step.",
    author: "Lao Tzu"
  },
  {
    text: "Knowledge is power.",
    author: "Francis Bacon"
  },
  {
    text: "If you want to shine like the sun, first burn like the sun.",
    author: "A.P.J. Abdul Kalam"
  },
  {
    text: "Tell me and I forget. Teach me and I remember. Involve me and I learn.",
    author: "Benjamin Franklin"
  },
  {
    text: "Not all those who wander are lost.",
    author: "J.R.R. Tolkien"
  },
  {
    text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    author: "Aristotle"
  }
];
btn.addEventListener("click", function(){
    let random=Math.floor(Math.random()*quotes.length);
    txt.innerText=quotes[random].text;
    person.innerText=quotes[random].author;
    
});