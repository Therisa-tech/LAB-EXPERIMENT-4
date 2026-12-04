
// Get the theme toggle button
const themeToggle = document.getElementById("themeToggle");

// Add click event to the button
themeToggle.addEventListener("click", function() {

    // Get the current theme
    const currentTheme =
        document.body.getAttribute("data-theme");

    // Check the current theme
    if (currentTheme === "light") {

        // Change to dark mode
        document.body.setAttribute("data-theme", "dark");

        // Change button text
        themeToggle.textContent = "Light Mode";

        // Update accessibility state
        themeToggle.setAttribute("aria-pressed", "true");

    } else {

        // Change to light mode
        document.body.setAttribute("data-theme", "light");

        // Change button text
        themeToggle.textContent = "Dark Mode";

        // Update accessibility state
        themeToggle.setAttribute("aria-pressed", "false");

    }

});
