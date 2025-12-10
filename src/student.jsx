// Student.js
import React from "react";

function Student(props) {
  return (
    <div>
      <h2>{props.name} is {props.age} years old.</h2>
      <h2>Class: {props.classy}</h2>
      <h2>Gender: {props.gender}</h2>
      <h2>{props.math}: {props.m1}</h2>
      <h2>{props.english}: {props.m2}</h2>
    </div>
  );
}

export default Student;
