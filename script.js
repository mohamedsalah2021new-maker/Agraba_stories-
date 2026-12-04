const buttons = document.querySelectorAll(".btn2");
const cards = document.querySelectorAll(".img_card");

buttons.forEach((button, index) => {
    button.addEventListener("mouseenter", () => {
        cards[index].style.transform = "translateY(-30px) ease";
    });

    button.addEventListener("mouseleave", () => {
        cards[index].style.transform = "translateY(0)";
    });
});