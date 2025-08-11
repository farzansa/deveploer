import { createContext, useEffect, useState, useContext } from "react";

const CitiesContext = createContext();

function CitiesProvider({ children }) {
  const [cities, setCities] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [currentCity, setCurrentCity] =  useState({});

  useEffect(function () {
    async function fetchCities() {
      try {
        const res = await fetch(`http://localhost:9000/cities`);
        console.log(res);
        const data = await res.json();
        console.log(data);
        setCities(data);
      } catch {
        alert("ther ad");
      }
    }
    fetchCities();
  }, []);

  async function getCity(id) {
    try {
      const res = await fetch(`http://localhost:9000/cities/${id}`);
      console.log(res);
      const data = await res.json();
      console.log(data);
      setCurrentCity(data);
    } catch {
      alert("ther ad");
    }
  }

  async function createCity(newCity) {
    try {
      const res = await fetch(`http://localhost:9000/cities`,{
        method:"POST",
        body:JSON.stringify(newCity),
        headers:{
          "Content-Type": "application/json",

        },
      });
      console.log(res);
      const data = await res.json();
      console.log(data);
     setCities((cities)=>[...cities, data]);
    } catch {
      alert("ther ad");
    }
  }

  return (
    <CitiesContext.Provider value={{ cities, currentCity,getCity, createCity }}>
      {children}
    </CitiesContext.Provider>
  );
}

function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined)
    throw new Error("ciciteiscontext was used outside the cititesprovider");
  return context;
}
export { CitiesProvider, useCities };
