const socket = io();

function loadPolls() {

    fetch('/polls')
        .then(res => res.json())
        .then(data => {

            let container = document.getElementById("pollContainer");
            container.innerHTML = "";

            data.forEach(poll => {

                let div = document.createElement("div");
                div.className = "poll";

                let html = `<h3>${poll.question}</h3>`;

                poll.options.forEach((opt, index) => {
                    html += `
                        <button onclick="vote('${poll._id}', ${index})">
                            ${opt.optionText} - ${opt.votes}
                        </button><br>
                    `;
                });

                div.innerHTML = html;
                container.appendChild(div);
            });
        });
}


function vote(pollId, index) {

    fetch('https://api.ipify.org?format=json')
        .then(res => res.json())
        .then(data => {

            socket.emit("vote", {
                pollId: pollId,
                optionIndex: index,
                ip: data.ip
            });

        });
}


socket.on("updateResults", () => {
    loadPolls();
});


socket.on("alreadyVoted", (msg) => {
    alert(msg);
});


loadPolls();
