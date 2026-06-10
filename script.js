
AOS.init({duration:1000});

function toggleMenu(){document.getElementById('navMenu').classList.toggle('active');}

const txt='Software Engineer | FinTech Solutions';
let i=0;
(function type(){
 if(i<txt.length){document.getElementById('typing').innerHTML+=txt.charAt(i++);setTimeout(type,80);}
})();

document.querySelectorAll('.counter').forEach(c=>{
 let t=+c.dataset.target,n=0;
 let x=setInterval(()=>{n++;c.innerText=n;if(n>=t)clearInterval(x)},30);
});

tsParticles.load('particles',{
 particles:{number:{value:70},move:{enable:true,speed:1},size:{value:2}}
});
