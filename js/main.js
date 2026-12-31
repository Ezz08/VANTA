gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({ lerp: 0.15 });

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

gsap.utils.toArray("[data-reveal]").forEach((element) => {
    gsap.fromTo(element,
        {
            autoAlpha: 0,
            y: 40
        },
        {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: element,
                start: "top bottom",
                toggleActions: "play none none none"
            }
        }
    );
});