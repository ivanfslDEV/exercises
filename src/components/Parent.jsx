import React from "react";
import Children from "./Children";


export default props => 
    <div>
        <h1>{props.name} {props.lastName}</h1>
        <h2>Children</h2>

        <ul>
            <Children name="Pedro" lastName={props.lastName} />
            <Children {...props} />
            <Children  {...props} name="Carla"/>
        </ul>
    </div>