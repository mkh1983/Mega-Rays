const sideNav = document.querySelector('.sidenav');
M.Sidenav.init(sideNav, {});

const sliDer = document.querySelector('.slider');
M.Slider.init(sliDer, {
    indicators: false,
    height: 700,
    transition: 300,
    interval: 4000
});
const script_page_01_sliDer = document.querySelector('.script_page_01_slider');
M.Slider.init(script_page_01_sliDer, {
    indicators: false,
    height: 400,
    transition: 300,
    interval: 4000
});
var dataStr = {
    "Muhtar": null,
    "Ahmed": null,
    "Muhammed": null,
    "Ziya": null,
    "Bilal": null,
};

const ac = document.querySelector('.autocomplete');
M.Autocomplete.init(ac, {
    data: dataStr
});
const mb = document.querySelectorAll('.materialboxed');
M.Materialbox.init(mb, {});
const ss = document.querySelectorAll('.scrollspy');
M.ScrollSpy.init(ss, {});

window.sr = ScrollReveal();
sr.reveal   ('.showcase-left',{
    duration: 2000,
    origin:'left',
    distance:'300px'
});
window.sr = ScrollReveal();
sr.reveal   ('.showcase-right',{
    duration: 2000,
    delay:300,
    origin:'right',
    distance:'300px'
});

sr.reveal   ('.showcase-left2',{
    duration: 2000,
    origin:'left',
    distance:'300px'
});
window.sr = ScrollReveal();
sr.reveal   ('.showcase-right2',{
    duration: 2000,
    origin:'right',
    distance:'300px'
});