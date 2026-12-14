gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* =========================
   01. 프로젝트 데이터
========================= */

const projects = [

    {
        title: "CLIPSE",
        description: "비건 코스메틱 브랜드 디자인",
        category: "Brand Identity / UIUX / Web Publishing",
        image: "images/project01.jpg",
        type: "main",
        pdf: "pdf/clipse.pdf",
        website: "https://example.com",
        linkName: "Website"
    },

    {
        title: "서울시립미술관 리디자인",
        description: "서울시립미술관 웹사이트 리디자인",
        category: "UIUX / Web Publishing",
        image: "images/project02.jpg",
        type: "main",
        pdf: "pdf/sema.pdf",
        website: "https://example.com",
        linkName: "Website"
    },

    {
        title: "티플",
        description: "반려동물을 위한 서비스 디자인",
        category: "Brand Identity / UIUX",
        image: "images/project03.jpg",
        type: "main",
        pdf: "pdf/tiple.pdf",
        website: "https://example.com",
        linkName: "Figma"
    },

    {
        title: "교재 디자인",
        description: "어린이 교육 교재 디자인",
        category: "Editorial / Graphic",
        image: "images/project04.jpg",
        type: "sub",
        pdf: "pdf/book.pdf",
        website: "https://example.com",
        linkName: "Website"
    },

    {
        title: "CROCS 상세페이지 디자인",
        description: "CROCS × SUNMI 프로모션",
        category: "Detail Page / Graphic",
        image: "images/project05.jpg",
        type: "sub",
        pdf: "pdf/crocs.pdf",
        website: "https://example.com",
        linkName: "Website"
    },

    {
        title: "MOODBOARD",
        description: "캐릭터 기반 브랜드 디자인",
        category: "Brand Identity / Team Project",
        image: "images/project06.jpg",
        type: "team",
        pdf: "pdf/moodboard.pdf",
        website: "https://example.com",
        linkName: "Website"
    },

    {
        title: "RONUTS",
        description: "브랜드 아이덴티티 디자인",
        category: "Brand Identity / Team Project",
        image: "images/project07.jpg",
        type: "team",
        pdf: "pdf/ronuts.pdf",
        website: "",
        linkName: "Website"
    }

];


/* =========================
   02. 그래픽 작업물 데이터
========================= */

const graphics = [

    {
        title: "Graphic Poster",
        description: "뮤직 페스티벌 포스터 디자인",
        image: "images/graphic01.jpg"
    },

    {
        title: "Typography",
        description: "타이포그래피 포스터 디자인",
        image: "images/graphic02.jpg"
    },

    {
        title: "Artwork",
        description: "앨범 아트워크 디자인",
        image: "images/graphic03.jpg"
    },

    {
        title: "Editorial Design",
        description: "편집 디자인",
        image: "images/graphic04.jpg"
    },

    {
        title: "Graphic Design",
        description: "그래픽 포스터 디자인",
        image: "images/graphic05.jpg"
    }

];


/* =========================
   03. 스킬 데이터
========================= */

const skills = [

    { name: "Illustrator", level: 5 },
    { name: "Photoshop", level: 5 },
    { name: "InDesign", level: 4 },
    { name: "Premiere Pro", level: 4 },
    { name: "After Effects", level: 3 },
    { name: "Figma", level: 5 },
    { name: "Visual Studio Code", level: 4 },
    { name: "AI Tool", level: 4 }

];


/* =========================
   04. 스킬 게이지 생성
========================= */

const skillList = document.querySelector("#skill-list");

skills.forEach(skill => {

    let blocks = "";

    for (let i = 0; i < 5; i++) {

        blocks += `
            <span class="skill-block">

                ${i < skill.level
                ? '<span class="skill-fill"></span>'
                : ''
            }

            </span>
        `;

    }

    skillList.insertAdjacentHTML("beforeend", `

        <div class="skill-item">

            <span class="skill-name">
                ${skill.name}
            </span>

            <div class="skill-bar"
                 role="img"
                 aria-label="5점 만점에 ${skill.level}점">

                ${blocks}

            </div>

        </div>

    `);

});


