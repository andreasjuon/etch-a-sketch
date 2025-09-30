const container = document.querySelector("#container")

// Function to create grid; and create default grid with 16
function rearrange_function(size=16){
  for (let r = 0; r < size; r++) {
    const row = document.createElement("div");
    row.classList.add("row");
    // create 16 cells in each row
    for (let c = 0; c < size; c++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.lightness = 100;
      row.appendChild(cell);
    }
    // append this row to the container
    container.appendChild(row);
  }
}
rearrange_function()

// set up hover effect; add event listener to container to capture bubbling up 
container.addEventListener("mouseover", (event) => {
  if (event.target.classList.contains("cell")) {
    event.target.classList.add("hovered")
    let lightness = Number(event.target.dataset.lightness);
    lightness = Math.max(0, lightness - 10); // step down by 10
    event.target.dataset.lightness = lightness;
    event.target.style.backgroundColor = `hsl(0, 0%, ${lightness}%)`
  }
});

// rearrange grid if user requests
const rearranger = document.querySelector("#rearranger")
rearranger.addEventListener("click", () => {
  let newSize = prompt("What size should the grid be? Enter the number of cells on either side", 16);
  if (newSize > 100){newSize = 100}
  container.textContent = "";
  rearrange_function(newSize);
})