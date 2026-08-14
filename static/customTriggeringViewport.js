function isinViewport(el, entry, exit) {
    //console.clear();
    entry = entry || 10;
    exit = exit || 10;
    window.innerWidth;
    window.innerHeight;
    el.getBoundingClientRect();
    if (el.getBoundingClientRect().top < (window.innerHeight - window.innerHeight / exit) && el.getBoundingClientRect().bottom > (0 + window.innerHeight / entry)) {
        return true;
    } else {
        return false;
    }
}

function toggleClass(el, className, action) {
    (action) ? el.classList.add(className): el.classList.remove(className);
    return;
}

function toggleClassWheninViewPort(el, className) {
    toggleClass(el, className, isinViewport(el));
}




function getClassNameFrominviewEl(el) {
    return el.getAttribute('in-view');
}

function runInView(el) {
    toggleClassWheninViewPort(el, getClassNameFrominviewEl(el))
}

var DeclaredElements = document.querySelectorAll('[in-view]');


document.addEventListener('scroll', () => {
    DeclaredElements.forEach((element) => {
        runInView(element);
    })
})