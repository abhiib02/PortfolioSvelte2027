<script>
      import gsap from "gsap";
    export let project;
    export let index;
    export let activeIndex; 
    export let setActive;
    import { createEventDispatcher } from "svelte";

    const dispatch = createEventDispatcher();

    function handleClick() {
        // send project + index upwards
        setActive(index);
        dispatch("select", { project, index });
    }
    let cube;
    // add hover animations
  function handleEnter() {
    gsap.to(cube, {
      duration: 0.1,
      rotationX: -45,
      backgroundColor: "#ffffff",
      ease: "power1.in"
    });
  }

  function handleLeave() {
    gsap.to(cube, {
      duration: 0.5,
      rotationX: 0,
      backgroundColor: "#00000033",
      ease: "power1.in"
    });
  }
</script>
<div 
    role="button"
    tabindex="0"
    class="work-tile {activeIndex === index ? 'active-work-tile' : ''}"    
    bind:this={cube}
    on:mouseenter={handleEnter} on:mouseleave={handleLeave}
    on:click={handleClick}
    on:keydown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleClick();
        }
    }}
    style="--index: {index}; --status: {project.Status == "Online" ? "green":"red"}; --url: url(https://t3.gstatic.com/faviconV2?client=SOCIAL&amp;type=FAVICON&amp;fallback_opts=TYPE,SIZE,URL&amp;url={project.Link}&amp;size=64);">
    <img src="https://t3.gstatic.com/faviconV2?client=SOCIAL&amp;type=FAVICON&amp;fallback_opts=TYPE,SIZE,URL&amp;url={project.Link}&amp;size=64" alt="">
</div>

<style>
.work-tile{
  position:relative;
  display:block;
  width:90px;
  height:90px;
  aspect-ratio:1;
  transform-style:preserve-3d;
  align-content:center;
  text-align:center;
  background:#00000033;
    backdrop-filter: blur(10px);
    border-radius: 10px;
  transform-origin:bottom;
    /* animation:translateZanim 1s linear infinite;
    animation-delay:calc(var(--index)*100ms); */
  
  & img{
    width:50%;
    object-fit:contain;
    pointer-events:none;
    
  }
  &:before{
    content:'';
    display:block;
    position:absolute;
    top:10px;
    left:10px;
    width:10px;
    height:10px;
    border-radius:50%;
    background:var(--status);
  }
  &:after{
    position:absolute;
    top:0;
    left:0;
    transform-origin:center;
    content:'';
    align-content:center;
    color:#fff;
    width:inherit;
    height:inherit;
    transition:all 0.1s ease;
    display:block;
    border-radius: 10px;
    z-index:-1;
    font-size: 1.5rem;
     filter: blur(50px)  saturate(2) contrast(2);
    pointer-events:none;
  }
  &.active-work-tile{
    background:#ffffff !important;
    transform: rotatex(-45deg) !important;
    /* translatez(30px); */
    
    &:after{
      scale:1;
      background:var(--url);
      background-size:10px 10px;
     
    }
  }
}
</style>