import React from "react";
import { getAnimalEmoji } from "../utils/animalEmoji";

const Person = ({ person }) => {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border hover:shadow-xl transition duration-300">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-900">{person.name}</h2>
        <span className="text-2xl">{getAnimalEmoji(person.animal)}</span>
      </div>
      <p className="text-indigo-600 font-medium">{person.title}</p>
      <p className="text-gray-500 text-sm mb-3">{person.department}</p>
      <p className="text-gray-700"><strong>Email:</strong> {person.email}</p>
      <p className="text-gray-700"><strong>Salary:</strong> ${person.salary.toLocaleString()}</p>
      <p className="text-gray-700 mt-2"><strong>Skills:</strong> {person.skills.join(", ")}</p>
    </div>
  );
};

export default Person;
