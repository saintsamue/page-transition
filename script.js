const frame = document.querySelector('.frame');

const overlaypath = document.querySelector('.overlay__path');

const paths = {
    step1: {
        unfilled: 'M 0 100 V 100 Q 50 100 100 100 V 100 z',
        inBetween: {
            curve1: 'M 0 100 V 50 Q 50 0 100 50 V 100 z',
            curve2: 'M 0 100 V 50 Q 50 100 100 50 V 100 z'
        },
        filled: 'M 0 100 V 0 Q 50 0 100 0 V 100 z',
    },
    step2: {
        filled: 'M 0 0 V 100 Q 50 100 100 100 V 0 z',
        inBetween: {
            curve1: 'M 0 0 V 50 Q 50 0 100 50 V 0 z',
            curve2: 'M 0 0 V 50 Q 50 100 100 50 V 0 z'
        },
        unfilled: 'M 0 0 V 0 Q 50 0 100 0 V 0 z',
    }
};


const landingE1  = document.querySelector('.view--2');

const switchctrl = document.querySelector('button.button--open');

const backctrl = landingE1.querySelector('.button--close');

let isAnimating = false;

let page = 1;

const reveal = () => {
    if (isAnimating) return;

    page = 2;
    
    gsap.timeline({
        onComplete: () => isAnimating = false
    })
    .set(overlaypath, {
        attr: { d: paths.step1.unfilled}
    })
    .to(overlaypath, {
        duration: 0.8,
        ease: 'power4.in',
        attr: { d: paths.step1.inBetween.curve1}
    }, 0)
    .to(overlaypath, {
        duration: 0.2,
        ease: 'power1',
        attr: { d: paths.step1.filled},
        onComplete: () => switchpages()
    })
    .set(overlaypath, {
        attr: { d: paths.step2.filled}
    })
    .to(overlaypath, {
        duration: 0.2,
        ease: 'sine.in',
        attr: { d: paths.step2.inBetween.curve1}
    })
    .to(overlaypath, {
        duration: 0.7,
        ease: 'power4',
        attr: { d: paths.step2.unfilled}
    });

}

const switchpages = () => {
    if (page === 2){
        frame.classList.add('frame--view-open');
        landingE1.classList.add('view--open');
    }
    else {
        frame.classList.remove('frame--view-open');
        landingE1.classList.remove('view--open');
    }
}

const unreveal = () => {
   if (isAnimating) return;
   isAnimating = true;

   page = 1;

   gsap.timeline({
        onComplete: () => isAnimating = false
   })
   .set(overlaypath, {
        attr: { d: paths.step2.unfilled}
   })
   .to(overlaypath, {
        duration: 0.8,
        ease: 'power4.in',
        attr: { d: paths.step2.inBetween.curve2}
   }, 0)
   .to(overlaypath, {
        duration: 0.2,
        ease: 'power1',
        attr: { d: paths.step2.filled},
        onComplete: () => switchpages()
    })
    .set(overlaypath, {
        attr: { d: paths.step1.filled}
    })
   .to(overlaypath, {
         duration: 0.2,
        ease: 'sine.in',
        attr: { d: paths.step1.inBetween.curve2}
   })
   .to(overlaypath, {
    duration: 1,
    ease: 'power4',
    attr: { d: paths.step1.unfilled}
   })
}

switchctrl.addEventListener('click', reveal)
backctrl.addEventListener('click', unreveal)