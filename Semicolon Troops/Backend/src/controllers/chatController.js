let messages = [];

export const sendMessage = (req, res) => {
  const { sender, receiver, message } = req.body;

  const newMessage = {
    sender,
    receiver,
    message,
    time: new Date(),
  };

  messages.push(newMessage);

  res.json({
    success: true,
    message: "Message sent",
    data: newMessage,
  });
};

export const getMessages = (req, res) => {
  const { user1, user2 } = req.query;

  const chat = messages.filter(
    (m) =>
      (m.sender === user1 && m.receiver === user2) ||
      (m.sender === user2 && m.receiver === user1)
  );

  res.json({
    success: true,
    data: chat,
  });
};