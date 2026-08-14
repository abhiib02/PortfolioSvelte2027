<script>
    import Home from "$lib/sections/home.svelte";
    import About from "$lib/sections/about.svelte";
    import Works from "$lib/sections/works.svelte";
    import Skills from "$lib/sections/skills.svelte";
    import Contact from "$lib/sections/contact.svelte";
</script>
<div id="home" class="perspective">
    <Home></Home>
</div>
<div id="work" class="perspective">
<section class="grid-center">
     <Works></Works>
</section>
</div>
<div id="skills" class="perspective">
<section class="grid-center">
     <Skills></Skills>
</section>
</div>
<div id="about" class="perspective">
<About> </About>
</div>
<div id="contact" class="perspective">
    <section class="">
<Contact></Contact>
</section>
</div>
