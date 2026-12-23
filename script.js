const reponses = [
    "Je suis Younes, passionné par l'informatique et le développement.",
    "Je travaille sur plusieurs projets informatiques, notamment mon dashboard personnel.",
    "Ce projet sert à réunir mes informations, mes projets et mes réseaux sociaux dans une seule interface.",
    "Je possède des connaissances en HTML, CSS et JavaScript, ainsi que quelques notions de Dart."
];

function repondre(index) {
    document.getElementById("messages").innerHTML =
        "<p>" + reponses[index] + "</p>";
}
const pseudo = "TON_PSEUDO_GITHUB";

async function chargerGitHub() {
    try {
        // Récupérer les informations du profil
        const profil = await fetch(
            `https://api.github.com/users/Younes193`
        );

        if (!profil.ok) {
            throw new Error("Profil introuvable");
        }

        const utilisateur = await profil.json();

        document.getElementById("github-info").innerHTML = `
            <img src="${utilisateur.avatar_url}" width="70">
            <h3>${utilisateur.login}</h3>
            <p>${utilisateur.bio || "Aucune description"}</p>
            <p>Abonnés : ${utilisateur.followers}</p>
            <a href="${utilisateur.html_url}" target="_blank">
                Voir mon profil
            </a>
        `;

        // Récupérer les dépôts
        const depots = await fetch(
            `https://api.github.com/users/Younes193/repos?sort=updated&per_page=5`
        );

        const projets = await depots.json();

        document.getElementById("github-repos").innerHTML =
            projets.map(projet => `
                <div>
                    <a href="${projet.html_url}" target="_blank">
                        ${projet.name}
                    </a>
                    <p>${projet.description || "Pas de description"}</p>
                </div>
            `).join("");

    } catch (erreur) {
        document.getElementById("github-info").textContent =
            "Impossible de charger le compte GitHub.";
    }
}

chargerGitHub();

async function chargerInstagram() {

    const pseudo = "nounou_lkl";

    const profil = document.getElementById("instagram-profile");

    try {

        profil.innerHTML = `
            <h3>@${pseudo}</h3>
            <p>Retrouve-moi sur Instagram !</p>

            <a
                href="https://www.instagram.com/nounou_lkl/"
                target="_blank"
                rel="noopener noreferrer"
            >
                Voir mon profil Instagram ↗
            </a>
        `;

        document.getElementById("instagram-info").textContent =
            "Profil Instagram prêt !";

    } catch (erreur) {

        document.getElementById("instagram-info").textContent =
            "Impossible de charger le profil Instagram.";

    }
}

chargerInstagram();