/* =========================
   05. INTRO
========================= */

if (!reduceMotion) {

    const introTimeline = gsap.timeline();

    introTimeline

        .from(".intro-envelope", {
            y: 100,
            opacity: 0,
            scale: 0.9,
            duration: 1.4,
            ease: "power3.out"
        })

        .from(".intro-title", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        }, "-=0.5")

        .from(".scroll-text", {
            opacity: 0,
            duration: 0.6
        });

}


/* =========================
   06. PROFILE 헤더 숨김
========================= */

const header = document.querySelector("#header");

ScrollTrigger.create({

    trigger: "#profile",

    start: "top 15%",

    end: "bottom top",

    onToggle: self => {

        header.classList.toggle(
            "hide",
            self.isActive
        );

        header.inert = self.isActive;

    }

});


/* =========================
   07. PROFILE 등장 효과
========================= */

if (!reduceMotion) {

    gsap.from(".profile-left", {

        scrollTrigger: {
            trigger: "#profile",
            start: "top 78%",
            toggleActions: "play none none reverse"
        },

        y: 120,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"

    });


    gsap.utils.toArray(".info-box").forEach((box, index) => {

        gsap.from(box, {

            scrollTrigger: {
                trigger: box,
                start: "top 88%",
                toggleActions: "play none none reverse"
            },

            y: 80,
            opacity: 0,
            duration: 0.9,
            delay: (index % 2) * 0.12,
            ease: "power3.out"

        });

    });

}


/* =========================
   08. 스킬 한 칸씩 등장
========================= */

if (!reduceMotion) {

    const skillTimeline = gsap.timeline({

        scrollTrigger: {
            trigger: ".skill-box",
            start: "top 78%",
            toggleActions: "play none none reverse"
        }

    });


    const skillItems = gsap.utils.toArray(".skill-item");

    skillItems.forEach((item, index) => {

        const fills = item.querySelectorAll(".skill-fill");

        skillTimeline.from(item, {

            y: 20,
            opacity: 0,
            duration: 0.4,
            ease: "power2.out"

        }, index * 0.12);


        skillTimeline.from(fills, {

            y: 12,
            scaleY: 0,
            opacity: 0,

            duration: 0.35,
            stagger: 0.1,

            ease: "back.out(1.7)"

        }, index * 0.12 + 0.25);

    });

}


/* =========================
   09. 프로젝트 카드 생성
========================= */

const projectTrack = document.querySelector("#project-track");

const mainProjects = document.querySelector("#main-projects");

const subProjects = document.querySelector("#sub-projects");

const teamProjects = document.querySelector("#team-projects");


function createProjectCard(project) {

    return `

        <article class="project-card">

            <div class="project-image">

                <img src="${project.image}"
                     alt="${project.title}">

            </div>


            <div class="project-info">

                <div class="project-text">

                    <h3>${project.title}</h3>

                    <p>${project.description}</p>

                    <p>${project.category}</p>

                </div>


                <div class="project-links">

                    ${project.pdf
            ? `
                            <a href="${project.pdf}"
                               target="_blank"
                               rel="noopener noreferrer">

                                PDF ↗

                            </a>
                        `
            : ""
        }

                    ${project.website
            ? `
                            <a href="${project.website}"
                               target="_blank"
                               rel="noopener noreferrer">

                                ${project.linkName} ↗

                            </a>
                        `
            : ""
        }

                </div>

            </div>

        </article>

    `;

}


projects.forEach(project => {

    const card = createProjectCard(project);

    projectTrack.insertAdjacentHTML("beforeend", card);


    if (project.type === "main") {

        mainProjects.insertAdjacentHTML("beforeend", card);

    } else if (project.type === "sub") {

        subProjects.insertAdjacentHTML("beforeend", card);

    } else {

        teamProjects.insertAdjacentHTML("beforeend", card);

    }

});


/* =========================
   10. 프로젝트 가로 스크롤
========================= */

const projectSection = document.querySelector("#projects");

