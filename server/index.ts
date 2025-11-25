import express, {json} from "express"
import { PORT } from "./config.js";
import router from "./routers/index.js";

const app = express();


app.get("/", (req, res) => {
  res.send("Hello")
})

app.use('/api',router)


app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});