<script>
  
	
    import { page } from '$app/stores'; // <-- Import the page store
    import pointingArrow from '$lib/pointingArrow.js';
  import { onMount } from 'svelte';  
onMount(() => {
      pointingArrow('.pointing_arrow');
    });
    let { children } = $props();

    
    const currentSlug = $derived(Number($page.params.id));
    
    const nextSlug = $derived(currentSlug + 1);
    const prevSlug = $derived(currentSlug - 1);
    
</script>

{@render children?.()}
<footer class="grid-center w-100 position-fixed" style="bottom:10px;z-index:2;">
	 <nav class="nav-flex">
  <a href="/work/{prevSlug}" class="custom-btn custom-btn-lg custom-btn-icon  pointing_arrow" aria-label="Previous">
    <i class='bx bx-chevron-left'></i>
  </a>
  <a href="/#work" class="custom-btn custom-btn-lg custom-btn-iconText  pointing_arrow" aria-label="Previous">
    Back
  </a>
  <a href="/work/{nextSlug}" class="custom-btn custom-btn-lg custom-btn-icon  pointing_arrow" aria-label="Next">
    <i class='bx bx-chevron-right'></i>
  </a>
      
  </nav>
</footer> 

<style>
    .nav-flex{
  display: flex;
  justify-content:center;
  align-items:center;
  gap:10px;
  background:var(--nav-bg);
  border-radius:100px;
  padding:5px;
  width:fit-content;
  backdrop-filter:blur(10px);
  z-index:10;
}
</style>