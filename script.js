// Récupération des éléments du DOM
const spanHeure = document.getElementById("spHeure");
const spanMinute = document.getElementById("spMinute");
const spanSecond = document.getElementById("spSecond");

// Initialisation du temps
let initTime = { heure: 10, minute: 23, second: 5 };
let currentTime = { ...initTime };
let timer = null;

// Fonction pour afficher le temps
const affiche = ({ heure, minute, second }) => {
    spanHeure.innerHTML = heure;
    spanMinute.innerHTML = minute;
    spanSecond.innerHTML = second;
};

// Fonction qui retourne une closure pour incrémenter le temps
const incrementer = (temps) => {
    let time = { ...temps }; // copie de l'objet pour éviter de modifier directement currentTime

    return () => {
        time.second++;

        if (time.second >= 60) {
            time.second = 0;
            time.minute++;

            if (time.minute >= 60) {
                time.minute = 0;
                time.heure++;
            }
        }

        affiche(time);
        currentTime = time; // mise à jour du temps courant
        return time;
    };
};

// Fonction pour arrêter le timer
const stopTimer = () => {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
};

// Fonction pour démarrer/incrémenter le timer
const incrementerTimer = () => {
    stopTimer(); // arrêt du timer précédent si actif
    const next = incrementer(currentTime); // création de la closure
    timer = setInterval(next, 1000); // exécution toutes les 1s
};
