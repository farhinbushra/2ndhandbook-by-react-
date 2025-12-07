import React from "react";

const Categories = () => {
  const categories = ["Fiction", "Non-Fiction", "Science", "Engineering", "Comics", "History"];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Book Categories</h2>
      <ul className="list-disc pl-6">
        {categories.map((cat, index) => (
          <li key={index}>{cat}</li>
        ))}
      </ul>
    </div>
  );
};

export default Categories;
