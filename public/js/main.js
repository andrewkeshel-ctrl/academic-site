// public/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inject Header
    const headerHTML = `
        <nav>
            <div class="logo">
                <img src="assets/logo.png" alt="Institute Logo">
                <span>Georgian Society for Contemporary Psychoanalysis</span>
            </div>
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="events.html">Events</a></li>
                <li><a href="publications.html">Publications</a></li>
                <li><a href="analysts.html">Analysts</a></li>
            </ul>
        </nav>
    `;
    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    // 2. Inject Footer
    const footerHTML = `
        <footer>
            <p>&copy; 2025 Institute of Strategic Analysis. All rights reserved.</p>
        </footer>
    `;
    document.body.insertAdjacentHTML('beforeend', footerHTML);
});