import { useEffect, useState } from 'react';
import {
  createParkingItem,
  deleteParkingItem,
  getParkingItems,
  updateParkingItem,
} from './services/parkingApi';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [plateNumber, setPlateNumber] = useState('');
  const [message, setMessage] = useState('');

  async function loadData() {
    try {
      const data = await getParkingItems();
      setItems(data);
      setMessage(`Loaded ${data.length} item(s)`);
    } catch {
      setMessage('Cannot connect API. Start backend first: dotnet run');
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleCreate() {
    if (!plateNumber.trim()) {
      setMessage('Please enter plate number');
      return;
    }

    await createParkingItem({
      plateNumber,
      entryTime: new Date().toISOString(),
      isPaid: false,
    });

    setPlateNumber('');
    await loadData();
    setMessage('Created successfully');
  }

  async function handleTogglePaid(item) {
    await updateParkingItem(item.id, {
      ...item,
      isPaid: !item.isPaid,
    });
    await loadData();
    setMessage('Updated successfully');
  }

  async function handleDelete(id) {
    await deleteParkingItem(id);
    await loadData();
    setMessage('Deleted successfully');
  }

  return (
    <main className="app">
      <h1>Parking CRUD Demo</h1>
      <p className="hint">Backend: https://localhost:7298/api/ParkingItems</p>

      <div className="toolbar">
        <input
          value={plateNumber}
          onChange={(e) => setPlateNumber(e.target.value)}
          placeholder="Plate number"
        />
        <button onClick={handleCreate}>POST</button>
        <button onClick={loadData}>GET</button>
      </div>

      <p className="message">{message}</p>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Plate</th>
            <th>Entry Time</th>
            <th>Paid</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.plateNumber}</td>
              <td>{new Date(item.entryTime).toLocaleString()}</td>
              <td>{item.isPaid ? 'Yes' : 'No'}</td>
              <td>
                <button onClick={() => handleTogglePaid(item)}>PUT</button>
                <button onClick={() => handleDelete(item.id)}>DELETE</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default App;