const projectSlider = document.querySelector(".project-slider");

const expandedSection = document.querySelector(".project-expanded");

const projectCards = gsap.utils.toArray(
    ".project-track .project-card"
);

let horizontalContext = null;
let expandedContext = null;


/* 카드별 회전 각도 */

const rotations = [-6, 4, -5, 6, -4, 5, -6];


/* 카드별 높이 */

const verticalOffsets = [10, -12, 15, -10, 12, -15, 10];


/* 시작 위치 */

function getStartX() {

    return projectSlider.clientWidth + 30;

}


/* 마지막 카드가 화면 중앙에 도착하면 종료 */

/* 마지막 카드가 오른쪽에서 5% 떨어지면 종료 */

function getEndX() {

    const rightGap = projectSlider.clientWidth * 0.05;

    return projectSlider.clientWidth
        - projectTrack.offsetWidth
        - rightGap;

}


/* 전체 이동 거리 */

function getHorizontalDistance() {

    return getStartX() - getEndX();

}


/* 가로 스크롤 실행 */

function initHorizontalScroll() {

    if (reduceMotion || !projectCards.length) return;

    horizontalContext = gsap.context(() => {


        /* =========================
           카드 초기 상태 설정
        ========================= */

        projectCards.forEach((card, index) => {

            gsap.set(card, {

                rotation: rotations[
                    index % rotations.length
                ],

                y: verticalOffsets[
                    index % verticalOffsets.length
                ]

            });

            gsap.set(card.querySelector("img"), {

                filter: "grayscale(100%)"

            });

        });


        /* =========================
           오른쪽 → 왼쪽 이동
        ========================= */

        const horizontalAnimation = gsap.fromTo(

            projectTrack,

            {
                x: () => getStartX()
            },

            {
                x: () => getEndX(),

                ease: "none",

                scrollTrigger: {

                    trigger: projectSection,

                    start: "top top",

                    end: () => "+=" + getHorizontalDistance(),

                    pin: true,

                    pinSpacing: true,

                    scrub: 0.6,

                    anticipatePin: 1,

                    invalidateOnRefresh: true,

                    refreshPriority: 1

                }

            }

        );


        /* =========================
           카드별 애니메이션
        ========================= */

        projectCards.forEach((card, index) => {

            const image = card.querySelector("img");

            const rotation = rotations[
                index % rotations.length
            ];

            const offset = verticalOffsets[
                index % verticalOffsets.length
            ];


            /* 삐뚤삐뚤한 움직임 */

            gsap.fromTo(

                card,

                {
                    rotation: rotation,
                    y: offset
                },

                {
                    rotation: rotation * 0.55,

                    y: -offset,

                    ease: "none",

                    scrollTrigger: {

                        trigger: card,

                        containerAnimation: horizontalAnimation,

                        start: "left right",

                        end: "right left",

                        scrub: true,

                        invalidateOnRefresh: true

                    }

                }

            );


            /* 흑백 → 컬러 변경 */

            function getColorEnd() {

                const viewport = projectSlider.clientWidth;

                const cardCenter =
                    card.offsetLeft
                    - projectCards[0].offsetLeft
                    + card.offsetWidth / 2;

                const finalCenter = cardCenter + getEndX();

                return Math.max(
                    viewport * 0.5,
                    finalCenter + 10
                );

            }


            gsap.fromTo(

                image,

                {
                    filter: "grayscale(100%)"
                },

                {
                    filter: "grayscale(0%)",

                    ease: "none",

                    scrollTrigger: {

                        trigger: card,

                        containerAnimation: horizontalAnimation,

                        start: () =>
                            `center ${getColorEnd() + projectSlider.clientWidth * 0.1}px`,

                        end: () =>
                            `center ${getColorEnd()}px`,

                        scrub: true,

                        invalidateOnRefresh: true

                    }

                }

            );

        });

    }, projectSection);

}


initHorizontalScroll();


/* =========================
   11. 프로젝트 정렬 전환
========================= */

const slideBtn = document.querySelector("#slide-btn");

