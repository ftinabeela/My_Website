
function Button(){
    //if external style, mcm biasa letak dkt index.css (for small project)
    //if module style, just buat new file: Button.module.css then style tukar kpd className
    //inline style-> background-color change to backgroundColor, ; change to , and put " "
    const styles = {
        backgroundColor: "hsl(318, 57.40%, 61.40%)",
        color: "white",
        padding: "10px 20px",
        borderRadius: "5px",
        border: "none",
        cursor: "pointer",
    }

    //const handleClick = (event) => console.log(event)

    //to access the event object
    const handleClick = (event) => event.target.textContent = "OUCH!";

    return (
    //wrap within arrow function
      <button onDoubleClick={(event) => handleClick(event)} style={styles}>
        Click Me
      </button>
    );
}
export default Button