import gsap from "gsap";

let searchMode = $state(false);

export function boardInputAnim(boardTitle, boardInput, boardBtn) {
    if (!boardTitle || !boardInput || !boardBtn) return;

    if (!searchMode) {
        searchMode = true;
        const tl = gsap.timeline();

        return tl
            .to(boardInput, {
                onStart: () => boardTitle.style.display = 'none',
                width: '14rem',
                padding: "0.5rem",
                duration: 0.2,
                ease: 'power2.inOut',
                onComplete: () => boardInput.focus()
            }).to(boardBtn, {
                borderRadius: "0 3px 3px 0", duration: 0.2,
                ease: 'power2.inOut',
            }, '<')
    }

    searchMode = false;
    const tl = gsap.timeline({
        onComplete: () => {
            gsap.to(
                boardTitle,
                {display: 'block', ease: 'power2.inOut'}
            ).then(r => true);
        }
    });

    return tl
        .to(boardInput, {
            width: 0,
            padding: 0,
            duration: 0.2,
            ease: 'power2.inOut',
        })
        .to(boardBtn, {
            borderRadius: "8px",
            duration: 0.2,
            ease: 'power2.inOut',
        }, '<')
}