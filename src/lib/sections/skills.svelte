<script>
    import { onMount } from "svelte";

    function arrangeIcon(str,el){
  let icons = document.querySelectorAll(`[data-end=${str}]`);
  icons.forEach((icon)=>{
    icon.classList.toggle('remove-random-position');
  })
  el.classList.toggle('btn-active');
}
function randomizeIcons(arr){
    let iconsContainer = document.querySelector('.icon-container');
  let offset = getOffsets(iconsContainer);
  arr.forEach((item,index)=>{
    item.style.setProperty('--i',index);
    item.style.setProperty('--x',getRandomBetween(-offset.minX,offset.maxX));
    item.style.setProperty('--y',getRandomBetween(-offset.minY,offset.maxY));
    item.style.setProperty('--z',getRandomInt(1,1));
  })
}
function getRandomBetween(min, max) {
            return Math.random() * (max - min) + min;
        }
function getRandomInt(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function getOffsets(el){
  let dim = el.getBoundingClientRect();
  let centerX = window.innerWidth/3;
  let centerY = window.innerHeight/3;
 
  return {"minX":(dim.width),"maxX":(centerX),"minY":(dim.height),"maxY":(centerY)};
}

function handleMouseMove(e){
    let offsetX = e.clientX - (window.innerWidth/2);
  let offsetY = e.clientY - (window.innerHeight/2);
  let degreex = (offsetX/(window.innerWidth/2))*50;
  let degreey = (offsetY/(window.innerHeight/2))*50;
  
  document.querySelector('.icon-container').style= `--xdeg:${degreex};--ydeg:${degreey};`
}
    onMount(()=>{
        const skillSection = document.querySelector('#skills');
        var icons = document.querySelectorAll('.icon');
        randomizeIcons(icons);
        function refresh(){
var icons = document.querySelectorAll('.icon');
  randomizeIcons(icons);
}
    })
    
</script>
<svelte:window onmousemove={handleMouseMove} />

<div class="skills-wrapper">
<h2 class="position-absolute" style="top:0%;left:15px;">SKILLS</h2>
</div>
<div class="icon-container">
  <!---- icons -->
  <div class="icon" data-end="front" data-tooltip="HTML5" style="--x:0;--y:0;">
       <img src="/icons/html.svg" alt="">
     </div>
     <div class="icon" data-end="front" data-tooltip="CSS3" style="--x:0;--y:0;">
       <img src="/icons/css.svg" alt="">
     </div>
     <div class="icon" data-end="front" data-tooltip="SASS" style="--x:0;--y:0;">
       <img src="/icons/scss.svg" alt="">
     </div>
     <div class="icon" data-end="front"  data-tooltip="BOOTSTRAP 5" style="--x:0;--y:0;">
       <img src="/icons/bootstrap.svg" alt="">
     </div>
     <div class="icon" data-end="front"  data-tooltip="BULMA" style="--x:0;--y:0;">
       <img src="/icons/bulma.svg" alt="">
     </div>
     <div class="icon" data-end="front"  data-tooltip="JAVASCRIPT" style="--x:0;--y:0;">
       <img src="/icons/js.svg" alt="">
     </div>
     <div class="icon" data-end="front" data-tooltip="JQUERY" style="--x:0;--y:0;">
       <img src="/icons/jquery.svg" alt="">
     </div>
     <div class="icon" data-end="front" data-tooltip="VUE JS" style="--x:0;--y:0;">
       <img src="/icons/vuejs.svg" alt="">
     </div>
     <div class="icon" data-end="front" data-tooltip="SVELTE" style="--x:0;--y:0;">
       <img src="/icons/svelte.svg" alt="">
     </div>
     <div class="icon" data-end="front" data-tooltip="FIGMA" style="--x:0;--y:0;">
       <img src="/icons/figma.svg" alt="">
     </div>
   <div class="icon" data-end="back" data-tooltip="CODEIGNITER 4" style="--x:0;--y:0;">
       <img src="/icons/ci.svg" alt="">
     </div>
   <div class="icon" data-end="back" data-tooltip="LARAVEL">
       <img src="/icons/laravel.svg" alt="">
     </div>
   <div class="icon" data-end="back" data-tooltip="PHP" style="--x:0;--y:0;">
       <img src="/icons/php.svg" alt="">
     </div>
   <div class="icon" data-end="back"data-tooltip="MYSQL" style="--x:0;--y:0;">
       <img src="/icons/mysql.svg" alt="">
     </div>
   <div class="icon" data-end="back" data-tooltip="CPANEL" style="--x:0;--y:0;">
       <img src="/icons/cpanel.svg" alt="">
     </div>
   <div class="icon" data-end="extra" data-tooltip="BLENDER 3D" style="--x:0;--y:0;">
       <img src="/icons/blender.svg" alt="">
     </div>
     
     
</div>
<div class="d-flex skills-nav">
      <button class="custom-btn custom-btn-iconText pointing_arrow" onclick={(e) => arrangeIcon('front', e.currentTarget)}>
          Front End 
      </button>
    <button class="custom-btn custom-btn-iconText pointing_arrow" onclick={(e) => arrangeIcon('back', e.currentTarget)}>
          Back End 
      </button>
     <button class="custom-btn custom-btn-iconText pointing_arrow" onclick={(e) => arrangeIcon('extra', e.currentTarget)}>
          Extra 
      </button>
   </div>
   <style>
    .skills-wrapper{
        width: 100%;
    height: 100%;
    position: relative;
    }
    .skills-nav{
        gap: 10px;
    background: var(--nav-bg);
    border-radius: 30px;
    padding: 10px;
    width: fit-content;
    backdrop-filter: blur(10px);
     position: relative;
      bottom: 0vh;
    @media (width < 992px){
      position: relative;
      bottom: 7vh;
    }
    
    }
    .icon-container{
  display: flex;
  gap:10px;
  justify-content:center;
  flex-wrap:wrap;
  width:500px;
  perspective:10000px;
  perspective-origin:center;
  transform-style:preserve-3d;
  transition:all 0.3s linear;
  transform:
    rotatex(calc(var(--ydeg) * -1deg)) 
    rotatey(calc(var(--xdeg) * 1deg));
  pointer-events: none;
}
.icon{
pointer-events: all;
  position:relative;
    width: 90px;
    height: 90px;
    outline:0px solid #FB690000;
    transform-origin:center;
  transform-style:preserve-3d;
/*   left:calc(var(--x) * 1px);
  top:calc(var(--y) * 1px); */
  z-index:var(--z);
    transform: 
       translatex(calc(var(--x) * 1px)) 
      translatez(calc(var(--y) * 1px))
      rotateY(calc(var(--xdeg) * -1deg))
      rotateX(calc(var(--ydeg) * 1deg))
      /*scale(clamp(0.5,(calc(var(--y) * 0.1)),1))*/
      ;
    transition: scale 0.3s ease;
    text-align: center;
    align-content: center;
  background:#00000033;
    /*backdrop-filter: blur(10px);*/
    border-radius: 10px;
  transition:all 0.3s linear;
  
/*   animation:translateup 10s linear infinite;
  animation-delay:calc(var(--i)*1s); */
  & img{
      width:70%;
      height:auto;
    }
  &:hover{
    z-index:10;
    &:before{
      content:'.';
      position:absolute;
      display:block;
      background:black;
      width:inherit;
      height:20px;
      width:20px;
      rotate:45deg;
      top:-25px;
      left:50%;
      translate:-50%;
      
    }
    &:after{
      content:attr(data-tooltip);
      position:absolute;
      display:block;
      background:black;
      color:#fff;
      width:auto;
      min-width:inherit;
      height:20px;
      border-radius:20px;
      top:-30px;
      left: 50%;
      translate: -50%;
      padding: 2px 10px;
      text-wrap-mode:nowrap;
    }
  }
}
:global(.btn-active){
  text-shadow:0px 0px 2px #fff;
  background:linear-gradient(#FB6900,#893900) padding-box;
    &:before{
      display:none;
    }
    &:after{
      display:none;
    }
}
:global([data-end="front"].remove-random-position){
  outline:1px solid #FB6900;
}
:global([data-end="back"].remove-random-position){
  outline:1px solid #0697FE;
}
:global([data-end="extra"].remove-random-position){
  outline:1px solid #fff;
}
:global(.icon-container:has(.remove-random-position)){
  transform: 
       rotatex(calc(var(--ydeg) * -0deg)) 
    rotatey(calc(var(--xdeg) * 0deg));
}
:global(.remove-random-position){
  
   left:calc(var(--x) * 0px);
  top:calc(var(--y) * 0px);
  transform: 
       translatex(calc(var(--x) * 0px)) 
      translatez(calc(var(--y) * 0px)) !important;
   animation:none;
  filter:blur(0px);  
  z-index:9;
}
@keyframes translateup{
  0%{
    transform: 
       translatex(calc(var(--x) * 1px)) 
      translatey(calc(var(--y) * 1px + -100vh) );
  }
  100%{
    transform: 
       translatex(calc(var(--x) * 1px)) 
      translatey(calc(var(--y) * 1px + 100vh));
  }
}
   </style>