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
  const [advocates, setAdvocates] = useState([]);
  const [filteredAdvocates, setFilteredAdvocates] = useState([]);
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

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log("filtering advocates...");
    searchTerm.current = e.target.value.toLowerCase();

    const filteredAdvocates = advocates.filter((advocate: Advocate) => {
      return (
        advocate.firstName.toLowerCase().includes(searchTerm.current.toLowerCase()) ||
        advocate.lastName.toLowerCase().includes(searchTerm.current.toLowerCase()) ||
        advocate.city.toLowerCase().includes(searchTerm.current.toLowerCase()) ||
        advocate.degree.toLowerCase().includes(searchTerm.current.toLowerCase()) ||
        advocate.specialties.some((specialty: string) => specialty.toLowerCase().includes(searchTerm.current.toLowerCase())) ||
        advocate.yearsOfExperience ===  Number.parseInt(searchTerm.current.toLowerCase()) ||
        //phoneNumber needs to be coerced to string before search
        advocate.phoneNumber.toString().includes(searchTerm.current.toLowerCase())
      );
    });

    setFilteredAdvocates(filteredAdvocates);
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
        <p>Search</p>
        <p>
          Searching for: <span id="search-term">{searchTerm.current}</span>
        </p>
        <input style={{ border: "1px solid black" }} onChange={onChange} />
        <button onClick={onClick}>Reset Search</button>
      </div>
      <br />
      <br />
      <table>
        <thead>
          <th>First Name</th>
          <th>Last Name</th>
          <th>City</th>
          <th>Degree</th>
          <th>Specialties</th>
          <th>Years of Experience</th>
          <th>Phone Number</th>
        </thead>
        <tbody>
          {filteredAdvocates.map((advocate: Advocate) => {
            return (
              <tr>
                <td>{advocate.firstName}</td>
                <td>{advocate.lastName}</td>
                <td>{advocate.city}</td>
                <td>{advocate.degree}</td>
                <td>
                  {advocate.specialties.map((s) => (
                    <div>{s}</div>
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