const gridBtn = document.querySelector("#grid-btn");

let currentView = "slide";


function changeProjectView(view) {

    if (currentView === view) return;

    currentView = view;


    /* 기존 가로 스크롤 제거 */

    if (horizontalContext) {

        horizontalContext.revert();

        horizontalContext = null;

    }


    /* 기존 펼침 애니메이션 제거 */

    if (expandedContext) {

        expandedContext.revert();

        expandedContext = null;

    }


    const isExpanded = view === "grid";


    projectSlider.hidden = isExpanded;

    expandedSection.hidden = !isExpanded;

    projectSection.classList.toggle(
        "expanded",
        isExpanded
    );


    slideBtn.classList.toggle(
        "active",
        !isExpanded
    );

    gridBtn.classList.toggle(
        "active",
        isExpanded
    );


    slideBtn.setAttribute(
        "aria-pressed",
        String(!isExpanded)
    );

    gridBtn.setAttribute(
        "aria-pressed",
        String(isExpanded)
    );


    /* 정렬 변경 시 프로젝트 시작 위치로 이동 */

    const sectionTop =
        projectSection.getBoundingClientRect().top
        + window.scrollY;

    window.scrollTo({
        top: sectionTop,
        behavior: "instant"
    });


    if (isExpanded) {

        if (!reduceMotion) {

            expandedContext = gsap.context(() => {

                gsap.utils.toArray(
                    ".project-expanded .project-card"
                ).forEach(card => {

                    gsap.from(card, {

                        scrollTrigger: {
                            trigger: card,
                            start: "top 90%",
                            toggleActions:
                                "play none none reverse"
                        },

                        y: 90,
                        opacity: 0,
                        duration: 0.9,
                        ease: "power3.out"

                    });

                });

            }, projectSection);

        }

    } else {

        initHorizontalScroll();

    }

    ScrollTrigger.refresh();

}


gridBtn.addEventListener("click", () => {

    changeProjectView("grid");

});


slideBtn.addEventListener("click", () => {

    changeProjectView("slide");

});


/* =========================
   12. GRAPHIC WORKS 생성
========================= */

const graphicTrack = document.querySelector("#graphic-track");

const graphicSlider = document.querySelector(".graphic-slider");


const graphicSet = document.createElement("div");

graphicSet.className = "graphic-set";


graphics.forEach((graphic, index) => {

    graphicSet.insertAdjacentHTML("beforeend", `

        <button class="graphic-card"
                data-index="${index}">

            <div class="graphic-image">

                <img src="${graphic.image}"
                     alt="${graphic.title}">

            </div>

            <h3>${graphic.title}</h3>

            <p>${graphic.description}</p>

        </button>

    `);

});


graphicTrack.appendChild(graphicSet);


/* =========================
   13. 무한 컨베이어
========================= */

let conveyor = null;

let isHovering = false;

let isFocused = false;


function initConveyor() {

    if (reduceMotion) return;

    if (conveyor) conveyor.kill();

    gsap.set(graphicTrack, { x: 0 });


    /* 리사이즈 시 기존 복제본 제거 */

    graphicTrack.querySelectorAll(
        ".graphic-set.clone"
    ).forEach(clone => clone.remove());


    const setWidth = graphicSet.offsetWidth;

    if (!setWidth) return;


    const copyCount = Math.ceil(
        graphicSlider.clientWidth / setWidth
    ) + 1;


    for (let i = 0; i < copyCount; i++) {

        const clone = graphicSet.cloneNode(true);

        clone.classList.add("clone");

        clone.setAttribute("aria-hidden", "true");

        clone.querySelectorAll("button").forEach(button => {

            button.tabIndex = -1;

        });

        graphicTrack.appendChild(clone);

    }


    conveyor = gsap.to(graphicTrack, {

        x: -setWidth,

        duration: setWidth / 65,

        ease: "none",

        repeat: -1

    });

    updateConveyor();

}


