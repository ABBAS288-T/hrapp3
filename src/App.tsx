import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Person from "./components/Person";
import { employees } from "./data/employees";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />
      <main className="flex-grow container mx-auto p-6 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {employees.map((emp) => (
          <Person key={emp.id} person={emp} />
        ))}
      </main>
      <Footer />
    </div>
  );
}

export default App;
