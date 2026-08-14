<script>
  export let project;
  export let index;
</script>
<div class="project-card">
   <div class="project-grid">
    <div class="project-favicon">
      <img src="https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url={project.Link}&size=64" alt="">
    </div>
    <div class="project-tech">
        <ul>
        {#each project.Tech as tech}
        <li>
          <img src="https://bhardwaj.netlify.app/icons/{tech}.svg" alt="">
        </li>
        {/each}
      </ul>
    </div>
    <div class="project-image">
      <img src="{project.Image.includes('http') ? project.Image : `https://bhardwaj.netlify.app/images/${project.Image}`}" alt="">
    </div>
  </div>
   <div class="project-detail">
     <div>
       <div class="project-name">{project.Name}</div>
      <div class="project-publish">Published on {project.Published}</div>
    </div>
    <div>
      <div class="project-status {project.Status}"></div>
      <a class="project-link" href="/work/{index}">↪</a>
    </div>
  </div>
  </div>
  <style>
    .project-card{
        margin-inline:10px;
  width:300px;
  max-width:300px;
  height:auto;
  
  background: radial-gradient(at center top, #3D3D3D, #080808);
  background: radial-gradient(at center top, rgba(255, 206, 170, 1), rgba(255, 255, 255, 1)); 
  border-radius:10px;
  outline:1px solid #313131;
  outline:1px solid #FB6900;
  padding:10px;
  display: flex;
  flex-direction:column;
  justify-content:flex-start;
  color:#fff;
  color:#000;
  transition: all 0.3s ease;
  & .project-name{
    font-weight: bold;
   
  }
  & .project-grid{
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 1fr 1fr;
    grid-template-rows: 1fr 1fr 1fr 1fr;
    gap: 0px 0px;
    grid-auto-flow: row;
   & .project-image { 
      grid-area: 2 / 1 / 5 / 7;
      aspect-ratio: 16 / 9;
      margin-bottom: 8px;
      & img{
        width: 100%;
        height: 100%;
        border-radius:0px 10px 10px 10px;
      }
    }

    & .project-favicon { 
      grid-area: 1 / 1 / 2/ 1;
      background:#fff;
      border-radius:10px 10px 0px 0px;
      text-align:center;
      align-content:center;
      aspect-ratio:46/39;
      & img{
        width:30px;
        height:30px;
        object-fit:contain;
      }
    }

    & .project-tech { 
      grid-area: 1 / 2 / 2 / 7;
      align-content: center;
      padding:7px;
      & ul{
        margin:0;
        padding:0;
        list-style:none;
        display: flex;
        justify-content:flex-start;
        gap:7px;
        & li{
          width:40px;
          aspect-ratio:40/31;
          background:#fff;
          border-radius:5px;
          display: grid;
          place-items: center;
          & img{
            width:20px;
            height:20px;
          }
        }
      }
    }
  }
  & .project-detail{
    display: flex;
    justify-content:space-between;
    & div{
      display: flex;
      flex-direction:column;
      justify-content:space-between;
      gap:6px;
    }
    & .project-desc{
      font-weight:bold;
    }
    & .project-publish{
      font-size: 14px;
      font-weight:light;
    }
    & .project-status{
      width:50px;
      height:7px;
      border-radius:5px;
      &.Online{
        background:green;
      }
      &.Offline{
        background:red;
      }
    }
    & .project-link{
      background:#FB6900;
      width:50px;
      height:36px;
      border-radius:5px;
      display: grid;
      place-content:center;
      text-decoration:none;
      color:#fff;
    }
    
  }
}
.project-card{
        scale:0.1;
        @media (width < 900px) {
          scale: 1 !important;
        }
    }
    
    :global(.project-card:has(+.project-card +.project-card +.project-active)){
      scale:0.25;
    }
    :global(.project-card:has(+.project-card +.project-active)){
      scale:0.5;
    }
    :global(.project-card:has(+.project-active)){
      scale:0.75;
    }
    .project-active{
        scale:1;
    }
    :global(.project-active +.project-card){
      scale:0.75;
    }
    :global(.project-active +.project-card +.project-card){
      scale:0.5;
    }
    :global(.project-active +.project-card +.project-card +.project-card){
      scale:0.25;
    }
  </style>