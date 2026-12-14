// MNMMNMNMNMNM  component loading MNMMNMNMNMNM
// MNMMNMNMNMNM  component loading MNMMNMNMNMNM
async function loadComponents(Id, file) {
    try {
        const response = await fetch(file);

        if (!response.ok) {
            throw new Error(`failed to load ${response.status}`);
        }

        const html = await response.text();
        document.getElementById(Id).innerHTML = html;

    } catch (error) {
        const container = document.getElementById(Id);
        if (container) {
            container.textContent = "This part of the page could not be loaded. Open the website through a local server.";
        }
        console.error(error);
    }
}

loadComponents("header", "components/header.html");
loadComponents("navbar", "components/navbar.html");
loadComponents("footer", "components/footer.html");
