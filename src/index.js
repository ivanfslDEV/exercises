import React from "react";
import ReactDOM from "react-dom/client";

import Greeting from "./components/Greeting";

const element = <Greeting type="Hello" name="Ivan" />;
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(element);


