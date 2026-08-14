<script>
  import Projects from "$lib/assets/projects.json";
  let { data } = $props();
  const itemId = $derived(data.workindex);
 
    const prevID = $derived(itemId > 0 ? itemId - 1 : Projects.length - 1);
    const nextID = $derived(itemId < Projects.length - 1 ? parseInt(itemId) + 1 : 0);
    const CurrentProject = $derived(Projects[itemId]); 
</script>
<div class="main-gradient">
  
  <h1 class="text-center pt-5 text-uppercase scroll-disappear">{CurrentProject.Name}</h1>
  <div class="container">
 <h3 class="text-center scroll-disappear">{CurrentProject.Type}</h3>
 <div class="w-50 mx-auto"><hr></div>
 <h4 class="w-50 text-center  mx-auto scroll-disappear">{CurrentProject.Info}</h4>
 <div class="row my-5 py-5">
  <div class="col-lg-12 my-5 py-2">
     <img class="project-image img-fluid w-100" src="{CurrentProject.Image}" alt="">
     <div class="d-flex justify-content-between mt-3">
      <h5>Published on {CurrentProject.Published}</h5>
      <h5 class="d-flex justify-content-between"><div class="project-status {CurrentProject.Status}"></div> &nbsp;{CurrentProject.Status}</h5>
     </div>
  </div>
  
 </div>

 </div>
</div>

<style>
.project-image{
  border-radius:10px;
  box-shadow:0 0 1px 5px var(--project-image-shadow);
}
.project-status{
      width:50px;
      height:15px;
      border-radius:5px;
      margin: auto;
      &.Online{
        background:green;
      }
      &.Offline{
        background:red;
      }
    }
</style>
