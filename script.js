function loadFile(file, id) {
    fetch(file)
        .then(res => res.text())
        .then(data => document.getElementById(id).innerHTML = data);
}
 
window.onload = function () {
    loadFile("nav.html", "nav");
    loadFile("body.html", "content");
    loadFile("footer.html", "footer");
};
 
function scrollToProjects() {
    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
}