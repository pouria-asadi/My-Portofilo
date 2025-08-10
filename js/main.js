document.getElementById("menutoggle").addEventListener("click",()=>{
    document.getElementById("navlinks").classList.toggle("active")
});
document.addEventListener('DOMContentLoaded',()=>{
    const progressbars=document.querySelectorAll('.progress-bar')
    progressbars.forEach(bar=>{
        const percent=bar.getAttribute('data-percent')
        let width=0
        const interval=setInterval(()=>{
        if(width>=percent){
            clearInterval(interval)
        }else{
            width++
            bar.style.width=width+'%'
            bar.querySelector('.percent-text').textContent=width+'%'
            }
        },15)
    })
})