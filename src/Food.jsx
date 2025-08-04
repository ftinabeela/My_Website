function Food(){

    // if use js code outside return statement, no need {}
    const food1 = "Orange";
    const food2 = "Strawberry";

    return(
        //retutn an unordered list
        <ul>
            <li>Apple</li>
            <li>{food1}</li>
            <li>{food2.toUpperCase()}</li>
        </ul>
        //since nk guna js luar return into inside return, use {}
    );
}

export default Food