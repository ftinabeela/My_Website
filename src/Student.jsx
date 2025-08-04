import PropTypes from "prop-types";

function Student(props) {
  return (
    <div className="student">
      {/* put {} to inject js */}
      <p>Name: {props.name}</p>
      <p>Age: {props.age}</p>
      <p>Student: {props.isStudent ? "Yes" : "No"}</p>
    </div>
  );
}
//check propTypes in node_modules folder, then import dkt sini
//in result, if salah masuk, dia bagi warning dkt console
Student.propTypes = {
    name: PropTypes.string,
    age: PropTypes.number,
    isStudent: PropTypes.bool,
};

Student.defaultProps = {
    name: "Guest",
    age: 0,
    isStudent: false,
}
export default Student;
