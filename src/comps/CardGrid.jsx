import { Card } from "./Card";

export function CardGrid(){
    return (
        <div id="gridCard" className="row gap-4 container-fluid px-4 m-0 mb-5">
            <Card/>
            <Card/>
            <Card/>
            <Card/>
        </div>
    )
}