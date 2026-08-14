export default function pointingArrow(el) {

    let arrows = document.querySelectorAll(el);
    arrows.forEach((arrow) => {
        window.addEventListener('mousemove', (e) => {
            let cursor_x = e.clientX;
            let cursor_y = e.clientY;
            let dim = arrow.getBoundingClientRect();
            let x = dim.x + (dim.width / 2);
            let y = dim.y + (dim.height / 2);
            //console.log(cursor_x, cursor_y, dim);
            let base, height, hypo, alpha, beta;
            base = x - cursor_x;
            height = y - cursor_y;
            hypo = Math.sqrt((base * base) + (height * height));
            alpha = +Math.asin(height / hypo) * (180 / 3.14);
            //arrow.style.width= hypo*0.1+"px";
            //arrow.style.height= hypo*0.1+"px";

            //console.log(alpha);

            if (base > 0 && height > 0) {
                arrow.style.setProperty('--deg', (alpha));
            }
            if (base > 0 && height < 0) {
                arrow.style.setProperty('--deg', (alpha));
            }
            if (base < 0 && height > 0) {
                arrow.style.setProperty('--deg', (-(alpha - 180)));

            }
            if (base < 0 && height < 0) {
                arrow.style.setProperty('--deg', (-(alpha - 180)));
            }
        })
        //console.clear();

    })

}