import { useParams } from "react-router-dom";

function CourseDetails() {
  const { id } = useParams();

  return (
    <div className="page">
      <h2>Course Details</h2>
      <p>Course ID: {id}</p>
      <p>This course helps you master modern web skills.</p>
    </div>
  );
}

export default CourseDetails;
