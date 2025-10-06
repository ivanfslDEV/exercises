import React from "react";
import ReactDOM from "react-dom/client";

import Parent from "./components/Parent";
import Children from "./components/Children";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Parent name="Ivan" lastName="Silva">
    <Children name="Ivan1"/>
    <Children name="Ivan2"/>
    <Children name="Ivan3"/>
  </Parent>
);

