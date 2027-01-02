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


// =================================
// HORIZONTAL CARDS
// =================================

const cardsSection = document.querySelector(".loved-section");
const cardsTrack = document.querySelector(".loved-cards");


// Calculate Horizontal Distance
const scrollDistance = () => {
    return cardsTrack.scrollWidth - window.innerWidth + 100;
};


// Hide cards initially
gsap.set(cardsTrack, {
    x: window.innerWidth
});


// Cards Animation
gsap.to(cardsTrack, {
    x: () => -scrollDistance(),
    ease: "none",

    scrollTrigger: {
        trigger: cardsTrack,
        start: "top 10%",
        end: () => `+=${scrollDistance() + window.innerWidth}`,
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true
    }
});


// Select Cards
const valueCards = gsap.utils.toArray(".value-card");


// Create Timeline
const valuesTl = gsap.timeline({

    scrollTrigger: {

        trigger: ".values-cards",

        start: "top top+=100",

        end: "+=300%",

        pin: true,

        scrub: 2

    }

});


// Animate Cards
valuesTl.fromTo(

    valueCards.slice(1),

    {
        y: 1290
    },

    {
        y: 0,
        ease: "power2.out",
        stagger: 0.5
    }

);
