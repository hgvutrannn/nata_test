import { useState, useEffect } from 'react';

// material-ui
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';

// project imports
import MainCard from 'components/MainCard';
import { landOwnersAPI } from 'services/api';
import { useAuth } from 'contexts/AuthContext';

// assets
import EditOutlined from '@ant-design/icons/EditOutlined';
import DeleteOutlined from '@ant-design/icons/DeleteOutlined';
import PlusOutlined from '@ant-design/icons/PlusOutlined';

export default function LandOwnersPage() {
  const { isAdmin } = useAuth();
  const [landOwners, setLandOwners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingOwner, setEditingOwner] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    note: '',
  });

  useEffect(() => {
    loadLandOwners();
  }, []);

  const loadLandOwners = async () => {
    try {
      setLoading(true);
      const data = await landOwnersAPI.getAll();
      setLandOwners(data);
    } catch (err) {
      setError(err.message || 'Failed to load land owners');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (owner = null) => {
    if (owner) {
      setEditingOwner(owner);
      setFormData({
        name: owner.name || '',
        phone: owner.phone || '',
        email: owner.email || '',
        address: owner.address || '',
        note: owner.note || '',
      });
    } else {
      setEditingOwner(null);
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        note: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingOwner(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      address: '',
      note: '',
    });
  };

  const handleSubmit = async () => {
    try {
      setError('');
      if (editingOwner) {
        await landOwnersAPI.update(editingOwner.id, formData);
      } else {
        await landOwnersAPI.create(formData);
      }
      handleCloseDialog();
      loadLandOwners();
    } catch (err) {
      setError(err.message || 'Failed to save land owner');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this land owner?')) {
      try {
        await landOwnersAPI.delete(id);
        loadLandOwners();
      } catch (err) {
        setError(err.message || 'Failed to delete land owner');
      }
    }
  };

  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <MainCard>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h3">Land Owners Management</Typography>
            {isAdmin() && (
              <Button variant="contained" startIcon={<PlusOutlined />} onClick={() => handleOpenDialog()}>
                Add Land Owner
              </Button>
            )}
          </Stack>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Address</TableCell>
                  {isAdmin() && <TableCell align="right">Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={isAdmin() ? 6 : 5} align="center">
                      Loading...
                    </TableCell>
                  </TableRow>
                ) : landOwners.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={isAdmin() ? 6 : 5} align="center">
                      No land owners found
                    </TableCell>
                  </TableRow>
                ) : (
                  landOwners.map((owner) => (
                    <TableRow key={owner.id}>
                      <TableCell>{owner.id}</TableCell>
                      <TableCell>{owner.name}</TableCell>
                      <TableCell>{owner.phone || '-'}</TableCell>
                      <TableCell>{owner.email || '-'}</TableCell>
                      <TableCell>{owner.address || '-'}</TableCell>
                      {isAdmin() && (
                        <TableCell align="right">
                          <IconButton color="primary" onClick={() => handleOpenDialog(owner)}>
                            <EditOutlined />
                          </IconButton>
                          <IconButton color="error" onClick={() => handleDelete(owner.id)}>
                            <DeleteOutlined />
                          </IconButton>
                        </TableCell>
                      )}
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </MainCard>
      </Grid>

      {isAdmin() && (
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>{editingOwner ? 'Edit Land Owner' : 'Add Land Owner'}</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                fullWidth
                required
              />
              <TextField
                label="Phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                fullWidth
              />
              <TextField
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                fullWidth
              />
              <TextField
                label="Address"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                fullWidth
                multiline
                rows={2}
              />
              <TextField
                label="Note"
                value={formData.note}
                onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                fullWidth
                multiline
                rows={3}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingOwner ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Grid>
  );
}

