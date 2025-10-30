export default function buildHome() {
    const content = document.getElementById("content");
    content.innerHTML = "";

    let frag = document.createDocumentFragment();

    // Heading section
    let headingSection = document.createElement("div");
    headingSection.classList.add("section");
    let heading = document.createElement("h1");
    heading.textContent = "Boodies Restaurant";
    let subHeading = document.createElement("p");
    subHeading.textContent = "Welcome to the restaurant of a lifetime!";

    headingSection.appendChild(heading);
    headingSection.appendChild(subHeading);

    frag.appendChild(headingSection);
    
    // First subsection.
    let bestFoodSection = document.createElement("div");
    bestFoodSection.classList.add("section", "middle");
    let bestFoodSubDiv = document.createElement("div");
    let bestFoodHeading = document.createElement("h2");
    bestFoodHeading.textContent = "The Best Food";
    let bestFoodSubheading = document.createElement("p");
    bestFoodSubheading.textContent = "Try some of the best delights Sydney has to offer...";
    let bestFoodImage = document.createElement("div");
    bestFoodImage.classList.add("image");
    
    bestFoodSection.appendChild(bestFoodSubDiv);
    bestFoodSubDiv.appendChild(bestFoodHeading);
    bestFoodSubDiv.appendChild(bestFoodSubheading);
    bestFoodSection.appendChild(bestFoodImage);
    
    frag.appendChild(bestFoodSection);
    
    // Second subsection.
    let bestLocationSection = document.createElement("div");
    bestLocationSection.classList.add("section", "middle");
    let bestLocationSubDiv = document.createElement("div");
    let bestLocationHeading = document.createElement("h2");
    bestLocationHeading.textContent = "The Best Location";
    let bestLocationSubheading = document.createElement("p");
    bestLocationSubheading.textContent = "In the best location, overlooking the harbour...";
    let bestLocationImage = document.createElement("div");
    bestLocationImage.classList.add("image");
    
    bestLocationSection.appendChild(bestLocationImage);
    bestLocationSection.appendChild(bestLocationSubDiv);
    bestLocationSubDiv.appendChild(bestLocationHeading);
    bestLocationSubDiv.appendChild(bestLocationSubheading);
    
    frag.appendChild(bestLocationSection);
    
    // Third subsection.
    let bestServiceSection = document.createElement("div");
    bestServiceSection.classList.add("section", "middle");
    let bestServiceSubDiv = document.createElement("div");
    let bestServiceHeading = document.createElement("h2");
    bestServiceHeading.textContent = "The Best Service and Prices";
    let bestServiceSubheading = document.createElement("p");
    bestServiceSubheading.textContent = "With our top-rated reviews and prices.";
    let bestServiceImage = document.createElement("div");
    bestServiceImage.classList.add("image");
    
    bestServiceSection.appendChild(bestServiceSubDiv);
    bestServiceSubDiv.appendChild(bestServiceHeading);
    bestServiceSubDiv.appendChild(bestServiceSubheading);
    bestServiceSection.appendChild(bestServiceImage);
    
    frag.appendChild(bestServiceSection);
    content.appendChild(frag);
}
