const sections = document.querySelectorAll('.section');
const about = document.querySelector('#about');
const navLinks = document.querySelectorAll('.nav-link');

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("show");
      entry.target.classList.remove("hidden");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.2,
  }
);

const observerNavbar = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if (!entry.isIntersecting) return;
            const currentId = entry.target.id;
            navLinks.forEach((link)=>link.classList.remove('active'));
            const activeLink = document.querySelector(
                `.nav-link[href="#${currentId}"]`
            );
            if (activeLink) {
                activeLink.classList.add('active');
            }
        });
}, 
{
    threshold: .2
}
);

sections.forEach((section)=>{
    if (!section.classList.contains('hero')){
        section.classList.add('hidden');
        revealObserver.observe(section)
    }

    observerNavbar.observe(section);
})