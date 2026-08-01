import { useParams } from "react-router-dom";

function CategoryDetails() {
  const { category } = useParams();
  return <div>Category: {category}</div>;
}

export default CategoryDetails;
