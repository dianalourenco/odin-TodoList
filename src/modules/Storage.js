function saveProjects(projects) {
    localStorage.setItem("projects", JSON.stringify(projects));
}

function loadProjects() {
    const rawData = localStorage.getItem("projects");

    if (rawData === null) {

    } else {
        parsedData = JSON.parse(rawData);
    }
}