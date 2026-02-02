let btn = document.querySelector('button');
let h1 = document.querySelector('h2');
let h5 = document.querySelector('h5');


let flage = 0;

btn.addEventListener('click',()=>{
   if(flage==0){ btn.innerHTML = "Unfollow";
    btn.style.backgroundColor= 'red';

    h5.innerHTML = `Following`;
    flage = 1;
}else{
    btn.innerHTML = "follow";
    btn.style.backgroundColor= 'Green';

    h5.innerHTML = `You may know this people`;
    flage = 0;
}
})