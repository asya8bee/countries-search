import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import type { ICountryShort } from './types';
import axiosApi from './axiosApi';
import { Box, Typography } from '@mui/material';

function App() {
  const [countries, setCountries] = useState<ICountryShort[]>([]);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const { data } = await axiosApi.get<ICountryShort[]>('/all?fields=alpha3Code,name');
        setCountries(data);
      } catch (e) {
        console.error('Ошибка запроса:', e);
      }
    };
    void fetchCountries();
  }, []);

  return (
    <Box style={{ display: 'flex', height: '100vh' }}>
      <Sidebar countries={countries} />
      <Box
        style={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          padding: 16,
        }}
      >
        <Typography variant="h4">Выберите страну слева</Typography>
        <Typography style={{ marginTop: 16 }}>
          Здесь можно будет отображать информацию о выбранной стране.
        </Typography>
      </Box>
    </Box>
  );
}

export default App;