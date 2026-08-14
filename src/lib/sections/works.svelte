<script>
    import Projects from "$lib/assets/projects.json";
    import NavigationArrows from "$lib/assets/navigation-arrows.png";
    import Card from '$lib/components/card.svelte';
    import WorkTile from '$lib/components/worktile.svelte';
    import { onMount } from "svelte";
    let startingIndex = $state(1);
    function runUp(ele) {
      let Children = Array.from(ele.parentElement.children);
      let CurrentIndex = Children.findIndex(child => child.classList.contains("slot-active"));
      
      if(CurrentIndex < (Children.length - 1)){
        ele.nextElementSibling.classList.add('slot-active'); 
      }else{
      ele.parentElement.children[0].classList.add('slot-active');     
      }
    
      return ;
    }
    function runDown(ele) {
      let Children = Array.from(ele.parentElement.children);
      let CurrentIndex = Children.findIndex(child => child.classList.contains("slot-active"));
      
      if(CurrentIndex == 0){
        ele.parentElement.lastElementChild.classList.add('slot-active');  
      }else{
        ele.previousElementSibling.classList.add('slot-active');  
      }
    
      return;
    }
    function initSlot(index){
        document.querySelector('.slot-wrapper').children[index].classList.add('slot-active');
    }
    function handleKeyDown(event) {
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      
      let currentActive = document.querySelector('.slot-active');

      if (event.key === "ArrowUp") {
        runDown(currentActive);
        startingIndex = (startingIndex == 0) ? Projects.length : startingIndex - 1;
      } else if (event.key === "ArrowDown") {
        runUp(currentActive);
        startingIndex = (startingIndex >= Projects.length) ? 1 : startingIndex + 1;
      }
      
      currentActive.classList.remove('slot-active');
      document.querySelector('.currentSlotIndex').textContent =
        `${document.querySelector('.slot-active').dataset.index}/${Projects.length}`;
    }
    }
    function saveVisitedIndexWork(index){
        sessionStorage.setItem('currentIndex',index);
    }
    function getVisitedIndexWork(){
        if(sessionStorage.getItem('currentIndex')){
            return parseInt(sessionStorage.getItem('currentIndex'));
        }
        return 0;
        
    }
    onMount(()=>{
        initSlot(getVisitedIndexWork())
        startingIndex = getVisitedIndexWork() + 1;
    })
</script>
<svelte:window onkeydown={handleKeyDown} />
<div class="work-wrapper">

  <div class="perspective position-relative">
      <h2 class="position-absolute" style="top:0%;left:15px;">WORK</h2>
      <span class="currentSlotIndex">{startingIndex}/{Projects.length}</span>
      <div class="slot-wrapper">
        {#each Projects as Project,i}
        <div class="slot" style="--index:{i};" data-index="{i + 1}">
          <div class="slot-content">
          <img src="{Project.Image.includes('http') ? Project.Image : `/images/${Project.Image}`}" alt="">
          <div class="details">
          <h4>{Project.Name}</h4>
          <div>
          <span class="slot-status-{Project.Status}">{Project.Status}</span>
          <a href="/work/{i}" onclick={saveVisitedIndexWork(i)} class="slot-button">Open</a>
          </div>
          
        </div>
        </div></div>
        {/each}
        
        
        
      </div>
  </div>

  <div class="instruction">
    <img src={NavigationArrows} width="50px" alt=""> &nbsp; Use <strong>UP</strong> & <strong>DOWN</strong> arrow keys to navigate through projects
  </div>
</div>
<style>
.work-wrapper{
    width: 100%;
    height: 100%;
}
.instruction{
 position: absolute;
    bottom: 2%;
    right: 2%;
    font-size: 1.25rem;
    font-style: italic;
    font-weight: bold;
        color: var(--text-color);
    & img{
      mix-blend-mode: difference;
      filter: invert(1);
    }
  
}
.perspective{
  perspective:150vw;
  perspective-origin:center;
  position:relative;
  width:100%;
  height:100%;
}
.slot-wrapper{
   
  width:500px;
  height:10px;
  background:none;
  transform-style:preserve-3d;
  transform:rotatey(30deg) translateX(-50%);
  position:absolute;
  top: 80%;
  left: 48%;
  will-change: transform;
  @media(width < 1600px) {
    top: 96%;
  }
}
.slot{
  position:absolute;
  width:500px;
  height:500px;
  outline:0px solid green;
  transform-origin:top;
  --calculatedDegree : calc(360 / var(--totalSlots));
  transform:rotatex(0deg);
  display:flex;
  flex-direction:column;
  justify-content:end;
  opacity:0;
  transition:all 0.3s ease ;
  will-change: transform;
  
  & .slot-content{
    width:100%;
    height:auto;
    scale:1;
    transform:translateY(40px) rotatex(180deg);
    & img{
      background:var(--text-color);
      object-fit:fill;
      aspect-ratio:16/9;
      border-radius:5px;
    }

    & > *{
      width:100%;
      height:auto;
    }
    
  }
}

:global(.slot:has(+.slot +.slot +.slot-active)){
 transform:rotatex(360deg);
  opacity:0;
  scale:1;
  filter: brightness(0.5);
}
:global(.slot:has(+.slot +.slot-active)){
 transform:rotatex(270deg);
  opacity:1;
  scale:1;
  filter: brightness(0.5);
}
:global(.slot:has(+.slot-active)) {
 transform:rotatex(250deg);
  opacity:1;
  scale:1;
  filter: brightness(0.5);
}
.slot-active{
 transform:rotatex(180deg) rotateY(30deg) scale(1.1) translate(0px, -7%);
  opacity:1;
  scale:1;
}
:global(.slot-active +.slot){
 transform:rotatex(110deg);
  opacity:1;
  scale:1;
  filter: brightness(0.5);
}
:global(.slot-active +.slot +.slot){
  transform:rotatex(90deg);
  opacity:1;
  scale:1;
  filter: brightness(0.5);
}
:global(.slot-active +.slot +.slot +.slot){
  transform:rotatex(0deg);
  opacity:0;
  scale:1;
  filter: brightness(0.5);
}
.currentSlotIndex{
      position: absolute;
    bottom: 0%;
    left: 2%;
    font-size: 4rem;
    font-style: italic;
    color:var(--text-color);
    font-weight: bold;
}

.details{
  opacity:0;
  transition:all .3s ease;
  color:var(--text-color);
  padding: 10px 0px;
  display: flex;
  justify-content:space-between;
  & span{
    position:relative;
    width:fit-content;
      padding: 0px 10px;
   border-radius:30px;
   font-size: 1.1rem;
  }
  & a{
    font-size: 1.1rem;
  }
      & .slot-button{
      background:var(--slot-btn-bg);
      color:var(--slot-btn-color);
      border-radius:10px;
      padding:0px 10px;
        text-decoration:none;
    }
}
:global(.slot-active:has(.details) .details){
  opacity:1;
}
.slot-status-Online{
  background:rgba(0, 133, 0, 0.308);
}
.slot-status-Offline{
  background:rgba(255, 0, 0, 0.308);
}
</style>