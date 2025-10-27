"use client";

import React, {MutableRefObject, useEffect, useRef, useState} from "react";

interface Advocate {
    firstName: string;
    lastName: string;
    city: string;
    degree: string;
    specialties: string[];
    yearsOfExperience: number;
    phoneNumber: string;
}

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState<Advocate[]>([]);
  //useRef instead of useState because setFilteredAdvocates will trigger the re-render
  const searchTerm: MutableRefObject<string> = useRef<string>("")

  useEffect(() => {
    console.log("fetching advocates...");
    fetch("/api/advocates").then((response) => {
      response.json().then((jsonResponse) => {
        setAdvocates(jsonResponse.data);
        setFilteredAdvocates(jsonResponse.data);
      });
    });
  }, []);

  const searchAdvocates = (advocate: Advocate, searchTerm: string): boolean => {
    return (
      advocate.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      advocate.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      advocate.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      advocate.degree.toLowerCase().includes(searchTerm.toLowerCase()) ||
      advocate.specialties.some((specialty: string) => specialty.toLowerCase().includes(searchTerm.toLowerCase())) ||
      advocate.yearsOfExperience ===  Number.parseInt(searchTerm.toLowerCase()) ||
      //phoneNumber needs to be coerced to string before search
      advocate.phoneNumber.toString().includes(searchTerm.toLowerCase())
    );
  }

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("filtering advocates...");
    searchTerm.current = e.target.value.toLowerCase();

    const matchedAdvocates: Advocate[] = advocates.filter((advocate: Advocate) => {
      return searchAdvocates(advocate, searchTerm.current)
    });

    setFilteredAdvocates(matchedAdvocates);
  };

  const onClick = () => {
    console.log(advocates);
    setFilteredAdvocates(advocates);
  };

  return (
    <main style={{ margin: "24px" }}>
      <h1>Solace Advocates</h1>
      <br />
      <br />
      <div>
        {/*TODO: needs separator*/}
        <p>Search</p>
        <p>
          Searching for: <span id="search-term">{searchTerm.current}</span>
        </p>
        <input style={{ border: "1px solid black" }} onChange={onChange} />
        {/*TODO: clear searchTerm on click*/}
        {/*TODO: create button visually */}
        <button onClick={onClick}
          className="border-2 border-black">Reset Search</button>
      </div>
      <br />
      <br />
      <table>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>City</th>
            <th>Degree</th>
            <th>Specialties</th>
            <th>Years of Experience</th>
            <th>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {filteredAdvocates.map((advocate: Advocate) => {
            return (
              // unique keys internally assist React with state management.
              // ideally we would use a unique ID or uniqueness constraints that match the database.
              <tr key={"advocate-" + advocate.firstName + "-" + advocate.lastName + "-" + advocate.phoneNumber}
              className="border-2 border-black ">
                <td>{advocate.firstName}</td>
                <td>{advocate.lastName}</td>
                <td>{advocate.city}</td>
                <td>{advocate.degree}</td>
                <td>
                  {advocate.specialties.map((s, i) => (
                    <div key={"specialty-" + advocate.firstName + "-" + advocate.lastName + "-" + advocate.specialties[i]}>{s}</div>
                  ))}
                </td>
                <td>{advocate.yearsOfExperience}</td>
                <td>{advocate.phoneNumber}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </main>
  );
}
