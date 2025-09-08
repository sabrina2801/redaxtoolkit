import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@mui/material/Button';
import Modal from '@mui/material/Modal';
import { deleteItem, addItem, editItem } from './todoSlice';
import { useFormik } from 'formik';

const App = () => {
  const { data } = useSelector((state) => state.counter);
  const dispatch = useDispatch();


  const [openAdd, setOpenAdd] = useState(false);
  const handleOpenAdd = () => setOpenAdd(true);
  const handleCloseAdd = () => setOpenAdd(false);

  const [openEdit, setOpenEdit] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    formikEdit.setValues({ title: item.title });
    setOpenEdit(true);
  };

  const handleCloseEdit = () => {
    setOpenEdit(false);
    setEditingItem(null);
  };

  const formikAdd = useFormik({
    initialValues: { title: '' },
    onSubmit: (values, { resetForm }) => {
      if (values.title.trim()) {
        dispatch(addItem(values.title));
        resetForm();
        handleCloseAdd();
      }
    },
  });

  const formikEdit = useFormik({
    initialValues: { title: '' },
    onSubmit: (values) => {
      if (editingItem && values.title.trim()) {
        dispatch(editItem({ id: editingItem.id, title: values.title }));
        handleCloseEdit();
      }
    },
  });

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', fontSize: '32px', color: '#333', marginBottom: '30px' }}> ToDo List</h1>

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <Button variant="contained" onClick={handleOpenAdd} sx={{ backgroundColor: '#6c63ff', color: 'white', padding: '10px 30px', fontSize: '16px',  textTransform: 'none', borderRadius: '25px', '&:hover': { backgroundColor: '#5a52d5' } }}> + Add USer</Button>
      </div>

  
      <Modal open={openAdd} onClose={handleCloseAdd}>
        <form onSubmit={formikAdd.handleSubmit}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '16px',
            width: '360px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
          }}>
            <h3 style={{ margin: '0 0 20px 0', color: '#444', fontSize: '20px' }}>Add New Task</h3>
            <input
              name="title"
              type="text"
              placeholder="What needs to be done?"
              value={formikAdd.values.title}
              onChange={formikAdd.handleChange}
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '16px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                marginBottom: '20px',
                outline: 'none',
              }}
            />
            <div style={{ display: 'flex', gap: '12px' }}>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  backgroundColor: '#6c63ff',
                  color: 'white',
                  textTransform: 'none',
                  borderRadius: '8px',
                }}
              >
                Add
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={handleCloseAdd}
                sx={{
                  color: '#666',
                  borderColor: '#ccc',
                  textTransform: 'none',
                  borderRadius: '8px',
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Модалка редактирования */}
      <Modal open={openEdit} onClose={handleCloseEdit}>
        <form onSubmit={formikEdit.handleSubmit}>
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '16px',
            width: '360px',
            boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
          }}>
            <h3 style={{ margin: '0 0 20px 0', color: '#444', fontSize: '20px' }}>Edit Task</h3>
            <input
              name="title"
              type="text"
              placeholder="Edit task..."
              value={formikEdit.values.title}
              onChange={formikEdit.handleChange}
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '16px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                marginBottom: '20px',
                outline: 'none',
              }}
            />
            <div style={{ display: 'flex', gap: '12px' }}>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{
                  backgroundColor: '#6c63ff',
                  color: 'white',
                  textTransform: 'none',
                  borderRadius: '8px',
                }}
              >
                Save
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={handleCloseEdit}
                sx={{
                  color: '#666',
                  borderColor: '#ccc',
                  textTransform: 'none',
                  borderRadius: '8px',
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Список задач */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {data.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888', fontSize: '18px' }}>
            No tasks yet. Add your first one!
          </p>
        ) : (
          data.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 20px',
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
              }}
            >
              <span style={{ fontSize: '18px', color: '#333' }}>{item.title}</span>
              <div>
                <Button
                  size="small"
                  onClick={() => handleOpenEdit(item)}
                  sx={{
                    color: '#6c63ff',
                    textTransform: 'none',
                    marginRight: '8px',
                    minWidth: '50px',
                  }}
                >
                  Edit
                </Button>
                <Button
                  size="small"
                  onClick={() => dispatch(deleteItem(item.id))}
                  sx={{
                    color: '#ff5252',
                    textTransform: 'none',
                    minWidth: '50px',
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default App;