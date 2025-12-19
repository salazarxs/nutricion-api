import app from "./app";

import "./models/associations";
const main = () => {
  const port = app.get("port");
  app.listen(port, () => {
    console.log(`App listen on port ${port}`);
  });
};
main();
