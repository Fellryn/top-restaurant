export default function buildAbout() {
    const content = document.querySelector("#content");
    content.innerHTML = "";

    let frag = document.createDocumentFragment();

    // Heading section
    let headingSection = document.createElement("div");
    headingSection.classList.add("section");
    let heading = document.createElement("h1");
    heading.textContent = "Boodies Restaurant";
    let subHeading = document.createElement("p");
    subHeading.textContent = "About us!";

    headingSection.appendChild(heading);
    headingSection.appendChild(subHeading);

    frag.appendChild(headingSection);
    
    // First subsection.
    let operatingSection = document.createElement("div");
    operatingSection.classList.add("section", "middle");
    let operatingSubDiv = document.createElement("div");
    let operatingHeading = document.createElement("h2");
    operatingHeading.textContent = "Operating since 1990";
    let operatingSubheading = document.createElement("p");
    operatingSubheading.textContent = "With over 25 years experience, we know what makes a good dish.";
    
    operatingSection.appendChild(operatingSubDiv);
    operatingSubDiv.appendChild(operatingHeading);
    operatingSubDiv.appendChild(operatingSubheading);
    
    frag.appendChild(operatingSection);
    
    // Second subsection.
    let familySection = document.createElement("div");
    familySection.classList.add("section", "middle");
    let familySubDiv = document.createElement("div");
    let familyHeading = document.createElement("h2");
    familyHeading.textContent = "Started by a Family";
    let familySubheading = document.createElement("p");
    familySubheading.textContent = "And still family run today! We pride ourselves on good service.";
    let familyImage = document.createElement("div");
    familyImage.classList.add("image");
    
    familySection.appendChild(familyImage);
    familySection.appendChild(familySubDiv);
    familySubDiv.appendChild(familyHeading);
    familySubDiv.appendChild(familySubheading);
    
    frag.appendChild(familySection);
    
    // Third subsection.
    let awardsSection = document.createElement("div");
    awardsSection.classList.add("section", "middle");
    let awardsSubDiv = document.createElement("div");
    let awardsHeading = document.createElement("h2");
    awardsHeading.textContent = "Our List of Awards";
    let awardsSubheading = document.createElement("p");
    awardsSubheading.textContent = "Winning Sydney's Top Home Style Restaurant Twice";
    let awardsImage = document.createElement("div");
    awardsImage.classList.add("image");
    
    awardsSection.appendChild(awardsSubDiv);
    awardsSubDiv.appendChild(awardsHeading);
    awardsSubDiv.appendChild(awardsSubheading);
    awardsSection.appendChild(awardsImage);
    
    frag.appendChild(awardsSection);
    content.appendChild(frag);
}