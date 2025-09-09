const btn = document.querySelector('button')
const body = document.querySelector('body')

btn.addEventListener('click', function(){
    const x = Math.ceil(Math.random() * 1000)
    body.style.background = '#' + x
})