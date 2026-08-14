<script>
    import me from '$lib/assets/me.png'
    import Form from "$lib/components/form.svelte";
</script>
<div class="contact-wrapper">
<h2 class="position-absolute text-reveal-left" style="top:0%;left:15px;">LET'S GET IN TOUCH</h2>
</div>
<div class="grid-center" style="height:100vh;">
    <div>
    <h3 class="text-center">
        Feel free to reach out.
You can contact me directly at <span class="main-color-text fw-bold">abhiib02@<span style="color:#4285F4;">g</span><span style="color:#EA4335;">m</span><span style="color:#FBBC05;">a</span><span style="color:#4285F4;">i</span><span style="color:#34A853;">l</span>.com</span>
or <br>
Fill Up the given Form for no hassle</h3>
<Form></Form>
<div class="d-flex justify-content-between align-items-center">
    <p>Abhishek Bhardwaj • 2026</p>
    <p>Made With 💓 using  <img src="/icons/svelte.svg" width="24px" alt=""></p>
</div>
</div>
</div>

<style>
    .contact-wrapper{
        width: 100%;
    height: 100%;
    position: relative;
    }
</style>
