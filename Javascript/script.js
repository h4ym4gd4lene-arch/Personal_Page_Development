
const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        const isDarkMode =
            document.body.classList.contains("dark-mode");

        themeToggle.textContent = isDarkMode ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            isDarkMode
                ? "Switch to light mode"
                : "Switch to dark mode"
        );
    });
}


const commentForm = document.getElementById("commentForm");
const commentList = document.getElementById("commentList");

commentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const commentText = document.getElementById("commentInput").value;

    // Create a new comment
    const newComment = document.createElement("div");
    newComment.className = "comment";

    const nameElement = document.createElement("strong");
    nameElement.textContent = username;

    const textElement = document.createElement("p");
    textElement.textContent = commentText;

    // Create delete button
   const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";
deleteButton.className = "delete-btn";
deleteButton.type = "button";

    deleteButton.addEventListener("click", function() {
        newComment.remove();
    });

    // Display comment
    newComment.appendChild(nameElement);
    newComment.appendChild(textElement);
    newComment.appendChild(deleteButton);

    commentList.appendChild(newComment);

    // Clear the form
    commentForm.reset();

});