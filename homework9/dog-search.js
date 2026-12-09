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
		searchStatus.textContent =
			`Showing ${matchCount} of ${stages.length} stages.`;
	}
}

searchForm.addEventListener("submit", searchStages);

// Get the contact form and its fields.
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const emailInput = document.getElementById("contact-email");
const messageInput = document.getElementById("contact-message");

// Get the error messages and status message.
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const contactStatus = document.getElementById("contact-status");

// Show an error message.
function showError(errorElement, message) {
	errorElement.textContent = message;
	errorElement.classList.remove("hidden");
}

// Hide an error message.
function hideError(errorElement) {
	errorElement.textContent = "";
	errorElement.classList.add("hidden");
}

// Check that the name is not blank and includes a space.
function validateName() {
	const name = nameInput.value.trim();

	if (name === "") {
		showError(nameError, "Name cannot be blank.");
		return false;
	}

	if (!name.includes(" ")) {
		showError(nameError, "Please include your first and last name.");
		return false;
	}

	hideError(nameError);
	return true;
}

// Check that the email is not blank and has a valid email format.
function validateEmail() {
	const email = emailInput.value.trim();
	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (email === "") {
		showError(emailError, "Email cannot be blank.");
		return false;
	}

	if (!emailPattern.test(email)) {
		showError(emailError, "Please enter a valid email address.");
		return false;
	}

	hideError(emailError);
	return true;
}

// Check that the message is not blank and is no longer than 300 characters.
function validateMessage() {
	const message = messageInput.value;

	if (message.trim() === "") {
		showError(messageError, "Message cannot be blank.");
		return false;
	}

	if (message.length > 300) {
		showError(
			messageError,
			"Message must be 300 characters or fewer."
		);
		return false;
	}

	hideError(messageError);
	return true;
}

// Recheck fields as the user corrects them.
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
messageInput.addEventListener("input", validateMessage);

// Validate the contact form when the user submits it.
contactForm.addEventListener("submit", function (event) {
	event.preventDefault();

	const nameIsValid = validateName();
	const emailIsValid = validateEmail();
	const messageIsValid = validateMessage();

	if (nameIsValid && emailIsValid && messageIsValid) {
		contactStatus.textContent =
			"Your message has been sent.";
	} else {
		contactStatus.textContent =
			"Please correct the errors above and submit the form again.";
	}
});