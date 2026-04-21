const reminderButton = document.getElementById("reminderButton");
const messageToStore = document.getElementById('messageToStore');
const storedMessage = document.getElementById('storedMessage');

reminderButton.addEventListener('click', function() {
	let messageDisplayed = "default";
	console.log("Message Length: " + messageToStore.value.length)
	if (messageToStore.value.length > 30) {
		messageDisplayed = "Wow, that was " + messageToStore.value.length + " characters long! That's a bit too long for me, could you shorten it a little?";
	}
	else {
		messageDisplayed = messageToStore.value;
	}
	storedMessage.textContent = messageDisplayed;
});