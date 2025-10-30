export default function buildMenu() {
    const content = document.querySelector("#content");
    content.innerHTML = "";

    let frag = document.createDocumentFragment();

    // Heading section
    let headingSection = document.createElement("div");
    headingSection.classList.add("section");
    let heading = document.createElement("h1");
    heading.textContent = "Boodies Restaurant";
    let subHeading = document.createElement("p");
    subHeading.textContent = "Our Menu";

    headingSection.appendChild(heading);
    headingSection.appendChild(subHeading);

    frag.appendChild(headingSection);

    // First item
    let filetMignonSection = document.createElement("div");
    filetMignonSection.classList.add("section", "middle");
    let filetMignonSubDiv = document.createElement("div");
    let filetMignonHeading = document.createElement("h2");
    filetMignonHeading.textContent = "Beef Filet Mignon";
    let filetMignonSubheading = document.createElement("p");
    filetMignonSubheading.textContent = "A wonderous bit of steak that will make your mouth water.";
    let filetMignonPrice = document.createElement("p");
    filetMignonPrice.textContent = "$34.95";
    let filetMignonImage = document.createElement("div");
    filetMignonImage.classList.add("small-image");

    filetMignonSection.appendChild(filetMignonSubDiv);
    filetMignonSubDiv.appendChild(filetMignonHeading);
    filetMignonSubDiv.appendChild(filetMignonSubheading);
    filetMignonSubDiv.appendChild(filetMignonPrice);
    filetMignonSection.appendChild(filetMignonImage);

    frag.appendChild(filetMignonSection);

    // Second item
    let salmonSection = document.createElement("div");
    salmonSection.classList.add("section", "middle");
    let salmonSubDiv = document.createElement("div");
    let salmonHeading = document.createElement("h2");
    salmonHeading.textContent = "Grilled Atlantic Salmon";
    let salmonSubheading = document.createElement("p");
    salmonSubheading.textContent = "Perfectly grilled with lemon butter and herbs.";
    let salmonPrice = document.createElement("p");
    salmonPrice.textContent = "$29.50";
    let salmonImage = document.createElement("div");
    salmonImage.classList.add("small-image");

    salmonSection.appendChild(salmonSubDiv);
    salmonSubDiv.appendChild(salmonHeading);
    salmonSubDiv.appendChild(salmonSubheading);
    salmonSubDiv.appendChild(salmonPrice);
    salmonSection.appendChild(salmonImage);

    frag.appendChild(salmonSection);

    // Third item
    let pastaSection = document.createElement("div");
    pastaSection.classList.add("section", "middle");
    let pastaSubDiv = document.createElement("div");
    let pastaHeading = document.createElement("h2");
    pastaHeading.textContent = "Truffle Mushroom Pasta";
    let pastaSubheading = document.createElement("p");
    pastaSubheading.textContent = "Creamy linguine tossed with wild mushrooms and truffle oil.";
    let pastaPrice = document.createElement("p");
    pastaPrice.textContent = "$24.95";
    let pastaImage = document.createElement("div");
    pastaImage.classList.add("small-image");

    pastaSection.appendChild(pastaSubDiv);
    pastaSubDiv.appendChild(pastaHeading);
    pastaSubDiv.appendChild(pastaSubheading);
    pastaSubDiv.appendChild(pastaPrice);
    pastaSection.appendChild(pastaImage);

    frag.appendChild(pastaSection);

    // Fourth item
    let dessertSection = document.createElement("div");
    dessertSection.classList.add("section", "middle");
    let dessertSubDiv = document.createElement("div");
    let dessertHeading = document.createElement("h2");
    dessertHeading.textContent = "Molten Chocolate Cake";
    let dessertSubheading = document.createElement("p");
    dessertSubheading.textContent = "Rich chocolate cake with a gooey center, served warm.";
    let dessertPrice = document.createElement("p");
    dessertPrice.textContent = "$11.95";
    let dessertImage = document.createElement("div");
    dessertImage.classList.add("small-image");

    dessertSection.appendChild(dessertSubDiv);
    dessertSubDiv.appendChild(dessertHeading);
    dessertSubDiv.appendChild(dessertSubheading);
    dessertSubDiv.appendChild(dessertPrice);
    dessertSection.appendChild(dessertImage);

    frag.appendChild(dessertSection);

    content.appendChild(frag);
}