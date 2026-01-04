const h1 = document.querySelector('h1');
const incre = document.querySelector('#incre');
const decre = document.querySelector('#decre');
const re = document.querySelector('#re');

let a = 0;
incre.addEventListener('click',function(){
    a++;
    h1.textContent = a;
});
decre.addEventListener('click',function(){
    a--;
    h1.textContent = a;
});
re.addEventListener('click',function(){
    a = 0;
    h1.textContent = a;
})