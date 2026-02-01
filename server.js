const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');

const Poll = require('./models/polls');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.json());
app.use(cors());
app.use(express.static('public'));

mongoose.connect("mongodb://localhost/livePollDB")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));


// SOCKET CONNECTION
io.on("connection", (socket) => {

    socket.on("vote", async (data) => {

        let poll = await Poll.findById(data.pollId);

        if (!poll.votersIP.includes(data.ip)) {

            poll.options[data.optionIndex].votes += 1;
            poll.votersIP.push(data.ip);

            await poll.save();

            io.emit("updateResults", poll);
        }
        else {
            socket.emit("alreadyVoted", "You have already voted from this IP!");
        }
    });
});


// CREATE POLL (ADMIN)
app.post('/createPoll', async (req, res) => {
    let poll = new Poll(req.body);
    await poll.save();
    res.send("Poll Created Successfully");
});


// GET ALL POLLS
app.get('/polls', async (req, res) => {
    let polls = await Poll.find();
    res.json(polls);
});


// START SERVER
server.listen(5000, () => {
    console.log("Server running on port 5000");
});
