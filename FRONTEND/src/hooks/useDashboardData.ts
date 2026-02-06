import { useEffect, useState } from "react";
import { apiFetch } from "../services/api";

export const useDashboardData = () => {

  const [contacts, setContacts] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchData = async () => {
      try {
        const [contactsData, interactionsData, usersData] = await Promise.all([
          apiFetch("/contacts"),
          apiFetch("/interactions"),
          apiFetch("/users"),
        ]);

        setContacts(contactsData);
        setInteractions(interactionsData);
        setUsers(usersData);

      } catch (error) {
        console.error("Erreur dashboard", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();

  }, []);

  return { contacts, interactions, users, loading };
};
