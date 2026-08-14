<script>
	import favicon from '$lib/assets/favicon.svg';
	import blacklogo from '$lib/assets/blacklogo.svg';
	import whitelogo from '$lib/assets/whitelogo.svg';
	import Nav from '$lib/components/nav.svelte';
	import { page } from '$app/stores'; 
	  import pointingArrow from '$lib/pointingArrow.js';
  import { onMount } from 'svelte';  
onMount(() => {
      pointingArrow('.pointing_arrow');
    });
	let { children } = $props();
	 const startsWithWork = $derived(
        $page.url.pathname.startsWith('/work')
    );
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<header class="grid-center position-fixed difference" style="top:10px;z-index:2;left:50%;translate:-50%;">
	<img src={whitelogo} alt="logo">
</header>
{@render children?.()}
<footer class="grid-center w-100 position-fixed" style="bottom:10px;z-index:2;">
	{#if !startsWithWork}
		<Nav></Nav>
	{/if}
	
</footer> 