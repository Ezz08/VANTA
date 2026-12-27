// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);


// Initialize Lenis
const lenis = new Lenis();

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1200);
});

gsap.ticker.lagSmoothing(0);

gsap.utils.toArray("[data-reveal]").forEach((element) => {

    const isImage = element.classList.contains("hero-image");

    gsap.fromTo(element,
        {
            autoAlpha: 0,
            y: isImage ? 0 : 40
        },
        {
            autoAlpha: 1,
            y: 0,
            duration: isImage ? 1.2 : 1,
            ease: "power2.out",

            scrollTrigger: {
                trigger: element,
                start: isImage ? "top 85%" : "top bottom",
                toggleActions: "play none none none"
            }
        }
    );

});