function updateConveyor() {

    if (!conveyor) return;

    const modalOpen =
        document.querySelector("#graphic-modal").open;

    if (isHovering || isFocused || modalOpen) {

        conveyor.pause();

    } else {

        conveyor.resume();

    }

}


graphicSlider.addEventListener("mouseenter", () => {

    isHovering = true;

    updateConveyor();

});


graphicSlider.addEventListener("mouseleave", () => {

    isHovering = false;

    updateConveyor();

});


graphicSlider.addEventListener("focusin", () => {

    isFocused = true;

    updateConveyor();

});


graphicSlider.addEventListener("focusout", event => {

    isFocused = graphicSlider.contains(
        event.relatedTarget
    );

    updateConveyor();

});


initConveyor();


/* =========================
   14. 그래픽 모달
========================= */

const modal = document.querySelector("#graphic-modal");

const modalImage = document.querySelector("#modal-image");

const modalTitle = document.querySelector("#modal-title");

const closeBtn = document.querySelector(".modal-close");


graphicTrack.addEventListener("click", event => {

    const card = event.target.closest(".graphic-card");

    if (!card) return;


    const index = Number(card.dataset.index);

    const graphic = graphics[index];


    modalImage.src = graphic.image;

    modalImage.alt = graphic.title;

    modalTitle.textContent = graphic.title;


    modal.showModal();

    document.body.classList.add("modal-open");

    updateConveyor();


    if (!reduceMotion) {

        gsap.fromTo(modal,

            {
                opacity: 0,
                scale: 0.85,
                y: 40
            },

            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.45,
                ease: "power3.out"
            }

        );

    }

});


function closeModal() {

    if (reduceMotion) {

        modal.close();

        return;

    }

    gsap.to(modal, {

        opacity: 0,
        scale: 0.9,
        y: 25,
        duration: 0.3,
        overwrite: true,

        onComplete: () => {

            modal.close();

        }

    });

}


closeBtn.addEventListener("click", closeModal);


/* 팝업 바깥 클릭 */

modal.addEventListener("click", event => {

    const rect = modal.getBoundingClientRect();

    if (

        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom

    ) {

        closeModal();

    }

});


/* ESC 키 */

modal.addEventListener("cancel", event => {

    event.preventDefault();

    closeModal();

});


modal.addEventListener("close", () => {

    document.body.classList.remove("modal-open");

    updateConveyor();

});


/* =========================
   15. FOOTER
========================= */

if (!reduceMotion) {

    gsap.from(".footer-bottom h2", {

        scrollTrigger: {
            trigger: "#footer",
            start: "top 80%"
        },

        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"

    });

}


/* =========================
   16. ENDING 오류 수정
========================= */

if (!reduceMotion) {

    const endingTimeline = gsap.timeline({

        scrollTrigger: {

            trigger: "#ending",

            start: "top top",

            end: "bottom bottom",

            scrub: 0.8,

            invalidateOnRefresh: true

        }

    });


    endingTimeline

        .fromTo(".ending-envelope",

            {
                y: 150,
                scale: 0.8,
                opacity: 0
            },

            {
                y: 0,
                scale: 1,
                opacity: 1,

                duration: 1.5,

                ease: "power2.out"
            }

        )

        .fromTo(".ending-sticker",

            {
                scale: 0,
                opacity: 0,
                rotation: -15
            },

            {
                scale: 1,
                opacity: 1,
                rotation: 0,

                duration: 1,

                ease: "back.out(1.7)"
            }

        )

        .to(".ending-envelope", {

            scale: 1.03,

            duration: 0.8,

            ease: "none"

        });

}


/* =========================
   17. 스크롤 위치 재계산
========================= */

window.addEventListener("load", async () => {

    await document.fonts.ready;

    initConveyor();

    ScrollTrigger.sort();

    ScrollTrigger.refresh();

});


let resizeTimer;

let previousWidth = window.innerWidth;

window.addEventListener("resize", () => {

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {

        if (previousWidth !== window.innerWidth) {

            previousWidth = window.innerWidth;

            initConveyor();

        }

        ScrollTrigger.refresh();

    }, 300);

});