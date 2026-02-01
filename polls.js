const mongoose = require('mongoose');

const PollSchema = new mongoose.Schema({
    question: String,
    options: [
        {
            optionText: String,
            votes: {
                type: Number,
                default: 0
            }
        }
    ],
    votersIP: [String]
});

module.exports = mongoose.model('Poll', PollSchema);
