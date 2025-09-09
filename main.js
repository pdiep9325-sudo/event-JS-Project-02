//select all panel
const panel = document.querySelectorAll(".panel");
// console.log(panel);

//duyet tung phan tu
panel.forEach((item) => {
  item.addEventListener("click", () => {
    //xoa active cua panel khac
    removeActive();
    //them active cho panel da click
    item.classList.add("active");
  });
});

function removeActive() {
  panel.forEach((item) => {
    //xoa class active
    item.classList.remove("active");
  });
}
