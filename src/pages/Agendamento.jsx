import { useState } from 'react';

import Calendario from '../components/Calendario';

const Agendamento = () => {

  const [events, setEvents] = useState([]);

  const [nome, setNome] = useState('');
  const [data, setData] = useState('');
  const [hora, setHora] = useState('');

  const handleAgendar = () => {

    if(!nome || !data || !hora){
      return;
    }

    const startDate = new Date(`${data}T${hora}`);

    const endDate = new Date(startDate);

    endDate.setHours(endDate.getHours() + 1);

    const novoEvento = {
      title: nome,
      start: startDate,
      end: endDate,
    };

    setEvents([...events, novoEvento]);

    setNome('');
    setData('');
    setHora('');
  };

  return (

    <div>

      <input
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="date"
        value={data}
        onChange={(e) => setData(e.target.value)}
      />

      <input
        type="time"
        value={hora}
        onChange={(e) => setHora(e.target.value)}
      />

      <button onClick={handleAgendar}>
        Agendar
      </button>

      <Calendario events={events} />

    </div>

  );
};

export default Agendamento;