const cards = [...document.querySelectorAll(".cards")];

const positions = [
    { left: 0,   scale: 1.00 },
    { left: 150, scale: 1.05 },
    { left: 300, scale: 1.10 },
    { left: 450, scale: 1.15 }
];

function render() {

    cards.forEach((card, index) => {

        card.style.left = positions[index].left + "px";

        card.style.transform =
            `rotateY(55deg)`;

        card.style.opacity = "1";
        card.style.zIndex = index;
    });

}

render();

function animate() {

    const first = cards[0];

    // Step 1 : thoda right move
    // first.style.left = "70px";

    // setTimeout(() => {

        // Step 2 : paper disappear
        // first.style.transform =
        //     "translateX(180px) rotateY(-90deg) scale(.85)";

        // first.style.opacity = "0";

    // },250);

    setTimeout(() => {

        // queue rotate
        // cards.push(cards.shift());
        cards.unshift(cards.pop());
        render();

    },1000);

}

setInterval(animate,1000);

