const stages = [
    {
        title: "Newborn Puppy",
        age: "Birth to 4 weeks",
        description: "A newborn puppy depends on its mother for food and warmth. Its senses begin developing during this stage.",
        shape: "stage-circle"
    },
    {
        title: "Early Learning",
        age: "4 to 8 weeks",
        description: "The puppy starts walking, playing, and learning from its mother and the other puppies.",
        shape: "stage-arch"
    },
    {
        title: "Social Puppy",
        age: "8 to 12 weeks",
        description: "The puppy becomes interested in people, new places, and other animals. Positive experiences help build confidence.",
        shape: "stage-leaf"
    },
    {
        title: "Pre-Adolescent",
        age: "3 to 6 months",
        description: "The dog becomes more curious and independent. This is an important time for training and social development.",
        shape: "stage-pill"
    },
    {
        title: "Adolescent to Adult",
        age: "6 to 18 months",
        description: "The dog continues growing and becomes more mature. Some larger breeds may take longer to reach adulthood.",
        shape: "stage-shield"
    }
];

const stageContainer = document.getElementById("stage-list");
const searchForm = document.getElementById("stage-search-form");
const searchInput = document.getElementById("stage-search-input");
const searchStatus = document.getElementById("stage-search-status");
const stageCards = [];

// Build the cards from the array when the page loads.
stages.forEach((stage, index) => {
    const card = document.createElement("article");
    card.classList.add("stage", stage.shape);

    const number = document.createElement("span");
    number.classList.add("stage-number");
    number.setAttribute("aria-hidden", "true");
    number.textContent = index + 1;

    const title = document.createElement("h3");
    title.textContent = stage.title;

    const age = document.createElement("p");
    age.classList.add("stage-age");
    age.textContent = stage.age;

    const description = document.createElement("p");
    description.textContent = stage.description;

    card.append(number, title, age, description);
    stageContainer.append(card);
    stageCards.push(card);
});

function searchStages(event) {
    event.preventDefault();

    const searchedText = searchInput.value.trim().toLowerCase();
    let matchCount = 0;

    stages.forEach((stage, index) => {
        const stageText = `${stage.title} ${stage.age} ${stage.description}`;
        const card = stageCards[index];

        if (stageText.toLowerCase().includes(searchedText)) {
            card.classList.remove("hidden");
            matchCount++;
        } else {
            card.classList.add("hidden");
        }
    });

    if (matchCount === 0) {
        searchStatus.textContent = "No stages matched your search.";
    } else {
        searchStatus.textContent = `Showing ${matchCount} of ${stages.length} stages.`;
    }
}

searchForm.addEventListener("submit", searchStages);