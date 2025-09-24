const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 8080;
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError.js");
main()
  .then((err, result) => {
    if (err) throw err;
    console.log("connection sucessful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wp");
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

//index rout
app.get("/chats", async (req, res) => {
  let chats = await Chat.find();
  // console.log(chats);
  res.render("index.ejs", { chats });
});

//new rout
app.get("/chats/new", (req, res) => {
  throw new ExpressError(404, "Page not found");
  res.render("new.ejs");
});

//create rout
app.post("/chats", (req, res) => {
  let { from, to, message } = req.body;
  let newChat = new Chat({
    from: from,
    to: to,
    message: message,
    created_at: new Date(),
  });
  newChat
    .save()
    .then((err, result) => {
      if (err) throw err;
      console.log("chat was saved");
    })
    .catch((err) => console.log(err));
  res.redirect("/chats");
});

//new show rout
app.get("/chats/:id", async (req, res, next) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  if (!chat) {
    next(new ExpressError(404, "Chat not found"));
  }
  res.render("edit.ejs", { chat });
});

//edit.rout
app.get("/chats/:id/edit", async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render("edit.ejs", { chat });
});

//update rout
app.put("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let { message: newMsg } = req.body;
  let updatedChat = await Chat.findByIdAndUpdate(
    id,
    { message: newMsg },
    { runValidators: true, new: true }
  );
  console.log(updatedChat);
  res.redirect("/chats");
});

//destroy rout
app.delete("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let deletedChat = await Chat.findByIdAndDelete(id);
  console.log(deletedChat);
  res.redirect("/chats");
});

//hoem rout
app.get("/", (req, res) => {
  res.send("home page");
});

//Error handling middleware
app.use((err, req, res, next) => {
  let { status = 500, message = "Some Error occured" } = err;
  res.status(status).send(message);
});

app.listen(port, () => {
  console.log("server is listening to port 8080");
});
