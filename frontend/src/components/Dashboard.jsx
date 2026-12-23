import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import LoadingSkeleton from './LoadingSkeleton';

const Dashboard = () => {
  const { user, logout, showNotification } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const res = await API.get('/tasks');
      setTasks(res.data.data);
    } catch (err) {
      showNotification('Failed to fetch tasks.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return showNotification('Title is required.', 'error');
    try {
      if (editingId) {
        const res = await API.put('/tasks/' + editingId, { title, description, dueDate: dueDate || null });
        setTasks(tasks.map((t) => (t.id === editingId ? res.data.data : t)));
        showNotification('Task updated!', 'success');
        setEditingId(null);
      } else {
        const res = await API.post('/tasks', { title, description, dueDate: dueDate || null });
        setTasks([res.data.data, ...tasks]);
        showNotification('Task created!', 'success');
      }
      setTitle(''); setDescription(''); setDueDate('');
    } catch (err) {
      showNotification('Error saving task.', 'error');
    }
  };

  const handleToggle = async (task) => {
    try {
      const res = await API.put('/tasks/' + task.id, { isCompleted: !task.isCompleted });
      setTasks(tasks.map((t) => (t.id === task.id ? res.data.data : t)));
      showNotification('Task status updated.', 'info');
    } catch (err) { showNotification('Toggle error.', 'error'); }
  };

  const handleRemove = async (id) => {
    try {
      await API.delete('/tasks/' + id);
      setTasks(tasks.filter((t) => t.id !== id));
      showNotification('Task removed from server.', 'success');
    } catch (err) { showNotification('Remove error.', 'error'); }
  };

  const startEdit = (t) => {
    setEditingId(t.id); setTitle(t.title); setDescription(t.description || '');
    setDueDate(t.dueDate ? t.dueDate.split('T')[0] : '');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0f172a', padding: '24px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #334155', paddingBottom: '16px', marginBottom: '24px' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#818cf8', margin: 0 }}>SecureTask Dashboard</h1>
          <p style={{ color: '#94a3b8', fontSize: '12px', margin: 0 }}>Logged in user: {user?.name}</p>
        </div>
        <button onClick={logout} style={{ backgroundColor: '#ef4444', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
          Logout
        </button>
      </header>

      <section style={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '20px', marginBottom: '32px' }}>
        <h3 style={{ marginTop: 0, color: '#f8fafc' }}>{editingId ? 'Edit Task' : 'Add New Task'}</h3>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <input type="text" placeholder="Task Title *" required value={title} onChange={(e) => setTitle(e.target.value)} style={{ flex: 2, padding: '10px', backgroundColor: '#0f172a', border: '1px solid #334155', color: '#fff', borderRadius: '6px' }} />
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={{ flex: 1, padding: '10px', backgroundColor: '#0f172a', border: '1px solid #334155', color: '#fff', borderRadius: '6px' }} />
            <button type="submit" style={{ backgroundColor: '#6366f1', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
              {editingId ? 'Update' : 'Add Task'}
            </button>
          </div>
          <textarea placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} style={{ padding: '10px', backgroundColor: '#0f172a', border: '1px solid #334155', color: '#fff', borderRadius: '6px', minHeight: '60px' }} />
        </form>
      </section>

      <h2>Task Grid ({tasks.length})</h2>
      {loading ? <LoadingSkeleton /> : tasks.length === 0 ? <p style={{ color: '#94a3b8' }}>No tasks found in database.</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {tasks.map((task) => (
            <div key={task.id} style={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ margin: 0, textDecoration: task.isCompleted ? 'line-through' : 'none', color: task.isCompleted ? '#94a3b8' : '#fff' }}>{task.title}</h4>
                  <button onClick={() => handleToggle(task)} style={{ backgroundColor: task.isCompleted ? '#065f46' : '#854d0e', color: '#fff', border: 'none', padding: '4px 8px', borderRadius: '12px', fontSize: '11px', cursor: 'pointer' }}>
                    {task.isCompleted ? 'Done' : 'Pending'}
                  </button>
                </div>
                {task.description && <p style={{ fontSize: '13px', color: '#cbd5e1', marginTop: '8px' }}>{task.description}</p>}
              </div>
              <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#94a3b8' }}>
                <span>📅 {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}</span>
                <div>
                  <button onClick={() => startEdit(task)} style={{ background: 'none', border: 'none', color: '#818cf8', cursor: 'pointer', marginRight: '8px' }}>Edit</button>
                  <button onClick={() => handleRemove(task.id)} style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer' }}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
