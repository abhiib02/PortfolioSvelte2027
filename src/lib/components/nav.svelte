<nav class="nav-flex">
<a href="/#home" class="custom-btn custom-btn-lg custom-btn-icon  pointing_arrow" aria-label="Home">
  <i class='bx bx-home-alt-2'></i>
</a>
 <a href="/#work" class="custom-btn custom-btn-lg custom-btn-iconText pointing_arrow" aria-label="Work">
  <i class='bx bx-briefcase'></i> WORK
</a>
<a href="/#skills" class="custom-btn custom-btn-lg custom-btn-iconText pointing_arrow" aria-label="Skills">
  <i class='bx bxs-cuboid' ></i> SKILLS
</a>
  <a href="/#about" class="custom-btn custom-btn-lg custom-btn-iconText pointing_arrow" aria-label="About">
 <i class='bx bx-user' ></i> ABOUT
</a>
  <a href="/#contact" class="custom-btn custom-btn-lg custom-btn-iconText pointing_arrow" aria-label="Contact">
  <i class='bx bx-envelope' ></i> CONTACT
</a>
<div class="custom-btn custom-btn-lg custom-btn-icon custom-btn-dock pointing_arrow" aria-label="Social Media Links">
  <i class='bx bx-chevron-up'></i>
    <a class="dock-item" style="--n:1;" href="https://github.com/abhiib02" target="_blank" aria-label="GitHub">
      <span><i class='bx bxl-github' ></i></span>
    </a>
  <a class="dock-item" style="--n:2;" href="https://codepen.io/abhishek-bhardwaj" target="_blank" aria-label="CodePen">
      <span><i class='bx bxl-codepen' ></i></span>
    </a>
  <a class="dock-item" style="--n:3;" href="https://www.linkedin.com/in/abhishek-bhardwaj-191b9784/" target="_blank" aria-label="LinkedIn">
      <span><i class='bx bxl-linkedin' ></i></span>
    </a>
  <a class="dock-item" style="--n:4;" href="https://www.instagram.com/abhiib02/?hl=en" target="_blank" aria-label="Instagram">
      <span><i class='bx bxl-instagram' ></i></span>
    </a>
  <a class="dock-item" style="--n:5;" href="https://x.com/Abhiib02" target="_blank" aria-label="Twitter">
      <span><i class='bx bxl-twitter' ></i></span>
    </a>
  <a href=" " class="dock-item" style="--n:6;" aria-label="Theme" onclick={()=>{changeTheme(this)}}>
      <span class="theme-changer"><i class='bx bxs-sun'></i></span>
    </a>
  
</div>
   
    
</nav>
<style>
    .nav-flex{
  display: flex;
  justify-content:center;
  align-items:center;
  gap:10px;
  background:var(--nav-bg);
  border-radius:10px;
  padding:5px;
  width:fit-content;
  backdrop-filter:blur(10px);
  z-index:10;
}
</style>