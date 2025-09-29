import { generateToken } from "./jwt.js";
import { User } from "./User.js";

const handleGetAllUsers = (jwtAuthMiddleware, res) => {
  const allDbUsers = User.find({});
  allDbUsers.then((result) => res.send(result));
};

const handleInsertNewUser = (req, res) => {
  const getInsertedResult = User.create({
    name: req.body.name,
    email: req.body.email,
  });
  const token = generateToken(req.body);
  console.log("Token is:", token);
  getInsertedResult
    .then((result) => {
      res.json({ result: result, token: token });
    })
    .catch((err) => res.send(err));
};

const handleGetById = (req, res) => {
  //const userdata = req.user
  //console.log(userdata);
  const getResultByID = User.findById(req.body.id);
  getResultByID
    .then((result) => res.send(result))
    .catch((err) => res.send(err));
};

const handleUpdateById = (req, res) => {
  const getUpdatedResult = User.findByIdAndUpdate(
    { _id: req.body.id },
    { name: req.body.name, email: req.body.email }
  );
  getUpdatedResult
    .then((result) => res.send(result))
    .catch((err) => res.send(err));
};

const handleDeleteById = (req, res) => {
  const getDeletedResult = User.findOneAndDelete(req.params.id);
  getDeletedResult
    .then((result) => res.send(result))
    .catch((err) => res.send(err));
};

const handleTokenResponse = (req, res) => {
  const userdata = req.user;
  console.log("userdata", userdata);
  res.send(userdata);
};

export {
  handleGetAllUsers,
  handleInsertNewUser,
  handleGetById,
  handleUpdateById,
  handleDeleteById,
  handleTokenResponse,
};
