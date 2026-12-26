// Read registered users from local storage for the leaderboard.
const users = [];

for (let i = 0; i < localStorage.length; i++) {
    try {
        const user = JSON.parse(localStorage.getItem(localStorage.key(i)));
        if (user && user.username && user.password) {
            users.push(user);
        }
    } catch (e) {
        // Not a user object, skip it
    }
}

// Sort players by their best score.
users.sort((a, b) => (b.score || 0) - (a.score || 0));

// Render the top scores, or show an empty-state message.
const tbody = document.querySelector("#ranking-table tbody");
tbody.innerHTML = "";

// Display the top 10 players or a message if there are no scores.
if (users.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 8;
    cell.textContent = "No scores yet";
    row.appendChild(cell);
    tbody.appendChild(row);
} else {
    // Render the top 10 players in the leaderboard table.
    users.slice(0, 10).forEach((user, index) => {
        const row = document.createElement("tr");

        const rankCell = document.createElement("td");
        rankCell.textContent = index + 1;

        const nameCell = document.createElement("td");
        nameCell.textContent = user.username;

        const scoreCell = document.createElement("td");
        scoreCell.textContent = user.score || 0;

        const deathsCell = document.createElement("td");
        deathsCell.textContent = Number.isInteger(user.deaths) && user.deaths >= 0
            ? user.deaths
            : 0;

        // Render level scores for levels 1 to 4, displaying "N/A" if the score is not available or invalid.
        const levelScores = user.levelScores &&
            typeof user.levelScores === "object" &&
            !Array.isArray(user.levelScores)
            ? user.levelScores
            : {};
        const levelScoreCells = [1, 2, 3, 4].map((levelNumber) => {
            const cell = document.createElement("td");
            const levelScore = levelScores[levelNumber];
            cell.textContent = Number.isFinite(levelScore) && levelScore >= 0
                ? levelScore
                : "N/A";
            return cell;
        });

        // Append the rank, name, score, deaths, and level scores to the row, then add the row to the table body.
        row.append(rankCell, nameCell, scoreCell, deathsCell, ...levelScoreCells);
        tbody.appendChild(row);
    });
}