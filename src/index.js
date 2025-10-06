import React from "react";
import ReactDOM from "react-dom/client";

import Parent from "./components/Parent";

const element = <Parent name="Ivan" lastName="Silva" />;
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(element);


