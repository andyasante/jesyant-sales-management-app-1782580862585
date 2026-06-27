import { useState, useEffect } from 'react';
import { fetchSales as apiFetchSales, createSale } from '../services/api';
import { Sale } from '../types';

export const useSales = () => {
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSales = async () => {
      try {
        const salesData = await apiFetchSales();
        setSales(salesData);
      } catch (err) {
        setError('Failed to fetch sales data');
      } finally {
        setLoading(false);
      }
    };

    loadSales();
  }, []);

  const addSale = async (sale: Sale) => {
    try {
      const newSale = await createSale(sale);
      setSales((prevSales) => [...prevSales, newSale]);
    } catch (err) {
      setError('Failed to create sale');
    }
  };

  return { sales, loading, error, addSale };
};