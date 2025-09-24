const mongoose = require("mongoose");
const Chat = require("./MODELS/chat");

main()
  .then((err, result) => {
    if (err) throw err;
    console.log("connection sucessful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wp");
}

let allChats = [
  {
    from: "sandhya",
    to: "santosh",
    message: "hii!",
    created_at: new Date(),
  },
  {
    from: "sandhya",
    to: "pinky",
    message: "shut up!",
    created_at: new Date(),
  },
  {
    from: "santosh",
    to: "rajesh",
    message: "DJ rajan!",
    created_at: new Date(),
  },
  {
    from: "santosh",
    to: "chandan",
    message: "pyari chandu",
    created_at: new Date(),
  },
];

Chat.insertMany(allChats);

// chat1.save().then((res) => {
//   console.log(res);
// });
