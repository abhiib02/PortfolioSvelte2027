<form action="">
    <div class="row">
        <div class="col-lg-6">
            <div class="mb-3">
                <label for="name">Name</label>  
                <input type="text" class="form-control" id="name" name="name" required autocomplete="off">
            </div>
        </div>
        <div class="col-lg-6">
             <div class="mb-3">
                <label for="email">Email</label>
                <input type="email" class="form-control" id="email" name="email" required  autocomplete="off">
            </div>
        </div>
        <div class="col-lg-12">
            <div class="mb-3">
                <label for="message">Message</label>
                <input type="text" class="form-control" id="message" name="message"  autocomplete="off">
            </div>
        </div>
    </div>
    <div class="text-center">
        <button type="submit" class="custom-btn custom-btn-lg custom-btn-iconText pointing_arrow">
            <i class='bx bx-send'></i> SEND
        </button>
    </div>
    
</form>
<style>
    .form-control{
        --bs-body-bg:#00000000;
        --bs-body-color:var(--form-input-color);
        --bs-border-color:var(--form-input-color);
    }
    .form-control:focus{
        border-color: var(--main-color);
        box-shadow: 0 0 0 .1rem var(--main-color);
    }
</style>